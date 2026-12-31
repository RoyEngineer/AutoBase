import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { GLOBAL_BRANDS } from './seed-data/brands.mjs';
import { POWER_PROTECTION_DEVICES } from './seed-data/categories/01-power-protection.mjs';
import { MOTOR_CONTROL_DEVICES } from './seed-data/categories/02-motor-control.mjs';
import { DISCRETE_SENSORS_DEVICES } from './seed-data/categories/03-discrete-sensors.mjs';
import { PROCESS_INSTRUMENTS_DEVICES } from './seed-data/categories/04-process-instruments.mjs';
import { ACTUATORS_VALVES_DEVICES } from './seed-data/categories/05-actuators-valves.mjs';
import { CONTROL_HMI_DEVICES } from './seed-data/categories/06-control-hmi.mjs';
import { FUNCTIONAL_SAFETY_DEVICES } from './seed-data/categories/07-functional-safety.mjs';
import { NETWORKING_DEVICES } from './seed-data/categories/08-networking.mjs';
import { PANEL_ACCESSORIES_DEVICES } from './seed-data/categories/09-panel-accessories.mjs';
import { ROBOTICS_INTRALOGISTICS_DEVICES } from './seed-data/categories/10-robotics-intralogistics.mjs';
import { FIELD_TEST_TOOLS_DEVICES } from './seed-data/categories/11-field-test-tools.mjs';
import { GLOSSARY_ENTRIES } from './seed-data/glossary.mjs';
import { SEED_CATALOG_MODELS } from './seed-data/models/index.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');
const DATA_FILE = path.join(ROOT, 'public', 'data', 'gallery-data.json');
const CATALOG_FILE = path.join(ROOT, 'public', 'data', 'catalog-models.json');
const MODEL_IMAGES_FILE = path.join(ROOT, 'scripts', 'seed-data', 'model-images.json');

const ALL_DEVICES = [
  ...POWER_PROTECTION_DEVICES,
  ...MOTOR_CONTROL_DEVICES,
  ...DISCRETE_SENSORS_DEVICES,
  ...PROCESS_INSTRUMENTS_DEVICES,
  ...ACTUATORS_VALVES_DEVICES,
  ...CONTROL_HMI_DEVICES,
  ...FUNCTIONAL_SAFETY_DEVICES,
  ...NETWORKING_DEVICES,
  ...PANEL_ACCESSORIES_DEVICES,
  ...ROBOTICS_INTRALOGISTICS_DEVICES,
  ...FIELD_TEST_TOOLS_DEVICES,
];

// Official product/catalog search URL builders for global manufacturers
function buildOfficialProductUrl(brandId, seriesName, orderCode, fallbackUrl) {
  const cleanCode = encodeURIComponent(String(orderCode || seriesName || '').trim());
  const firstToken = encodeURIComponent(
    String(orderCode || seriesName || '').split(/[ /]/)[0].trim(),
  );

  const map = {
    siemens: `https://mall.industry.siemens.com/mall/en/WW/Catalog/Search/?searchTerm=${firstToken}`,
    schneider: `https://www.se.com/ww/en/search/?q=${firstToken}`,
    abb: `https://new.abb.com/products/${firstToken}`,
    'phoenix-contact': `https://www.phoenixcontact.com/en-pc/search?q=${firstToken}`,
    beckhoff: `https://www.beckhoff.com/en-en/search/?search=${firstToken}`,
    festo: `https://www.festo.com/us/en/search/?text=${firstToken}`,
    ifm: `https://www.ifm.com/us/en/search?q=${firstToken}`,
    sick: `https://www.sick.com/ag/en/search?text=${firstToken}`,
    'endress-hauser': `https://www.endress.com/en/search?searchTerm=${firstToken}`,
    pilz: `https://www.pilz.com/en-INT/search?q=${firstToken}`,
    wika: `https://www.wika.com/en-en/search.WIKA?search=${firstToken}`,
    'pepperl-fuchs': `https://www.pepperl-fuchs.com/global/en/search.htm?q=${firstToken}`,
    balluff: `https://www.balluff.com/en-us/search?q=${firstToken}`,
    danfoss: `https://www.danfoss.com/en/search/?q=${firstToken}`,
    weidmuller: `https://catalog.weidmueller.com/procat/Search.jsp?search=${firstToken}`,
    wago: `https://www.wago.com/global/search?text=${firstToken}`,
    sew: `https://www.sew-eurodrive.com/search.html?q=${cleanCode}`,
    'br-automation': `https://www.br-automation.com/en/search/?q=${firstToken}`,
    vega: `https://www.vega.com/en/search?q=${cleanCode}`,
    rittal: `https://www.rittal.com/com-en/products/search?q=${firstToken}`,
    rockwell: `https://www.rockwellautomation.com/en-us/search.html?q=${firstToken}`,
    emerson: `https://www.emerson.com/en-us/catalog?q=${firstToken}`,
    honeywell: `https://process.honeywell.com/us/en/search?q=${firstToken}`,
    banner: `https://www.bannerengineering.com/us/en/search.html?q=${firstToken}`,
    cognex: `https://www.cognex.com/search?q=${firstToken}`,
    parker: `https://ph.parker.com/us/en/search?q=${firstToken}`,
    eaton: `https://www.eaton.com/us/en-us/search.html?q=${firstToken}`,
    fluke: `https://www.fluke.com/en-us/search?q=${firstToken}`,
    mitsubishi: `https://www.mitsubishielectric.com/fa/search/index.html?q=${firstToken}`,
    omron: `https://www.ia.omron.com/products/search/?keyword=${firstToken}`,
    keyence: `https://www.keyence.com/search/?q=${firstToken}`,
    yaskawa: `https://www.yaskawa.com/search?q=${firstToken}`,
    yokogawa: `https://www.yokogawa.com/search/?q=${firstToken}`,
    smc: `https://www.smcworld.com/en-jp/search/?q=${firstToken}`,
    fanuc: `https://www.fanuc.com/search/?q=${firstToken}`,
    delta: `https://www.deltaww.com/en-US/search?q=${firstToken}`,
    moxa: `https://www.moxa.com/en/search?q=${firstToken}`,
    meanwell: `https://www.meanwell.com/productCatalog.aspx?keyword=${firstToken}`,
    'ls-electric': `https://www.ls-electric.com/search?keyword=${firstToken}`,
    autonics: `https://www.autonics.com/search/result?query=${firstToken}`,
    inovance: `https://www.inovance.eu/search?q=${firstToken}`,
    flir: `https://www.flir.com/search/?query=${firstToken}`,
    hioki: `https://www.hioki.com/global/search/?q=${firstToken}`,
    drager: `https://www.draeger.com/en_seeur/Search?q=${firstToken}`,
    vaisala: `https://www.vaisala.com/en/search?keywords=${firstToken}`,
    kuka: `https://www.kuka.com/en-de/search?q=${firstToken}`,
    'universal-robots': `https://www.universal-robots.com/search/?q=${firstToken}`,
    'bosch-rexroth': `https://www.boschrexroth.com/en/xc/search/?q=${firstToken}`,
    turck: `https://www.turck.de/en/search.php?q=${firstToken}`,
    krohne: `https://krohne.com/en/search?q=${firstToken}`,
    finder: `https://www.findernet.com/en/worldwide/search/?q=${firstToken}`,
    harting: `https://www.harting.com/en/search?q=${firstToken}`,
    murrelektronik: `https://shop.murrelektronik.com/en/search/?q=${firstToken}`,
    hirschmann: `https://www.belden.com/search#q=${firstToken}`,
    lenze: `https://www.lenze.com/en-de/search/?q=${firstToken}`,
    nidec: `https://www.controltechniques.com/search?q=${firstToken}`,
    'red-lion': `https://www.redlion.net/search?q=${firstToken}`,
    ashcroft: `https://www.ashcroft.com/search/?q=${firstToken}`,
    'pro-face': `https://www.proface.com/en/search?q=${firstToken}`,
    'fuji-electric': `https://www.fujielectric.com/search/?q=${firstToken}`,
    panasonic: `https://industry.panasonic.com/global/en/search?q=${firstToken}`,
    idec: `https://www.idec.com/search?q=${firstToken}`,
    'oriental-motor': `https://www.orientalmotor.com/search/index.html?q=${firstToken}`,
    azbil: `https://www.azbil.com/search/?q=${firstToken}`,
    weintek: `https://www.weintek.com/globalw/Search/Search.aspx?q=${firstToken}`,
    airtac: `https://www.airtac.com/search.html?q=${firstToken}`,
    chint: `https://www.chintglobal.com/global/en/search.html?q=${firstToken}`,
  };
  return map[brandId] || fallbackUrl;
}

// Verified Wikipedia technical reference articles
const WIKI_ARTICLES = {
  mcb: 'Circuit_breaker',
  mccb: 'Circuit_breaker',
  acb: 'Circuit_breaker',
  mpcb: 'Circuit_breaker',
  'rccb-rcbo': 'Residual-current_device',
  spd: 'Surge_protector',
  'industrial-fuse': 'Fuse_(electrical)',
  'psu-24v': 'Switched-mode_power_supply',
  'dc-ups': 'Uninterruptible_power_supply',
  'control-transformer': 'Transformer',
  'power-meter': 'Electricity_meter',
  'apfc-capacitor-bank': 'Power_factor',
  'ct-vt-instrument': 'Current_transformer',
  'ats-switch': 'Transfer_switch',
  contactor: 'Contactor',
  'overload-relay': 'Overload_relay',
  ssr: 'Solid-state_relay',
  vfd: 'Variable-frequency_drive',
  'soft-starter': 'Motor_soft_starter',
  'servo-drive': 'Servomotor',
  'stepper-drive': 'Stepper_motor',
  'braking-resistor': 'Dynamic_braking',
  'emc-filter': 'Electromagnetic_interference',
  'geared-motor': 'Electric_motor',
  'electric-actuator': 'Linear_actuator',
  'bldc-drive': 'Brushless_DC_electric_motor',
  'inductive-sensor': 'Inductive_sensor',
  'capacitive-sensor': 'Capacitive_sensing',
  'magnetic-cylinder-switch': 'Reed_switch',
  'photo-sensor': 'Photoelectric_sensor',
  'fiber-optic-sensor': 'Fiber-optic_sensor',
  'laser-distance-sensor': 'Laser_rangefinder',
  'ultrasonic-sensor': 'Ultrasonic_transducer',
  'limit-switch': 'Limit_switch',
  'incremental-encoder': 'Incremental_encoder',
  'absolute-encoder': 'Rotary_encoder',
  'magnetostrictive-sensor': 'Linear_variable_differential_transformer',
  'vision-camera': 'Machine_vision',
  'industrial-rfid': 'Radio-frequency_identification',
  pt100: 'Resistance_thermometer',
  thermocouple: 'Thermocouple',
  'ir-pyrometer': 'Pyrometer',
  'pressure-tx': 'Pressure_sensor',
  'dp-transmitter': 'Pressure_sensor',
  'pressure-switch': 'Pressure_switch',
  'mag-flowmeter': 'Magnetic_flow_meter',
  'coriolis-flowmeter': 'Mass_flow_meter',
  'vortex-ultrasonic-flow': 'Flow_measurement',
  'radar-level': 'Level_sensor',
  'vibrating-fork-level': 'Level_sensor',
  'ph-conductivity': 'PH_meter',
  'load-cell': 'Load_cell',
  'vibration-sensor': 'Accelerometer',
  'dew-point-sensor': 'Dew_point',
  'humidity-transmitter': 'Hygrometer',
  'mechanical-pressure-gauge': 'Pressure_measurement',
  'solenoid-valve': 'Solenoid_valve',
  'solenoid-valve-53': 'Directional_control_valve',
  'valve-island': 'Solenoid_valve',
  'frl-unit': 'Pressure_regulator',
  'proportional-regulator': 'Pressure_regulator',
  'pneumatic-cylinder': 'Pneumatic_cylinder',
  'vacuum-ejector': 'Vacuum_ejector',
  'actuated-ball-valve': 'Ball_valve',
  'control-valve': 'Control_valve',
  'hydraulic-valve': 'Hydraulic_machinery',
  'plc-compact': 'Programmable_logic_controller',
  'plc-modular': 'Programmable_logic_controller',
  'remote-io': 'Programmable_logic_controller',
  'dcs-controller': 'Distributed_control_system',
  'industrial-pc': 'Industrial_PC',
  'hmi-panel': 'Human–machine_interface',
  'pid-controller': 'Proportional–integral–derivative_controller',
  'smart-relay': 'Programmable_logic_controller',
  'iiot-gateway': 'Industrial_internet_of_things',
  'estop-button': 'Kill_switch',
  'safety-relay': 'Safety_relay',
  'safety-plc': 'Programmable_logic_controller',
  'safety-light-curtain': 'Light_curtain',
  'safety-laser-scanner': 'Lidar',
  'safety-door-interlock': 'Interlock',
  'two-hand-control': 'Machine_guarding',
  'is-barrier': 'Intrinsic_safety',
  'ex-control-station': 'Electrical_equipment_in_hazardous_areas',
  'gas-detector': 'Gas_detector',
  'safety-mat-bumper': 'Machine_guarding',
  'unmanaged-switch': 'Network_switch',
  'industrial-switch': 'Network_switch',
  'poe-switch': 'Power_over_Ethernet',
  'fiber-media-converter': 'Fiber_media_converter',
  'rs485-gateway': 'RS-485',
  'fieldbus-converter': 'Fieldbus',
  'io-link-master': 'IO-Link',
  'ot-firewall-vpn': 'Firewall_(computing)',
  'interface-relay': 'Relay',
  'timer-relay': 'Time_switch',
  'signal-isolator': 'Signal_conditioning',
  'terminal-block': 'Screw_terminal',
  'pushbuttons-pilots': 'Push-button',
  'stack-light': 'Stack_light',
  'cabinet-fan-heater': 'Electrical_enclosure',
  'enclosure-ac': 'Electrical_enclosure',
  'cable-gland-duct': 'DIN_rail',
  'panel-potentiometer': 'Potentiometer',
  'robot-6axis': 'Industrial_robot',
  'robot-scara': 'SCARA',
  'robot-delta': 'Delta_robot',
  cobot: 'Cobot',
  'agv-amr': 'Automated_guided_vehicle',
  'linear-shuttle': 'Linear_motor',
  'digital-multimeter': 'Multimeter',
  'clamp-meter': 'Current_clamp',
  'insulation-tester': 'Megohmmeter',
  'loop-calibrator': 'Current_loop',
  'thermal-camera': 'Thermographic_camera',
};

// Validate uniqueness
const brandIds = new Set();
for (const b of GLOBAL_BRANDS) {
  if (brandIds.has(b.id)) {
    throw new Error(`Duplicate brand id: ${b.id}`);
  }
  brandIds.add(b.id);
}

const deviceIds = new Set();
let totalSeries = 0;
for (const d of ALL_DEVICES) {
  if (deviceIds.has(d.id)) {
    throw new Error(`Duplicate device id: ${d.id}`);
  }
  deviceIds.add(d.id);
  for (const s of d.series || []) {
    if (!brandIds.has(s.brandId)) {
      throw new Error(`Device ${d.id} references unknown brandId: ${s.brandId}`);
    }
    totalSeries += 1;
  }
}

// Verify glossary uniqueness & device cross-links
const glossaryIds = new Set();
const coOccur = new Map();
for (const entry of GLOSSARY_ENTRIES) {
  if (glossaryIds.has(entry.id)) {
    throw new Error(`Duplicate glossary id: ${entry.id}`);
  }
  glossaryIds.add(entry.id);
  const refs = entry.relatedDeviceIds || [];
  for (const refId of refs) {
    if (!deviceIds.has(refId)) {
      throw new Error(`Glossary entry "${entry.term}" references unknown device id: ${refId}`);
    }
  }
  // Build co-occurrence graph for relatedDeviceIds
  for (let i = 0; i < refs.length; i++) {
    for (let j = 0; j < refs.length; j++) {
      if (i === j) continue;
      const a = refs[i];
      const b = refs[j];
      if (!coOccur.has(a)) coOccur.set(a, new Map());
      const m = coOccur.get(a);
      m.set(b, (m.get(b) || 0) + 1);
    }
  }
}

// Group devices by category for fallback ecosystem cross-links
const byCategory = new Map();
for (const d of ALL_DEVICES) {
  const list = byCategory.get(d.category) || [];
  list.push(d.id);
  byCategory.set(d.category, list);
}

// Preserve existing panels, bookmarked, mastery & already-collected images
let existingPanels = [];
const existingMediaById = new Map();
if (fs.existsSync(DATA_FILE)) {
  try {
    const existing = JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'));
    if (Array.isArray(existing.panels) && existing.panels.length > 0) {
      existingPanels = existing.panels;
    }
    if (Array.isArray(existing.devices)) {
      for (const old of existing.devices) {
        existingMediaById.set(old.id, {
          productImage: old.productImage,
          imageAttribution: old.imageAttribution,
          imageSourceUrl: old.imageSourceUrl,
          fieldImage: old.fieldImage,
          datasheetUrl:
            old.datasheetUrl && old.datasheetUrl.startsWith('./uploads/')
              ? old.datasheetUrl
              : undefined,
          datasheetName:
            old.datasheetUrl && old.datasheetUrl.startsWith('./uploads/')
              ? old.datasheetName
              : undefined,
          mastery: old.mastery,
          bookmarked: Boolean(old.bookmarked),
        });
      }
    }
  } catch (err) {
    console.warn('Warning: could not parse existing gallery-data.json:', err.message);
  }
}

if (existingPanels.length === 0) {
  existingPanels = [
    {
      id: 'panel-main-01',
      name: 'Tủ điều khiển động cơ & PLC tiêu chuẩn',
      description: 'Sơ đồ điển hình kết nối từ nguồn tổng, bảo vệ động cơ, bộ nguồn 24VDC đến PLC, Switch mạng, Rơ-le, Contactor, Biến tần và thiết bị hiện trường.',
      hotspots: [
        { id: 'hs-q1', label: '-Q1', deviceId: 'mcb', x: 11.2, y: 25.2, note: 'MCB tổng nhánh điều khiển 1P/2P.' },
        { id: 'hs-q2', label: '-Q2', deviceId: 'mpcb', x: 22.3, y: 25.2, note: 'MPCB bảo vệ động cơ 3 pha phía trước Contactor -KM1.' },
        { id: 'hs-t1', label: '-T1', deviceId: 'psu-24v', x: 40.0, y: 25.0, note: 'Nguồn DIN-rail 24VDC/10A.' },
        { id: 'hs-plc', label: '-PLC', deviceId: 'plc-modular', x: 18.3, y: 51.7, note: 'CPU PLC Modular.' },
        { id: 'hs-sw1', label: '-SW1', deviceId: 'industrial-switch', x: 38.7, y: 51.9, note: 'Switch Ethernet công nghiệp.' },
        { id: 'hs-k1', label: '-K1', deviceId: 'interface-relay', x: 52.4, y: 51.9, note: 'Dãy rơ-le trung gian.' },
        { id: 'hs-km1', label: '-KM1', deviceId: 'contactor', x: 14.2, y: 77.2, note: 'Contactor 3 pha.' },
        { id: 'hs-u1', label: '-U1', deviceId: 'vfd', x: 33.9, y: 77.8, note: 'Biến tần VFD điều tốc động cơ.' },
        { id: 'hs-b1', label: '-B1', deviceId: 'inductive-sensor', x: 85.6, y: 31.9, note: 'Cảm biến tiệm cận PNP 3 dây.' },
        { id: 'hs-y1', label: '-Y1', deviceId: 'solenoid-valve', x: 85.6, y: 67.2, note: 'Van điện từ khí nén 5/2.' },
      ],
    },
  ];
}

for (const panel of existingPanels) {
  for (const hs of panel.hotspots || []) {
    if (!deviceIds.has(hs.deviceId)) {
      console.warn(`Warning: Panel hotspot ${hs.label} references missing deviceId: ${hs.deviceId}`);
    }
  }
}

const mergedDevices = ALL_DEVICES.map((d, index) => {
  const prev = existingMediaById.get(d.id);

  // Upgrade every series officialUrl to deep product/order-code search page
  const enrichedSeries = (d.series || []).map((s) => ({
    ...s,
    officialUrl: buildOfficialProductUrl(
      s.brandId,
      s.seriesName,
      s.sampleOrderCode,
      s.officialUrl,
    ),
  }));

  // Build ReferenceLinks (Catalog #1 + Direct PDF Datasheet Search + Catalog #2 + Wikipedia)
  const referenceLinks = [];
  if (enrichedSeries[0]) {
    const s1 = enrichedSeries[0];
    referenceLinks.push({
      label: `Catalog ${s1.brandName} — ${s1.seriesName}`,
      url: s1.officialUrl,
      kind: 'catalog',
    });
    const pdfQuery = encodeURIComponent(
      `${s1.brandName} ${s1.sampleOrderCode} ${s1.seriesName} datasheet filetype:pdf`,
    );
    referenceLinks.push({
      label: `Tìm PDF Datasheet (${s1.sampleOrderCode})`,
      url: `https://www.google.com/search?q=${pdfQuery}`,
      kind: 'pdf-search',
    });
  } else {
    const pdfQuery = encodeURIComponent(`${d.englishName} industrial datasheet filetype:pdf`);
    referenceLinks.push({
      label: `Tìm PDF Datasheet (${d.englishName})`,
      url: `https://www.google.com/search?q=${pdfQuery}`,
      kind: 'pdf-search',
    });
  }
  if (enrichedSeries[1]) {
    const s2 = enrichedSeries[1];
    referenceLinks.push({
      label: `Catalog ${s2.brandName} — ${s2.seriesName}`,
      url: s2.officialUrl,
      kind: 'catalog',
    });
  }
  if (WIKI_ARTICLES[d.id]) {
    referenceLinks.push({
      label: `Wikipedia: ${WIKI_ARTICLES[d.id].replace(/_/g, ' ')}`,
      url: `https://en.wikipedia.org/wiki/${encodeURIComponent(WIKI_ARTICLES[d.id])}`,
      kind: 'wiki',
    });
  }

  // Primary datasheet URL (preserve local uploaded PDF first)
  const datasheetUrl =
    prev?.datasheetUrl ||
    enrichedSeries[0]?.officialUrl ||
    referenceLinks[0]?.url;
  const datasheetName =
    prev?.datasheetName ||
    (enrichedSeries[0]
      ? `Catalog & Datasheet ${enrichedSeries[0].brandName} ${enrichedSeries[0].seriesName}`
      : `Datasheet ${d.englishName}`);

  // Compute top 5 relatedDeviceIds from glossary co-occurrence + same category
  const scored = Array.from(coOccur.get(d.id)?.entries() || [])
    .sort((a, b) => b[1] - a[1])
    .map(([id]) => id);
  const sameCat = (byCategory.get(d.category) || []).filter((id) => id !== d.id);
  const relatedSet = new Set();
  for (const id of [...scored, ...sameCat]) {
    if (relatedSet.size >= 5) break;
    if (deviceIds.has(id) && id !== d.id) {
      relatedSet.add(id);
    }
  }

  return {
    ...d,
    dexNumber: index + 1,
    series: enrichedSeries,
    referenceLinks,
    relatedDeviceIds: Array.from(relatedSet),
    datasheetUrl,
    datasheetName,
    ...(prev?.productImage ? { productImage: prev.productImage } : {}),
    ...(prev?.imageAttribution ? { imageAttribution: prev.imageAttribution } : {}),
    ...(prev?.imageSourceUrl ? { imageSourceUrl: prev.imageSourceUrl } : {}),
    ...(prev?.fieldImage ? { fieldImage: prev.fieldImage } : {}),
    ...(prev?.mastery ? { mastery: prev.mastery } : {}),
    bookmarked: Boolean(prev?.bookmarked),
  };
});

const payload = {
  version: 3,
  updatedAt: new Date().toISOString(),
  brands: GLOBAL_BRANDS,
  devices: mergedDevices,
  panels: existingPanels,
  glossary: GLOSSARY_ENTRIES,
};

fs.mkdirSync(path.dirname(DATA_FILE), { recursive: true });
fs.writeFileSync(DATA_FILE, JSON.stringify(payload, null, 2), 'utf8');

// === BUILD SHARDED CATALOG MODELS (catalog-models.json) ===
const brandById = new Map(GLOBAL_BRANDS.map((b) => [b.id, b]));
const deviceById = new Map(mergedDevices.map((d) => [d.id, d]));

function slugifyId(str) {
  return String(str)
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 64);
}

// Load curated brand/series/model Wikimedia manifest (optional)
let modelImagesManifest = { byModelCode: {}, bySeriesKey: {}, byBrandDevice: {} };
if (fs.existsSync(MODEL_IMAGES_FILE)) {
  try {
    const parsed = JSON.parse(fs.readFileSync(MODEL_IMAGES_FILE, 'utf8'));
    modelImagesManifest = {
      byModelCode: parsed.byModelCode || {},
      bySeriesKey: parsed.bySeriesKey || {},
      byBrandDevice: parsed.byBrandDevice || {},
    };
  } catch (err) {
    console.warn('Warning: could not parse model-images.json:', err.message);
  }
}

// Preserve userAdded models, user-attached images & bookmarked flags from existing catalog-models.json
const existingBookmarkedIds = new Set();
const existingUserImages = new Map();
const existingUserAdded = [];
if (fs.existsSync(CATALOG_FILE)) {
  try {
    const oldCat = JSON.parse(fs.readFileSync(CATALOG_FILE, 'utf8'));
    if (Array.isArray(oldCat.models)) {
      for (const m of oldCat.models) {
        if (m.bookmarked) existingBookmarkedIds.add(m.id);
        if (m.imageMatch === 'user' && m.imageUrl) {
          existingUserImages.set(m.id, {
            imageUrl: m.imageUrl,
            imageAttribution: m.imageAttribution,
            imageSourceUrl: m.imageSourceUrl,
            imageMatch: 'user',
          });
        }
        if (m.userAdded) existingUserAdded.push(m);
      }
    }
  } catch (err) {
    console.warn('Warning: could not parse existing catalog-models.json:', err.message);
  }
}

function resolveModelImage(id, brandId, seriesName, deviceId, modelCode) {
  const userImg = existingUserImages.get(id);
  if (userImg) return userImg;

  const exact = modelImagesManifest.byModelCode[modelCode];
  if (exact && exact.imageUrl) {
    return {
      imageUrl: exact.imageUrl,
      imageAttribution: exact.imageAttribution,
      imageSourceUrl: exact.imageSourceUrl,
      imageMatch: 'exact',
    };
  }

  const seriesKey = `${brandId}::${seriesName}`;
  const ser = modelImagesManifest.bySeriesKey[seriesKey];
  if (ser && ser.imageUrl) {
    return {
      imageUrl: ser.imageUrl,
      imageAttribution: ser.imageAttribution,
      imageSourceUrl: ser.imageSourceUrl,
      imageMatch: 'series',
    };
  }

  const bdKey = `${brandId}::${deviceId}`;
  const bd = modelImagesManifest.byBrandDevice[bdKey];
  if (bd && bd.imageUrl) {
    return {
      imageUrl: bd.imageUrl,
      imageAttribution: bd.imageAttribution,
      imageSourceUrl: bd.imageSourceUrl,
      imageMatch: 'series',
    };
  }

  return null;
}

const dedupeKeys = new Set();
const usedModelIds = new Set();
const catalogModels = [];

function registerModel(raw) {
  const brand = brandById.get(raw.brandId);
  if (!brand) {
    throw new Error(`CatalogModel "${raw.modelCode}" references unknown brandId: ${raw.brandId}`);
  }
  const device = deviceById.get(raw.deviceId);
  if (!device) {
    throw new Error(`CatalogModel "${raw.modelCode}" references unknown deviceId: ${raw.deviceId}`);
  }

  const dedupeKey = `${raw.brandId}::${String(raw.modelCode).trim().toLowerCase()}`;
  if (dedupeKeys.has(dedupeKey)) return false;
  dedupeKeys.add(dedupeKey);

  let id = `m-${slugifyId(raw.brandId)}-${slugifyId(raw.modelCode)}`;
  if (usedModelIds.has(id)) {
    let n = 2;
    while (usedModelIds.has(`${id}-${n}`)) n += 1;
    id = `${id}-${n}`;
  }
  usedModelIds.add(id);

  const officialUrl =
    raw.officialUrl ||
    buildOfficialProductUrl(brand.id, raw.seriesName, raw.modelCode, brand.website);
  const pdfQuery = encodeURIComponent(
    `${brand.name} ${raw.modelCode} ${raw.seriesName} datasheet filetype:pdf`,
  );

  const resolvedImg = resolveModelImage(
    id,
    brand.id,
    String(raw.seriesName).trim(),
    device.id,
    String(raw.modelCode).trim(),
  );

  catalogModels.push({
    id,
    modelCode: String(raw.modelCode).trim(),
    seriesName: String(raw.seriesName).trim(),
    variantLabel: String(raw.variantLabel || raw.seriesName).trim(),
    deviceId: device.id,
    brandId: brand.id,
    brandName: brand.name,
    country: brand.country,
    region: brand.region,
    category: device.category,
    voltage: raw.voltage || device.voltages?.[0] || '—',
    protocolOrSignal: raw.protocolOrSignal || device.signals?.[0] || '—',
    ipRating: raw.ipRating || device.ipRating || 'IP20',
    certifications: Array.isArray(raw.certifications) && raw.certifications.length > 0
      ? raw.certifications
      : device.standards?.slice(0, 3) || ['CE'],
    keySpecs: String(raw.keySpecs || '').trim(),
    tier: raw.tier || 'Standard',
    officialUrl,
    pdfSearchUrl: `https://www.google.com/search?q=${pdfQuery}`,
    ...(resolvedImg
      ? {
          imageUrl: resolvedImg.imageUrl,
          imageMatch: resolvedImg.imageMatch,
          ...(resolvedImg.imageAttribution ? { imageAttribution: resolvedImg.imageAttribution } : {}),
          ...(resolvedImg.imageSourceUrl ? { imageSourceUrl: resolvedImg.imageSourceUrl } : {}),
        }
      : raw.imageUrl && raw.imageMatch === 'user'
        ? {
            imageUrl: raw.imageUrl,
            imageMatch: 'user',
            ...(raw.imageAttribution ? { imageAttribution: raw.imageAttribution } : {}),
            ...(raw.imageSourceUrl ? { imageSourceUrl: raw.imageSourceUrl } : {}),
          }
        : {}),
    ...(existingBookmarkedIds.has(id) || raw.bookmarked ? { bookmarked: true } : {}),
    ...(raw.userAdded ? { userAdded: true } : {}),
  });
  return true;
}

// 1. User-added models first
for (const um of existingUserAdded) {
  if (brandById.has(um.brandId) && deviceById.has(um.deviceId)) {
    registerModel({ ...um, userAdded: true });
  }
}

// 2. Curated real-world model families
for (const sm of SEED_CATALOG_MODELS) {
  registerModel(sm);
}

// 3. Auto-include all existing 322 flagship series from gallery-data.json (deduped)
let seriesIncluded = 0;
for (const dev of mergedDevices) {
  for (const s of dev.series || []) {
    const added = registerModel({
      deviceId: dev.id,
      brandId: s.brandId,
      seriesName: s.seriesName,
      modelCode: s.sampleOrderCode || s.seriesName,
      variantLabel: s.seriesName,
      voltage: dev.voltages?.[0] || '—',
      protocolOrSignal: dev.signals?.[0] || '—',
      ipRating: dev.ipRating || 'IP20',
      certifications: s.certifications || ['CE'],
      keySpecs: s.keySpecs || dev.summary,
      officialUrl: s.officialUrl,
    });
    if (added) seriesIncluded += 1;
  }
}

// Validate every species has >= 2 models
const countBySpecies = new Map();
for (const m of catalogModels) {
  countBySpecies.set(m.deviceId, (countBySpecies.get(m.deviceId) || 0) + 1);
}
const lowSpecies = [];
let minCount = Infinity;
let maxCount = 0;
for (const d of mergedDevices) {
  const c = countBySpecies.get(d.id) || 0;
  if (c < minCount) minCount = c;
  if (c > maxCount) maxCount = c;
  if (c < 2) lowSpecies.push(`${d.id} (${c})`);
}

const catalogPayload = {
  version: 3,
  updatedAt: new Date().toISOString(),
  models: catalogModels,
};

fs.writeFileSync(CATALOG_FILE, JSON.stringify(catalogPayload, null, 2), 'utf8');

console.log('=== AutoDex Global v3.0 Built ===');
console.log(`Brands:        ${GLOBAL_BRANDS.length}`);
console.log(`Devices:       ${mergedDevices.length} (#001..#${String(mergedDevices.length).padStart(3, '0')})`);
console.log(`Series:        ${totalSeries} (extra added to catalog: ${seriesIncluded})`);
console.log(`CatalogModels: ${catalogModels.length} (min/species=${minCount}, max/species=${maxCount})`);
console.log(`Models w/ Img: ${catalogModels.filter((m) => Boolean(m.imageUrl)).length} / ${catalogModels.length}`);
console.log(`Glossary:      ${GLOSSARY_ENTRIES.length}`);
console.log(`Panels:        ${existingPanels.length}`);
console.log(`With Photo:    ${mergedDevices.filter((d) => Boolean(d.productImage)).length}`);
console.log(`With Datasheet:${mergedDevices.filter((d) => Boolean(d.datasheetUrl)).length}`);
console.log(`With RefLinks: ${mergedDevices.filter((d) => (d.referenceLinks || []).length >= 2).length}`);
console.log(`With Related:  ${mergedDevices.filter((d) => (d.relatedDeviceIds || []).length >= 3).length}`);
if (lowSpecies.length > 0) {
  console.warn(`WARNING low species (<2 models): ${lowSpecies.join(', ')}`);
}
