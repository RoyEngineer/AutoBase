import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');

// Pure mirror of src/utils/searchUtils.ts logic for runtime Node verification
function normalizeSearchText(input) {
  const base = String(input || '')
    .toLowerCase()
    .replace(/đ/g, 'd')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
  const spaced = base
    .replace(/[-_/.,:;()[\]{}]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  if (spaced === base.trim()) return spaced;
  return `${base.replace(/\s+/g, ' ').trim()} ${spaced}`.trim();
}

function matchesSearch(haystack, rawQuery) {
  const tokens = String(rawQuery || '')
    .toLowerCase()
    .replace(/đ/g, 'd')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[-_/.,:;()[\]{}]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .split(' ')
    .filter(Boolean);
  return tokens.every((t) => haystack.includes(t));
}

function parseHashState(rawHash) {
  const hash = String(rawHash || '').replace(/^#\/?/, '').trim();
  if (!hash) return {};
  const p = new URLSearchParams(hash);
  const out = {};
  for (const k of ['tab', 'sub', 'device', 'model', 'left', 'right']) {
    const v = p.get(k);
    if (v) out[k] = v;
  }
  return out;
}

function buildHashState(state) {
  const p = new URLSearchParams();
  if (state.tab && state.tab !== 'dictionary') p.set('tab', state.tab);
  if (state.sub && state.sub !== 'pokedex') p.set('sub', state.sub);
  if (state.device) p.set('device', state.device);
  if (state.model) p.set('model', state.model);
  if (state.left) p.set('left', state.left);
  if (state.right) p.set('right', state.right);
  const s = p.toString();
  return s ? `#${s}` : '';
}

test('Vietnamese accent-insensitive search matches diacritics and đ/d', () => {
  const hayVfd = normalizeSearchText('Biến tần (VFD) — Điều khiển tốc độ động cơ 3 pha');
  assert.equal(matchesSearch(hayVfd, 'bien tan'), true);
  assert.equal(matchesSearch(hayVfd, 'dong co 3 pha'), true);
  assert.equal(matchesSearch(hayVfd, 'toc do'), true);
  assert.equal(matchesSearch(hayVfd, 'bien tan servo'), false);

  const hayPlc = normalizeSearchText('6ES7214-1AG40-0XB0 Siemens CPU 1214C');
  assert.equal(matchesSearch(hayPlc, '6es7214-1ag40'), true);
  assert.equal(matchesSearch(hayPlc, '6es7214 1ag40'), true);
  assert.equal(matchesSearch(hayPlc, 'siemens 1214c'), true);
});

test('URL hash deep-link roundtrip', () => {
  const state = {
    tab: 'dictionary',
    sub: 'models',
    model: 'm-siemens-6es7214-1ag40-0xb0',
  };
  const hash = buildHashState(state);
  assert.equal(hash, '#sub=models&model=m-siemens-6es7214-1ag40-0xb0');
  const parsed = parseHashState(hash);
  assert.equal(parsed.sub, 'models');
  assert.equal(parsed.model, 'm-siemens-6es7214-1ag40-0xb0');

  assert.equal(buildHashState({ tab: 'dictionary', sub: 'pokedex' }), '');
  assert.deepEqual(parseHashState('#tab=compare&left=vfd&right=soft-starter'), {
    tab: 'compare',
    left: 'vfd',
    right: 'soft-starter',
  });
});

test('gallery-data.json & catalog-models.json referential integrity', () => {
  const gallery = JSON.parse(
    fs.readFileSync(path.join(ROOT, 'public', 'data', 'gallery-data.json'), 'utf8'),
  );
  const catalog = JSON.parse(
    fs.readFileSync(path.join(ROOT, 'public', 'data', 'catalog-models.json'), 'utf8'),
  );

  assert.equal(gallery.devices.length, 129);
  assert.ok(gallery.brands.length >= 85, `Expected >=85 brands, got ${gallery.brands.length}`);
  assert.equal(gallery.glossary.length, 120);
  assert.ok(catalog.models.length >= 1350, `Expected >=1350 models, got ${catalog.models.length}`);

  const brandIds = new Set(gallery.brands.map((b) => b.id));
  const deviceIds = new Set(gallery.devices.map((d) => d.id));
  const modelIds = new Set();

  // Every species must have a valid local visual file on disk
  for (const dev of gallery.devices) {
    assert.ok(dev.productImage, `Device ${dev.id} missing productImage`);
    if (dev.productImage.startsWith('./')) {
      const diskPath = path.join(ROOT, 'public', dev.productImage.slice(2));
      assert.ok(fs.existsSync(diskPath), `Missing visual file: ${diskPath}`);
    }
    for (const rid of dev.relatedDeviceIds || []) {
      assert.ok(deviceIds.has(rid), `Broken relatedDeviceId ${rid} on ${dev.id}`);
    }
  }

  // Every catalog model must reference valid brand & species & unique id
  for (const m of catalog.models) {
    assert.ok(!modelIds.has(m.id), `Duplicate model id: ${m.id}`);
    modelIds.add(m.id);
    assert.ok(brandIds.has(m.brandId), `Unknown brandId ${m.brandId} on ${m.modelCode}`);
    assert.ok(deviceIds.has(m.deviceId), `Unknown deviceId ${m.deviceId} on ${m.modelCode}`);
    assert.ok(m.officialUrl.startsWith('https://'), `Invalid officialUrl on ${m.modelCode}`);
    assert.ok(m.pdfSearchUrl.startsWith('https://'), `Invalid pdfSearchUrl on ${m.modelCode}`);
    if (m.imageUrl && m.imageUrl.startsWith('./')) {
      const diskPath = path.join(ROOT, 'public', m.imageUrl.slice(2));
      assert.ok(fs.existsSync(diskPath), `Missing model image: ${diskPath}`);
    }
  }

  // Every panel hotspot must link to a real device
  for (const p of gallery.panels) {
    for (const h of p.hotspots) {
      assert.ok(deviceIds.has(h.deviceId), `Broken hotspot ${h.label} -> ${h.deviceId}`);
    }
  }

  // Every glossary cross-link must be valid
  for (const g of gallery.glossary) {
    for (const rid of g.relatedDeviceIds || []) {
      assert.ok(deviceIds.has(rid), `Broken glossary ref ${rid} on ${g.term}`);
    }
  }
});

test('src/utils/searchUtils.ts & DictionaryView modules stay well-factored', () => {
  const dictLines = fs
    .readFileSync(path.join(ROOT, 'src', 'components', 'DictionaryView.tsx'), 'utf8')
    .split('\n').length;
  assert.ok(dictLines < 900, `DictionaryView.tsx too large (${dictLines} lines)`);
  assert.ok(fs.existsSync(path.join(ROOT, 'src', 'components', 'dictionary', 'SpeciesTab.tsx')));
  assert.ok(fs.existsSync(path.join(ROOT, 'src', 'components', 'dictionary', 'ModelsTab.tsx')));
  assert.ok(fs.existsSync(path.join(ROOT, 'src', 'components', 'dictionary', 'ModelImageAttachPanel.tsx')));
  assert.ok(fs.existsSync(path.join(ROOT, 'src', 'components', 'dictionary', 'GlossaryTab.tsx')));
  assert.ok(fs.existsSync(path.join(ROOT, 'src', 'components', 'dictionary', 'CodesDecoderTab.tsx')));
  assert.ok(fs.existsSync(path.join(ROOT, 'src', 'utils', 'partNumberDecoder.ts')));
  assert.ok(fs.existsSync(path.join(ROOT, 'src', 'utils', 'engineeringUtils.ts')));
  assert.ok(fs.existsSync(path.join(ROOT, 'src', 'components', 'ToolsView.tsx')));
  assert.ok(fs.existsSync(path.join(ROOT, 'src', 'components', 'BomDrawer.tsx')));
  assert.ok(fs.existsSync(path.join(ROOT, 'src', 'components', 'tools', 'SystemWiringLibrary.tsx')));
});

async function loadTsModule(relPath) {
  const { build } = await import('esbuild');
  const result = await build({
    entryPoints: [path.join(ROOT, relPath)],
    bundle: true,
    format: 'esm',
    platform: 'node',
    write: false,
  });
  const code = result.outputFiles[0].text;
  const dataUrl = `data:text/javascript;base64,${Buffer.from(code, 'utf8').toString('base64')}`;
  return import(dataUrl);
}

test('AutoBase v4.0 partNumberDecoder decodes major brand codes', async () => {
  const { decodePartNumber, SAMPLE_PART_NUMBERS } = await loadTsModule('src/utils/partNumberDecoder.ts');
  assert.ok(SAMPLE_PART_NUMBERS.length >= 8);
  for (const code of SAMPLE_PART_NUMBERS) {
    const res = decodePartNumber(code);
    assert.ok(res, `Expected decoder hit for sample code: ${code}`);
    assert.ok(res.segments.length >= 2, `Expected >=2 segments for ${code}`);
  }
  assert.equal(decodePartNumber('UNKNOWN-XYZ-99999'), null);
  assert.equal(decodePartNumber(''), null);

  const af09 = decodePartNumber('AF09-30-10-13');
  assert.ok(af09);
  assert.equal(af09.brandHint, 'ABB');
  assert.deepEqual(
    af09.segments.map((s) => s.token),
    ['AF', '09', '30', '10', '13'],
  );
  const af16 = decodePartNumber('AF16-30-10-11');
  assert.ok(af16);
  assert.equal(af16.brandHint, 'ABB');
  assert.ok(af16.segments.some((s) => s.token === '11' && s.meaning.includes('24–60VAC')));

  const st21 = decodePartNumber('S-T21');
  assert.ok(st21);
  assert.equal(st21.brandHint, 'Mitsubishi Electric');
  assert.ok(st21.segments.some((s) => s.token === '21' && s.meaning.includes('20–21A')));

  const nxc25 = decodePartNumber('NXC-25');
  assert.ok(nxc25);
  assert.equal(nxc25.brandHint, 'CHINT Electric');
  assert.ok(nxc25.segments.some((s) => s.token === '25' && s.meaning.includes('25 A')));

  const mc22b = decodePartNumber('MC-22b');
  assert.ok(mc22b);
  assert.equal(mc22b.brandHint, 'LS Electric');
  assert.deepEqual(
    mc22b.segments.map((s) => s.token),
    ['MC', '22', 'B'],
  );
});

test('AutoBase v4.0 engineering calculators & BOM CSV export', async () => {
  const {
    calculateMotorSizing,
    calculateAnalogScale,
    calculatePsu24v,
    buildBomCsv,
  } = await loadTsModule('src/utils/engineeringUtils.ts');

  const motor = calculateMotorSizing({ kw: 5.5, voltageSystem: '3p-400', duty: 'nd', startMethod: 'dol' });
  assert.ok(motor.ratedCurrentA > 10 && motor.ratedCurrentA < 13, `Unexpected ratedCurrentA: ${motor.ratedCurrentA}`);
  assert.ok(motor.mcbRatingA >= motor.ratedCurrentA);
  assert.ok(motor.contactorAc3A >= motor.ratedCurrentA);
  assert.ok(motor.cableMm2 >= 1.5);

  const motorHd = calculateMotorSizing({ kw: 15, voltageSystem: '3p-400', duty: 'hd', startMethod: 'yd' });
  assert.ok(motorHd.starDeltaContactorA && motorHd.starDeltaContactorA > 0);
  assert.ok(motorHd.vfdKw >= 18.5);

  const mid = calculateAnalogScale({
    signalType: '4-20mA',
    value: 12,
    minEng: 0,
    maxEng: 100,
    plcScale: 'siemens-27648',
  });
  assert.equal(mid.percent, 50);
  assert.equal(mid.engValue, 50);
  assert.equal(mid.plcRaw, 13824);
  assert.equal(mid.status, 'normal');

  const brk = calculateAnalogScale({
    signalType: '4-20mA',
    value: 2.1,
    minEng: 0,
    maxEng: 10,
    plcScale: 'siemens-27648',
  });
  assert.equal(brk.status, 'wire-break');

  const over = calculateAnalogScale({
    signalType: '4-20mA',
    value: 21.5,
    minEng: 0,
    maxEng: 10,
    plcScale: 'mitsu-4000',
  });
  assert.equal(over.status, 'over-range');

  const psu = calculatePsu24v(
    [
      { id: '1', label: 'PLC', qty: 1, currentA: 2 },
      { id: '2', label: 'Sensor', qty: 10, currentA: 0.1 },
    ],
    30,
  );
  assert.equal(psu.totalCurrentA, 3);
  assert.equal(psu.recommendedA, 3.9);
  assert.equal(psu.suggestedA, 5);

  const csv = buildBomCsv([
    {
      id: 'b1',
      modelId: 'm1',
      modelCode: 'LC1D25BD',
      brandName: 'Schneider Electric',
      seriesName: 'TeSys D',
      variantLabel: '3P, 25A, 24VDC',
      deviceId: 'contactor',
      deviceName: 'Khởi động từ',
      tag: '-KM1',
      qty: 2,
      note: 'Quạt hút, dự phòng',
      officialUrl: 'https://example.com',
      pdfSearchUrl: 'https://example.com/pdf',
    },
  ]);
  assert.ok(csv.startsWith('\uFEFF'), 'CSV should include UTF-8 BOM');
  assert.ok(csv.includes('"3P, 25A, 24VDC"'), 'CSV should quote cells containing commas');
  assert.ok(csv.includes('"Quạt hút, dự phòng"'));
});

test('AutoBase v4.0 findEquivalentModels returns diverse cross-brand alternatives', async () => {
  const { findEquivalentModels } = await loadTsModule('src/utils/engineeringUtils.ts');
  const catalog = JSON.parse(
    fs.readFileSync(path.join(ROOT, 'public', 'data', 'catalog-models.json'), 'utf8'),
  );

  const probes = ['A9F74316', 'LC1D25BD', '6ES7214-1AG40-0XB0'];
  for (const code of probes) {
    const target = catalog.models.find((m) => m.modelCode === code);
    if (!target) continue;
    const eqs = findEquivalentModels(target, catalog.models, 6);
    assert.ok(eqs.length > 0, `Expected cross-brand equivalents for ${code}`);
    const perBrand = new Map();
    for (let i = 0; i < eqs.length; i++) {
      const e = eqs[i];
      assert.notEqual(e.model.brandId, target.brandId, `Equivalent should be cross-brand for ${code}`);
      assert.equal(e.model.deviceId, target.deviceId, `Equivalent should share deviceId for ${code}`);
      perBrand.set(e.model.brandId, (perBrand.get(e.model.brandId) || 0) + 1);
      assert.ok(perBrand.get(e.model.brandId) <= 2, `At most 2 equivalents per brand for ${code}`);
      if (i > 0) {
        assert.ok(eqs[i - 1].score >= e.score, `Equivalents should be sorted descending for ${code}`);
      }
    }
  }
});

test('AutoBase v4.1 multi-axis taxonomy, reassignments & 4 new devices', async () => {
  const gallery = JSON.parse(
    fs.readFileSync(path.join(ROOT, 'public', 'data', 'gallery-data.json'), 'utf8'),
  );
  const catalog = JSON.parse(
    fs.readFileSync(path.join(ROOT, 'public', 'data', 'catalog-models.json'), 'utf8'),
  );
  const {
    classifyDevice,
    FUNCTIONAL_ROLE_MAP,
    ISA95_LEVEL_MAP,
    SUBCATEGORIES_BY_CATEGORY,
  } = await loadTsModule('src/constants/taxonomy.ts');

  const deviceById = new Map(gallery.devices.map((d) => [d.id, d]));

  // Reassigned misclassified devices in both gallery and catalog
  assert.equal(deviceById.get('iiot-gateway')?.category, 'networking');
  assert.equal(deviceById.get('electric-actuator')?.category, 'actuators-valves');
  for (const m of catalog.models) {
    if (m.deviceId === 'iiot-gateway') assert.equal(m.category, 'networking');
    if (m.deviceId === 'electric-actuator') assert.equal(m.category, 'actuators-valves');
  }

  // 4 new core devices exist with SVG on disk and >= 5 models each
  for (const newId of [
    'phase-monitor-relay',
    'ac-induction-motor',
    'load-break-switch',
    'control-enclosure',
  ]) {
    const dev = deviceById.get(newId);
    assert.ok(dev, `Missing new device ${newId}`);
    assert.ok(dev.productImage.endsWith('.svg'));
    const diskPath = path.join(ROOT, 'public', dev.productImage.slice(2));
    assert.ok(fs.existsSync(diskPath), `Missing SVG asset for ${newId}`);
    const models = catalog.models.filter((m) => m.deviceId === newId);
    assert.ok(models.length >= 5, `Expected >=5 models for ${newId}, got ${models.length}`);
  }

  // Every single one of 119 devices classifies cleanly across all 3 axes
  for (const dev of gallery.devices) {
    const cls = classifyDevice(dev);
    assert.ok(cls.functionalRoles.length > 0, `No functional roles for ${dev.id}`);
    for (const r of cls.functionalRoles) {
      assert.ok(FUNCTIONAL_ROLE_MAP[r], `Unknown role ${r} on ${dev.id}`);
    }
    assert.ok(ISA95_LEVEL_MAP[cls.isaLevel], `Unknown ISA-95 level ${cls.isaLevel} on ${dev.id}`);
    const validSubs = (SUBCATEGORIES_BY_CATEGORY[dev.category] || []).map((s) => s.id);
    assert.ok(
      validSubs.includes(cls.subCategoryId),
      `Invalid subCategory ${cls.subCategoryId} for ${dev.id} in ${dev.category}`,
    );
  }
});

test('AutoBase v4.2 every brand (82) and every device (119) has >= 5 catalog models', () => {
  const gallery = JSON.parse(
    fs.readFileSync(path.join(ROOT, 'public', 'data', 'gallery-data.json'), 'utf8'),
  );
  const catalog = JSON.parse(
    fs.readFileSync(path.join(ROOT, 'public', 'data', 'catalog-models.json'), 'utf8'),
  );

  const byBrand = new Map(gallery.brands.map((b) => [b.id, 0]));
  const byDev = new Map(gallery.devices.map((d) => [d.id, 0]));
  for (const m of catalog.models) {
    byBrand.set(m.brandId, (byBrand.get(m.brandId) || 0) + 1);
    byDev.set(m.deviceId, (byDev.get(m.deviceId) || 0) + 1);
  }

  for (const [brandId, count] of byBrand.entries()) {
    assert.ok(count >= 5, `Brand ${brandId} only has ${count} models (expected >= 5)`);
  }
  for (const [deviceId, count] of byDev.entries()) {
    assert.ok(count >= 5, `Device ${deviceId} only has ${count} models (expected >= 5)`);
  }
});

test('AutoBase v5.0 clean visuals, Lightbox components & 3 industrial panel maps', () => {
  const gallery = JSON.parse(
    fs.readFileSync(path.join(ROOT, 'public', 'data', 'gallery-data.json'), 'utf8'),
  );

  // 3 complete industrial panel maps with >= 30 hotspots total
  assert.ok(gallery.panels.length >= 3, `Expected >=3 panels, got ${gallery.panels.length}`);
  const totalHotspots = gallery.panels.reduce((s, p) => s + (p.hotspots?.length || 0), 0);
  assert.ok(totalHotspots >= 30, `Expected >=30 hotspots, got ${totalHotspots}`);

  // Zero watermarked / off-topic legacy images remain
  const bannedSubstrings = [
    'projuktiponno',
    'Communication_Cable',
    'Arduino_UNO',
    'Suction_cup_1',
    '80mm_fan',
    'Haar-Hygrometer',
    '3_Resistors',
    'Oil_level_Switch',
    'M1101M',
  ];
  for (const dev of gallery.devices) {
    const combined = `${dev.productImage || ''} ${dev.imageAttribution || ''} ${dev.imageSourceUrl || ''}`;
    for (const bad of bannedSubstrings) {
      assert.ok(
        !combined.toLowerCase().includes(bad.toLowerCase()),
        `Found banned legacy image reference "${bad}" on device ${dev.id}`,
      );
    }
  }

  // New visual components exist
  assert.ok(fs.existsSync(path.join(ROOT, 'src', 'components', 'StudioImage.tsx')));
  assert.ok(fs.existsSync(path.join(ROOT, 'src', 'components', 'ImageLightbox.tsx')));
  assert.ok(fs.existsSync(path.join(ROOT, 'src', 'components', 'visuals', 'MccCabinetSvg.tsx')));
  assert.ok(fs.existsSync(path.join(ROOT, 'src', 'components', 'visuals', 'PlcSafetyCabinetSvg.tsx')));
});

test('AutoBase v6.0 advanced calculators, Icu matching & Quiz/Multi-BOM files', async () => {
  const {
    calculateCableVoltageDrop,
    calculateCabinetThermal,
    calculatePneumaticCylinder,
    findEquivalentModels,
    buildBomCsv,
  } = await loadTsModule('src/utils/engineeringUtils.ts');

  // Cable voltage drop
  const cab3p = calculateCableVoltageDrop({
    system: '3p-400',
    currentA: 16,
    lengthM: 40,
    sectionMm2: 2.5,
    cosPhi: 0.85,
    conductor: 'cu',
  });
  assert.ok(cab3p.dropPct > 0 && cab3p.dropPct < 5, `Unexpected 3P dropPct: ${cab3p.dropPct}`);
  assert.ok(cab3p.recommendedMm2_3pct >= 1.5);

  const cab24 = calculateCableVoltageDrop({
    system: 'dc-24',
    currentA: 5,
    lengthM: 30,
    sectionMm2: 1.5,
    conductor: 'cu',
  });
  assert.equal(cab24.status, 'fail', '30m 5A 1.5mm2 at 24VDC should exceed 5% drop');
  assert.ok(cab24.recommendedMm2_3pct > 1.5);

  // Cabinet thermal & cooling
  const thermNatural = calculateCabinetThermal({
    widthMm: 800,
    heightMm: 1800,
    depthMm: 500,
    mounting: 'free',
    ambientC: 25,
    targetInternalC: 40,
    heatLoadW: 120,
  });
  assert.equal(thermNatural.recommendation, 'natural');

  const thermFan = calculateCabinetThermal({
    widthMm: 800,
    heightMm: 1800,
    depthMm: 500,
    mounting: 'wall',
    ambientC: 30,
    targetInternalC: 40,
    heatLoadW: 500,
  });
  assert.equal(thermFan.recommendation, 'fan');
  assert.ok(thermFan.fanFlowM3h > 0);

  const thermAc = calculateCabinetThermal({
    widthMm: 800,
    heightMm: 1800,
    depthMm: 500,
    mounting: 'wall',
    ambientC: 42,
    targetInternalC: 35,
    heatLoadW: 400,
  });
  assert.equal(thermAc.recommendation, 'ac');
  assert.ok(thermAc.recommendedAcW >= 400);

  // Pneumatic cylinder
  const pneu = calculatePneumaticCylinder({
    boreMm: 63,
    rodMm: 20,
    pressureBar: 6,
    strokeMm: 200,
    cyclesPerMin: 20,
    loadFactor: 0.65,
  });
  assert.ok(pneu.pushForceN > 1800 && pneu.pushForceN < 1950, `Unexpected pushForceN: ${pneu.pushForceN}`);
  assert.ok(pneu.safePushKgf > pneu.safePullKgf);
  assert.ok(pneu.airFlowNlMin > 100);

  // Icu (kA) lower-breaking-capacity warning in cross-brand equivalent matcher
  const targetMcb = {
    id: 't1',
    modelCode: 'S203-C16',
    seriesName: 'S200',
    variantLabel: '3P · C16 · 10kA',
    deviceId: 'mcb',
    brandId: 'abb',
    brandName: 'ABB',
    country: 'Thụy Sĩ',
    region: 'europe',
    category: 'power-protection',
    voltage: '400VAC',
    protocolOrSignal: 'Power 3P',
    ipRating: 'IP20',
    certifications: ['CE'],
    keySpecs: 'MCB 3P 16A 10kA',
    tier: 'Premium',
    officialUrl: 'https://example.com',
    pdfSearchUrl: 'https://example.com',
  };
  const weakCand = {
    ...targetMcb,
    id: 'c1',
    modelCode: 'NXB-63 3P C16',
    brandId: 'chint',
    brandName: 'CHINT Electric',
    variantLabel: '3P · C16 · 6kA',
    keySpecs: 'MCB 3P 16A 6kA',
    tier: 'Economy',
  };
  const eqs = findEquivalentModels(targetMcb, [targetMcb, weakCand], 4);
  assert.equal(eqs.length, 1);
  assert.ok(eqs[0].caution && eqs[0].caution.includes('6kA'), `Expected Icu warning, got: ${eqs[0].caution}`);

  // Multi-project CSV header
  const csv = buildBomCsv([], 'Tủ Bơm A');
  assert.ok(csv.includes('Tủ Bơm A'));

  // New v6.0 components exist
  assert.ok(fs.existsSync(path.join(ROOT, 'src', 'components', 'tools', 'AdvancedCalculators.tsx')));
  assert.ok(fs.existsSync(path.join(ROOT, 'src', 'components', 'ShortcutsModal.tsx')));
  assert.ok(fs.existsSync(path.join(ROOT, 'src', 'components', 'MobileBottomNav.tsx')));
  assert.ok(fs.existsSync(path.join(ROOT, 'src', 'components', 'ScrollToTopButton.tsx')));
});

test('AutoBase CN Group 1: 6 new Chinese motion/PLC/HMI brands, deepened Inovance & decoders', async () => {
  const gallery = JSON.parse(
    fs.readFileSync(path.join(ROOT, 'public', 'data', 'gallery-data.json'), 'utf8'),
  );
  const catalog = JSON.parse(
    fs.readFileSync(path.join(ROOT, 'public', 'data', 'catalog-models.json'), 'utf8'),
  );
  const { decodePartNumber } = await loadTsModule('src/utils/partNumberDecoder.ts');

  assert.ok(gallery.brands.length >= 91, `Expected >=91 brands, got ${gallery.brands.length}`);
  assert.ok(catalog.models.length >= 1420, `Expected >=1420 models, got ${catalog.models.length}`);

  const newCnIds = ['invt', 'xinje', 'leadshine', 'veichi', 'kinco', 'wecon'];
  for (const bid of newCnIds) {
    assert.ok(gallery.brands.some((b) => b.id === bid), `Missing brand: ${bid}`);
    const cnt = catalog.models.filter((m) => m.brandId === bid).length;
    assert.ok(cnt >= 8, `Expected >=8 models for ${bid}, got ${cnt}`);
  }
  const inovanceCnt = catalog.models.filter((m) => m.brandId === 'inovance').length;
  assert.ok(inovanceCnt >= 20, `Expected >=20 models for inovance, got ${inovanceCnt}`);

  const devIds = new Set(gallery.devices.map((d) => d.id));
  for (const m of catalog.models) {
    assert.ok(devIds.has(m.deviceId), `Invalid deviceId ${m.deviceId} on ${m.id}`);
  }
  for (const b of gallery.brands) {
    const cnt = catalog.models.filter((m) => m.brandId === b.id).length;
    assert.ok(cnt >= 5, `Brand ${b.id} has only ${cnt} models`);
  }

  for (const [code, expectedBrand] of [
    ['GD200A-015G/018P-4', 'INVT Electric'],
    ['MD500T7.5GB', 'Inovance Technology'],
    ['SV660NS2R8I', 'Inovance Technology'],
    ['XD5E-32T4-E', 'Xinje Electric'],
    ['CL57T', 'Leadshine Technology'],
    ['EL7-EC750F', 'Leadshine Technology'],
  ]) {
    const res = decodePartNumber(code);
    assert.ok(res, `Expected decoder hit for ${code}`);
    assert.equal(res.brandHint, expectedBrand);
    assert.ok(res.segments.length >= 2);
  }
});

test('AutoBase CN Group 2: 5 new Chinese robotics/vision brands & decoders', async () => {
  const gallery = JSON.parse(
    fs.readFileSync(path.join(ROOT, 'public', 'data', 'gallery-data.json'), 'utf8'),
  );
  const catalog = JSON.parse(
    fs.readFileSync(path.join(ROOT, 'public', 'data', 'catalog-models.json'), 'utf8'),
  );
  const { decodePartNumber } = await loadTsModule('src/utils/partNumberDecoder.ts');

  assert.ok(gallery.brands.length >= 96, `Expected >=96 brands, got ${gallery.brands.length}`);
  assert.ok(catalog.models.length >= 1466, `Expected >=1466 models, got ${catalog.models.length}`);

  const group2Ids = ['hikrobot', 'estun', 'dobot', 'jaka', 'aubo'];
  for (const bid of group2Ids) {
    assert.ok(gallery.brands.some((b) => b.id === bid), `Missing brand: ${bid}`);
    const cnt = catalog.models.filter((m) => m.brandId === bid).length;
    assert.ok(cnt >= 6, `Expected >=6 models for ${bid}, got ${cnt}`);
  }

  const devIds = new Set(gallery.devices.map((d) => d.id));
  for (const m of catalog.models) {
    assert.ok(devIds.has(m.deviceId), `Invalid deviceId ${m.deviceId} on ${m.id}`);
  }
  for (const b of gallery.brands) {
    const cnt = catalog.models.filter((m) => m.brandId === b.id).length;
    assert.ok(cnt >= 5, `Brand ${b.id} has only ${cnt} models`);
  }

  for (const [code, expectedBrand] of [
    ['MV-CS050-10GM', 'Hikrobot'],
    ['MV-ID3016M', 'Hikrobot'],
    ['ER20-1780', 'Estun Automation'],
    ['ER8-1450-HW', 'Estun Automation'],
    ['CR10A', 'Dobot Robotics'],
    ['JAKA Zu 7', 'JAKA Robotics'],
    ['AUBO-i5', 'AUBO Robotics'],
  ]) {
    const res = decodePartNumber(code);
    assert.ok(res, `Expected decoder hit for ${code}`);
    assert.equal(res.brandHint, expectedBrand);
    assert.ok(res.segments.length >= 2);
  }
});

test('AutoBase CN Group 3: 7 new Chinese power/process/DCS/network brands, deepened CHINT & decoders', async () => {
  const gallery = JSON.parse(
    fs.readFileSync(path.join(ROOT, 'public', 'data', 'gallery-data.json'), 'utf8'),
  );
  const catalog = JSON.parse(
    fs.readFileSync(path.join(ROOT, 'public', 'data', 'catalog-models.json'), 'utf8'),
  );
  const { decodePartNumber } = await loadTsModule('src/utils/partNumberDecoder.ts');

  assert.ok(gallery.brands.length >= 103, `Expected >=103 brands, got ${gallery.brands.length}`);
  assert.ok(catalog.models.length >= 1528, `Expected >=1528 models, got ${catalog.models.length}`);

  const group3Ids = ['delixi', 'mornsun', 'supmea', 'lanbao', 'supcon', 'hollysys', '3onedata'];
  for (const bid of group3Ids) {
    assert.ok(gallery.brands.some((b) => b.id === bid), `Missing brand: ${bid}`);
    const cnt = catalog.models.filter((m) => m.brandId === bid).length;
    assert.ok(cnt >= 6, `Expected >=6 models for ${bid}, got ${cnt}`);
  }
  const chintCnt = catalog.models.filter((m) => m.brandId === 'chint').length;
  assert.ok(chintCnt >= 24, `Expected >=24 models for chint, got ${chintCnt}`);

  const devIds = new Set(gallery.devices.map((d) => d.id));
  for (const m of catalog.models) {
    assert.ok(devIds.has(m.deviceId), `Invalid deviceId ${m.deviceId} on ${m.id}`);
  }
  for (const b of gallery.brands) {
    const cnt = catalog.models.filter((m) => m.brandId === b.id).length;
    assert.ok(cnt >= 5, `Brand ${b.id} has only ${cnt} models`);
  }

  for (const [code, expectedBrand] of [
    ['CJX2s-1810', 'Delixi Electric'],
    ['LIF240-10B24R2', 'Mornsun Power'],
    ['SUP-LDG-DN50', 'Supmea Automation'],
    ['IES3010-2GS', '3onedata'],
    ['NP301-RS485', '3onedata'],
  ]) {
    const res = decodePartNumber(code);
    assert.ok(res, `Expected decoder hit for ${code}`);
    assert.equal(res.brandHint, expectedBrand);
    assert.ok(res.segments.length >= 2);
  }
});

test('AutoBase v7.0 Part 1: 12 wiring circuits & 4 engineering cheat sheets', () => {
  assert.ok(
    fs.existsSync(path.join(ROOT, 'src', 'components', 'tools', 'ReferenceCheatSheets.tsx')),
    'Missing ReferenceCheatSheets.tsx',
  );
  const wiringSrc = fs.readFileSync(
    path.join(ROOT, 'src', 'components', 'tools', 'SystemWiringLibrary.tsx'),
    'utf8',
  );
  for (const id of [
    'dol',
    'star-delta',
    'vfd-plc',
    'loop-420',
    'safety-sto',
    'pnp-npn',
    'reversing-motor',
    'ats-grid-gen',
    'pt100-rtd',
    'rs485-modbus',
    'encoder-wiring',
    'level-61f',
  ]) {
    assert.ok(wiringSrc.includes(`id: '${id}'`), `Missing wiring circuit: ${id}`);
  }
});

test('AutoBase v7.1 Part 2: VFD Fault Code Lookup (6 major brands & accent-free search)', async () => {
  assert.ok(
    fs.existsSync(path.join(ROOT, 'src', 'components', 'tools', 'VfdFaultLookup.tsx')),
    'Missing VfdFaultLookup.tsx',
  );
  const { VFD_FAULT_CODES, VFD_BRANDS, searchVfdFaults } = await loadTsModule('src/data/vfdFaultCodes.ts');
  assert.ok(VFD_FAULT_CODES.length >= 45, `Expected >=45 fault codes, got ${VFD_FAULT_CODES.length}`);
  assert.equal(VFD_BRANDS.length, 6);
  for (const b of VFD_BRANDS) {
    const cnt = VFD_FAULT_CODES.filter((f) => f.brand === b).length;
    assert.ok(cnt >= 7, `Expected >=7 fault codes for ${b}, got ${cnt}`);
  }
  assert.ok(searchVfdFaults('OCF', 'all', 'all').some((f) => f.brand === 'Schneider'));
  assert.ok(searchVfdFaults('F30001', 'all', 'all').some((f) => f.brand === 'Siemens'));
  assert.ok(searchVfdFaults('Err05', 'all', 'all').some((f) => f.brand === 'Inovance'));
  assert.ok(searchVfdFaults('cham dat', 'all', 'all').length >= 4);
  assert.ok(searchVfdFaults('STO', 'all', 'all').length >= 3);
});

test('AutoBase v7.2 Part 3: 3-tier Selection Wizard (8 scenarios & custom 3-tier comparison)', async () => {
  assert.ok(
    fs.existsSync(path.join(ROOT, 'src', 'components', 'tools', 'SelectionWizard.tsx')),
    'Missing SelectionWizard.tsx',
  );
  const catalog = JSON.parse(
    fs.readFileSync(path.join(ROOT, 'public', 'data', 'catalog-models.json'), 'utf8'),
  );
  const {
    WIZARD_SCENARIOS,
    buildThreeTierComparison,
  } = await loadTsModule('src/utils/selectionWizard.ts');

  assert.equal(WIZARD_SCENARIOS.length, 8);
  for (const sc of WIZARD_SCENARIOS) {
    assert.ok(sc.slots.length >= 3, `Expected >=3 slots for scenario ${sc.id}`);
    for (const slot of sc.slots) {
      const res = buildThreeTierComparison(catalog.models, slot.deviceId, slot.keyword, 1);
      assert.ok(res.premium.length >= 1, `Missing premium for ${sc.id}:${slot.deviceId}`);
      assert.ok(res.balanced.length >= 1, `Missing balanced for ${sc.id}:${slot.deviceId}`);
      assert.ok(res.economy.length >= 1, `Missing economy for ${sc.id}:${slot.deviceId}`);
    }
  }

  const vfdRes = buildThreeTierComparison(catalog.models, 'vfd', '15kw', 2);
  assert.ok(vfdRes.premium.length >= 1 && vfdRes.balanced.length >= 1 && vfdRes.economy.length >= 1);
  const psuRes = buildThreeTierComparison(catalog.models, 'psu-24v', '240w', 2);
  assert.ok(psuRes.balanced.some((m) => m.brandId === 'meanwell'));
  assert.ok(psuRes.economy.some((m) => m.brandId === 'mornsun'));
  const swRes = buildThreeTierComparison(catalog.models, 'industrial-switch', '', 2);
  assert.ok(swRes.balanced.some((m) => m.brandId === 'moxa'));
  assert.ok(swRes.economy.some((m) => m.brandId === '3onedata'));
});

test('AutoBase v7.3 Part 4: 5 interactive maps (P&ID + Robot Cell) & pure reference mode (no Quiz)', () => {
  assert.ok(
    !fs.existsSync(path.join(ROOT, 'src', 'components', 'QuizView.tsx')),
    'QuizView.tsx should be removed in pure reference mode',
  );
  const gallery = JSON.parse(
    fs.readFileSync(path.join(ROOT, 'public', 'data', 'gallery-data.json'), 'utf8'),
  );
  assert.ok(gallery.panels.length >= 5, `Expected >=5 interactive maps, got ${gallery.panels.length}`);
  const pid = gallery.panels.find((p) => p.id === 'panel-pid-water-04');
  const rob = gallery.panels.find((p) => p.id === 'panel-robot-cell-05');
  assert.ok(pid && pid.hotspots.length >= 10);
  assert.ok(rob && rob.hotspots.length >= 11);

  const devIds = new Set(gallery.devices.map((d) => d.id));
  for (const panel of gallery.panels) {
    for (const hs of panel.hotspots) {
      assert.ok(devIds.has(hs.deviceId), `Invalid deviceId ${hs.deviceId} in panel ${panel.id}`);
    }
  }
  assert.ok(fs.existsSync(path.join(ROOT, 'src', 'components', 'visuals', 'PidWaterStationSvg.tsx')));
  assert.ok(fs.existsSync(path.join(ROOT, 'src', 'components', 'visuals', 'RobotPackagingCellSvg.tsx')));
});
