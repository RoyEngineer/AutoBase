import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');
const DATA_FILE = path.join(ROOT, 'public', 'data', 'gallery-data.json');
const WIKI_DIR = path.join(ROOT, 'public', 'uploads', 'wiki');
const MODELS_DIR = path.join(ROOT, 'public', 'uploads', 'models');
const MANIFEST_FILE = path.join(ROOT, 'scripts', 'seed-data', 'model-images.json');

const UA =
  'AutoDexCatalogBot/3.1 (Educational Industrial Automation Reference; https://localhost)';
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const BAD_PATTERN =
  /logo|icon|symbol|flag|map|portrait|headquarters|factory|building|diagram|schematic|chart|drawing|vector|graph|plot|plan|journal|magazine|botany|newspaper|times|gazetteer|book|page|scan|window|house|townhouse|my_room|theatre|plakat|18\d\d|19[0-6]\d|covid|person|man_|woman|school|arcade|burglary|missile|painting|stamp|coin|grave|church|bridge|street|sign_|poster|brochure|catalog_cover|slide|presentation/i;

function slugify(s) {
  return String(s)
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 56);
}

function stripHtml(raw) {
  return String(raw || '')
    .replace(/<[^>]+>/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 110);
}

function extFromMime(mime) {
  const m = String(mime || '').toLowerCase();
  if (m.includes('png')) return '.png';
  if (m.includes('webp')) return '.webp';
  return '.jpg';
}

async function fetchJson(url) {
  for (let i = 0; i < 4; i++) {
    const res = await fetch(url, { headers: { 'User-Agent': UA } });
    if (res.status === 429 && i < 3) {
      const wait = 2500 * (i + 1);
      console.log(`   [429 backoff ${wait}ms]`);
      await sleep(wait);
      continue;
    }
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.json();
  }
}

async function searchCommons(query, usedUrls, mustMatchRe) {
  const params = new URLSearchParams({
    action: 'query',
    generator: 'search',
    gsrsearch: `${query} filetype:bitmap`,
    gsrnamespace: '6',
    gsrlimit: '10',
    prop: 'imageinfo',
    iiprop: 'url|size|mime|extmetadata',
    iiurlwidth: '640',
    format: 'json',
  });
  const json = await fetchJson(`https://commons.wikimedia.org/w/api.php?${params}`);
  const pages = Object.values(json?.query?.pages || {});
  pages.sort((a, b) => (a.index || 999) - (b.index || 999));

  for (const page of pages) {
    const title = page.title || '';
    const info = page.imageinfo?.[0];
    if (!info || !info.mime) continue;
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(info.mime)) continue;
    if ((info.width || 0) < 300 || (info.height || 0) < 200) continue;
    if (BAD_PATTERN.test(title)) continue;
    if (mustMatchRe && !mustMatchRe.test(title)) continue;
    const descUrl = info.descriptionurl || '';
    if (usedUrls && usedUrls.has(descUrl)) continue;
    return {
      title: title.replace(/^File:/, ''),
      url: info.thumburl || info.url,
      mime: info.mime,
      descriptionUrl: descUrl,
      author: stripHtml(info.extmetadata?.Artist?.value) || 'Wikimedia Commons',
      license: stripHtml(info.extmetadata?.LicenseShortName?.value) || 'Open License',
    };
  }
  return null;
}

async function downloadToFile(url, targetPath) {
  for (let i = 0; i < 3; i++) {
    const res = await fetch(url, { headers: { 'User-Agent': UA, Accept: 'image/*' } });
    if (res.status === 429 && i < 2) {
      await sleep(2500 * (i + 1));
      continue;
    }
    if (!res.ok) throw new Error(`download HTTP ${res.status}`);
    const arr = await res.arrayBuffer();
    if (arr.byteLength < 4000) throw new Error('Image too small (<4KB)');
    fs.writeFileSync(targetPath, Buffer.from(arr));
    return;
  }
}

// Strict Part A queries for the 22 missing species (only real hardware)
const MISSING_SPECIES_QUERIES = [
  ['electric-actuator', ['intitle:"linear actuator" electric'], /actuator/i],
  ['mag-flowmeter', ['intitle:"magnetic flow" OR intitle:"electromagnetic flow"'], /flow/i],
  ['vortex-ultrasonic-flow', ['intitle:"ultrasonic flow" OR intitle:"vortex flow"'], /flow/i],
  ['frl-unit', ['intitle:"air filter regulator" OR intitle:"pressure regulator" pneumatic'], /regulator|filter|frl/i],
  ['dcs-controller', ['intitle:"control room" DCS', 'intitle:"ABB" "800xA" OR "CENTUM"'], /control|dcs|centum|800xa/i],
  ['hmi-panel', ['intitle:"SIMATIC" panel OR intitle:"HMI" panel'], /simatic|hmi|panel|tp\d|ktp/i],
  ['pid-controller', ['intitle:"temperature controller" OR intitle:"PID controller"'], /temperature|pid|controller/i],
  ['smart-relay', ['intitle:"Siemens LOGO" OR intitle:"LOGO!"'], /logo|siemens/i],
  ['safety-relay', ['intitle:"PNOZ" OR intitle:"Pilz" relay'], /pnoz|pilz|safety/i],
  ['safety-plc', ['intitle:"PNOZmulti" OR intitle:"S7-1500" fail'], /pnoz|safety|1500|pilz/i],
  ['safety-light-curtain', ['intitle:"light curtain" safety'], /curtain|lichtgitter/i],
  ['safety-laser-scanner', ['intitle:"SICK" scanner OR intitle:"LiDAR" SICK'], /sick|lms|scan|lidar/i],
  ['two-hand-control', ['intitle:"two-hand" control'], /hand|press|control/i],
  ['is-barrier', ['intitle:"Pepperl" barrier OR intitle:"Zener barrier"'], /barrier|pepperl|ex/i],
  ['safety-mat-bumper', ['intitle:"safety mat"'], /safety|mat/i],
  ['rs485-gateway', ['intitle:"Moxa" OR intitle:"Modbus"'], /moxa|modbus|rs485|serial/i],
  ['io-link-master', ['intitle:"IO-Link"'], /io-link|iolink/i],
  ['ot-firewall-vpn', ['intitle:"SCALANCE" OR intitle:"industrial router"'], /scalance|router|switch|moxa/i],
  ['signal-isolator', ['intitle:"Phoenix Contact" OR intitle:"Weidmuller"'], /phoenix|weidm|isolat|relay/i],
  ['enclosure-ac', ['intitle:"Rittal"'], /rittal|cabinet|enclosure|cooling/i],
  ['loop-calibrator', ['intitle:"Fluke 789" OR intitle:"Fluke 754" OR intitle:"process calibrator"'], /fluke|calibrat/i],
  ['thermal-camera', ['intitle:"Flir" camera OR intitle:"thermal camera"'], /flir|thermal|ir_/i],
];

// Part B: Targeted brand + series real hardware photos -> public/uploads/models/
const SERIES_TARGETS = [
  // Siemens
  ['bySeriesKey', 'siemens::SIMATIC S7-1200', ['intitle:"S7-1200"'], /s7-?1200|1214|1212|1215|siemens/i],
  ['bySeriesKey', 'siemens::SIMATIC S7-1500', ['intitle:"S7-1500"'], /s7-?1500|1511|1515|siemens/i],
  ['bySeriesKey', 'siemens::LOGO! 8.4', ['intitle:"Siemens LOGO"'], /logo|siemens/i],
  ['bySeriesKey', 'siemens::SIMATIC ET 200SP', ['intitle:"ET 200" OR intitle:"ET200"'], /et\s?200|siemens/i],
  ['bySeriesKey', 'siemens::SINAMICS V20 / G120C / G120', ['intitle:"SINAMICS"'], /sinamics|siemens/i],
  ['bySeriesKey', 'siemens::SIRIUS 3RT2', ['intitle:"SIRIUS" contactor OR intitle:"3RT"'], /sirius|3rt|siemens/i],
  ['bySeriesKey', 'siemens::SENTRON 5SL6', ['intitle:"Siemens" circuit breaker OR intitle:"SENTRON"'], /siemens|sentron|5sl|5sy/i],
  ['bySeriesKey', 'siemens::SENTRON 3VA1 / 3VA2', ['intitle:"3VA" siemens OR intitle:"SENTRON" MCCB'], /3va|sentron|siemens/i],
  ['bySeriesKey', 'siemens::SIMATIC KTP / TP / MTP Unified', ['intitle:"SIMATIC" TP OR intitle:"SIMATIC" HMI OR intitle:"KTP700"'], /simatic|ktp|tp\d|hmi|siemens/i],
  ['bySeriesKey', 'siemens::SIMATIC PCS 7', ['intitle:"PCS 7" OR intitle:"S7-400"'], /pcs|s7-?400|siemens/i],
  ['bySeriesKey', 'siemens::SITOP PSU6200 / PSU8200', ['intitle:"SITOP"'], /sitop|siemens/i],
  ['bySeriesKey', 'siemens::SCALANCE XB000', ['intitle:"SCALANCE"'], /scalance|siemens/i],
  ['bySeriesKey', 'siemens::SCALANCE XC200', ['intitle:"SCALANCE" X'], /scalance|siemens/i],
  ['bySeriesKey', 'siemens::SIRIUS 3RV2', ['intitle:"3RV" siemens OR intitle:"SIRIUS" motor'], /3rv|sirius|siemens/i],

  // Schneider Electric
  ['bySeriesKey', 'schneider::Acti9 iC60N', ['intitle:"Acti9" OR intitle:"iC60" OR intitle:"Merlin Gerin" breaker'], /acti|ic60|schneider|merlin/i],
  ['bySeriesKey', 'schneider::TeSys Deca LC1D', ['intitle:"LC1D" OR intitle:"TeSys" contactor'], /lc1d|tesys|schneider/i],
  ['bySeriesKey', 'schneider::Altivar ATV320 / ATV630 / ATV930', ['intitle:"Altivar"'], /altivar|atv|schneider/i],
  ['bySeriesKey', 'schneider::Modicon M221 / M241 / M262', ['intitle:"Modicon"'], /modicon|schneider/i],
  ['bySeriesKey', 'schneider::ComPacT NSX', ['intitle:"Compact NSX" OR intitle:"ComPact"'], /nsx|compact|schneider/i],
  ['bySeriesKey', 'schneider::Harmony XB4 / XB5', ['intitle:"Harmony" button OR intitle:"XB4" schneider'], /xb4|xb5|harmony|schneider/i],

  // ABB
  ['bySeriesKey', 'abb::System pro M S200', ['intitle:"ABB" "S20" OR intitle:"ABB" circuit breaker'], /abb|s20/i],
  ['bySeriesKey', 'abb::Tmax XT', ['intitle:"Tmax" ABB'], /tmax|abb/i],
  ['bySeriesKey', 'abb::Emax 2', ['intitle:"Emax" ABB'], /emax|abb/i],
  ['bySeriesKey', 'abb::ACS380 / ACS580 / ACS880', ['intitle:"ACS" ABB drive OR intitle:"ABB" inverter'], /acs|abb/i],
  ['bySeriesKey', 'abb::IRB 1200 / 2600 / 6700', ['intitle:"ABB IRB"'], /irb|abb/i],
  ['bySeriesKey', 'abb::IRB 360 FlexPicker', ['intitle:"FlexPicker" OR intitle:"IRB 360"'], /flexpicker|360|abb/i],
  ['bySeriesKey', 'abb::GoFa CRB 15000', ['intitle:"YuMi" ABB OR intitle:"GoFa" ABB'], /yumi|gofa|crb|abb/i],

  // Robotics iconic lines
  ['bySeriesKey', 'kuka::KR AGILUS / CYBERTECH / QUANTEC', ['intitle:"KUKA" robot'], /kuka/i],
  ['bySeriesKey', 'kuka::LBR iiwa', ['intitle:"iiwa" KUKA'], /iiwa|kuka/i],
  ['bySeriesKey', 'fanuc::LR Mate / R-2000iC', ['intitle:"FANUC" robot'], /fanuc/i],
  ['bySeriesKey', 'fanuc::CRX Series', ['intitle:"FANUC" cobot OR intitle:"CRX" FANUC'], /fanuc|crx/i],
  ['bySeriesKey', 'universal-robots::e-Series / UR20 / UR30', ['intitle:"Universal Robots" OR intitle:"UR5" robot'], /universal|ur5|ur10|ur3/i],
  ['bySeriesKey', 'yaskawa::MOTOMAN GP / AR', ['intitle:"Motoman"'], /motoman|yaskawa/i],
  ['bySeriesKey', 'mitsubishi::MELFA RV-FRL', ['intitle:"MELFA" robot OR intitle:"Mitsubishi" robot'], /melfa|mitsubishi/i],

  // Beckhoff, WAGO, Phoenix, Rockwell, Mitsubishi, Omron
  ['bySeriesKey', 'beckhoff::EtherCAT Terminals EK/EL', ['intitle:"Beckhoff" OR intitle:"EtherCAT"'], /beckhoff|ethercat|ek11|el\d/i],
  ['bySeriesKey', 'beckhoff::CX5140 / CX5240 Embedded PC', ['intitle:"Beckhoff" CX'], /beckhoff|cx\d/i],
  ['bySeriesKey', 'wago::TOPJOB S 2002 / 221', ['intitle:"WAGO 221" OR intitle:"WAGO" clamp'], /wago/i],
  ['bySeriesKey', 'wago::750 I/O System', ['intitle:"WAGO 750" OR intitle:"WAGO" PLC'], /wago/i],
  ['bySeriesKey', 'wago::PFC200', ['intitle:"WAGO" PFC'], /wago|pfc/i],
  ['bySeriesKey', 'phoenix-contact::CLIPLINE PT / UT', ['intitle:"Phoenix Contact" terminal'], /phoenix/i],
  ['bySeriesKey', 'phoenix-contact::QUINT4 / TRIO3', ['intitle:"QUINT" Phoenix OR intitle:"Phoenix Contact" power'], /phoenix|quint/i],
  ['bySeriesKey', 'rockwell::CompactLogix 5380 / ControlLogix 5580', ['intitle:"ControlLogix" OR intitle:"CompactLogix" OR intitle:"Allen-Bradley" PLC'], /logix|allen-?bradley|rockwell/i],
  ['bySeriesKey', 'rockwell::PowerFlex 525 / 755', ['intitle:"PowerFlex"'], /powerflex|allen-?bradley|rockwell/i],
  ['bySeriesKey', 'mitsubishi::MELSEC iQ-F FX5U', ['intitle:"MELSEC" FX OR intitle:"Mitsubishi" FX'], /melsec|fx\d|mitsubishi/i],
  ['bySeriesKey', 'mitsubishi::MELSEC iQ-R', ['intitle:"MELSEC" Q OR intitle:"MELSEC" iQ'], /melsec|mitsubishi/i],
  ['bySeriesKey', 'omron::MY / G2R', ['intitle:"Omron" relay'], /omron/i],
  ['bySeriesKey', 'omron::E2E NEXT / E2B', ['intitle:"Omron" sensor'], /omron/i],
  ['bySeriesKey', 'omron::CP2E / NX1P2', ['intitle:"Omron" PLC OR intitle:"Sysmac"'], /omron|sysmac/i],

  // Pneumatics, Sensors, Safety, Process, Network, Panel
  ['bySeriesKey', 'festo::DSBC / ADN', ['intitle:"Festo" cylinder'], /festo/i],
  ['bySeriesKey', 'festo::VUVG / MFH', ['intitle:"Festo" valve'], /festo/i],
  ['bySeriesKey', 'smc::SY3000 / SY5000 / SY7000', ['intitle:"SMC" valve OR intitle:"SMC" pneumatic'], /smc/i],
  ['bySeriesKey', 'sick::microScan3', ['intitle:"SICK" LMS OR intitle:"SICK" scanner'], /sick/i],
  ['bySeriesKey', 'sick::DBS60', ['intitle:"SICK" encoder'], /sick/i],
  ['bySeriesKey', 'pilz::PNOZsigma / PNOZ X', ['intitle:"PNOZ" OR intitle:"Pilz"'], /pnoz|pilz/i],
  ['bySeriesKey', 'endress-hauser::Promag P300 / W400', ['intitle:"Endress"'], /endress/i],
  ['bySeriesKey', 'emerson::Rosemount 3051 / 2051', ['intitle:"Rosemount"'], /rosemount/i],
  ['bySeriesKey', 'wika::213.53 / 232.50', ['intitle:"WIKA"'], /wika/i],
  ['bySeriesKey', 'danfoss::VLT FC51 / FC102 / FC302', ['intitle:"Danfoss" VLT'], /danfoss|vlt/i],
  ['bySeriesKey', 'moxa::EDS-200A / EDS-G205A', ['intitle:"Moxa"'], /moxa/i],
  ['bySeriesKey', 'harting::Han Heavy Duty Connectors', ['intitle:"HARTING" Han OR intitle:"HARTING"'], /harting|han/i],
  ['bySeriesKey', 'finder::Series 38 / 40 / 55', ['intitle:"Finder" relay'], /finder/i],
  ['bySeriesKey', 'rittal::TopTherm SK', ['intitle:"Rittal"'], /rittal/i],
  ['bySeriesKey', 'meanwell::NDR / SDR / HDR DIN-Rail', ['intitle:"Mean Well" OR intitle:"MeanWell"'], /mean\s?well/i],
  ['bySeriesKey', 'sew::DRN.. / R.. / K.. / F..', ['intitle:"SEW-EURODRIVE" OR intitle:"SEW" motor'], /sew/i],
  ['bySeriesKey', 'keyence::IV3 / CV-X', ['intitle:"Keyence"'], /keyence/i],
  ['bySeriesKey', 'cognex::In-Sight 2800 / 3800', ['intitle:"Cognex"'], /cognex/i],
  ['bySeriesKey', 'turck::uprox+ Bi / Ni', ['intitle:"Turck"'], /turck/i],
  ['bySeriesKey', 'pepperl-fuchs::K-System KFD2', ['intitle:"Pepperl"'], /pepperl/i],
  ['bySeriesKey', 'drager::Polytron 8000 / X-am', ['intitle:"Dräger" OR intitle:"Draeger" gas'], /dräger|draeger|polytron|x-?am/i],
  ['bySeriesKey', 'hioki::CM4375 / CM3289', ['intitle:"Hioki"'], /hioki/i],
  ['bySeriesKey', 'eaton::xEffect FAZ', ['intitle:"Eaton" breaker OR intitle:"Moeller" breaker'], /eaton|moeller|faz/i],
  ['bySeriesKey', 'bosch-rexroth::4WE6 / 4WE10 / 4WREE', ['intitle:"Rexroth" valve OR intitle:"Bosch Rexroth"'], /rexroth/i],

  // Test & Measurement exact/series models
  ['bySeriesKey', 'fluke::87V / 179 / 117 / 289', ['intitle:"Fluke 87" OR intitle:"Fluke 179" OR intitle:"Fluke 117"'], /fluke/i],
  ['bySeriesKey', 'fluke::376 FC / 378 FC / 325', ['intitle:"Fluke" clamp'], /fluke/i],
  ['bySeriesKey', 'fluke::1507 / 1587 FC', ['intitle:"Fluke 1587" OR intitle:"Fluke 1507"'], /fluke/i],
  ['bySeriesKey', 'fluke::789 / 773 / 754', ['intitle:"Fluke 789" OR intitle:"Fluke 754" OR intitle:"Fluke 773"'], /fluke/i],
  ['bySeriesKey', 'flir::E-Series / T540 / C5', ['intitle:"Flir E8" OR intitle:"Flir E" OR intitle:"FLIR" camera'], /flir/i],
  ['byModelCode', 'FLUKE-87V', ['intitle:"Fluke 87"'], /fluke\s?87/i],
  ['byModelCode', 'FLUKE-117', ['intitle:"Fluke 117"'], /fluke\s?117/i],
  ['byModelCode', 'FLUKE-179', ['intitle:"Fluke 179"'], /fluke\s?179/i],
  ['byModelCode', 'FLUKE-289', ['intitle:"Fluke 289"'], /fluke\s?289/i],
  ['byModelCode', 'FLIR E8 Pro', ['intitle:"Flir E8"'], /flir.*e8/i],
  ['byModelCode', 'UR5e', ['intitle:"UR5"'], /ur5/i],
  ['byModelCode', 'UR10e', ['intitle:"UR10"'], /ur10/i],
  ['byModelCode', 'UR3e', ['intitle:"UR3"'], /ur3/i],
];

async function main() {
  fs.mkdirSync(WIKI_DIR, { recursive: true });
  fs.mkdirSync(MODELS_DIR, { recursive: true });

  const data = JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'));
  const devices = data.devices || [];
  const devById = new Map(devices.map((d) => [d.id, d]));
  const usedSpeciesUrls = new Set(devices.map((d) => d.imageSourceUrl).filter(Boolean));

  const manifest = fs.existsSync(MANIFEST_FILE)
    ? JSON.parse(fs.readFileSync(MANIFEST_FILE, 'utf8'))
    : { byModelCode: {}, bySeriesKey: {}, byBrandDevice: {} };
  manifest.byModelCode = manifest.byModelCode || {};
  manifest.bySeriesKey = manifest.bySeriesKey || {};
  manifest.byBrandDevice = manifest.byBrandDevice || {};

  // === PART A: Missing species ===
  console.log('=== PART A: Collecting Missing Species Photos ===');
  let speciesAdded = 0;
  for (const [deviceId, queries, re] of MISSING_SPECIES_QUERIES) {
    const dev = devById.get(deviceId);
    if (!dev || dev.productImage) continue;

    let hit = null;
    for (const q of queries) {
      await sleep(450);
      try {
        hit = await searchCommons(q, usedSpeciesUrls, re);
        if (hit) break;
      } catch (err) {
        console.log(`  [ERR species ${deviceId}] ${err.message}`);
      }
    }

    if (hit) {
      const ext = extFromMime(hit.mime);
      const filename = `${deviceId}${ext}`;
      const target = path.join(WIKI_DIR, filename);
      try {
        await sleep(300);
        await downloadToFile(hit.url, target);
        dev.productImage = `./uploads/wiki/${filename}`;
        dev.imageAttribution = `${hit.author} · ${hit.license}`;
        dev.imageSourceUrl = hit.descriptionUrl;
        usedSpeciesUrls.add(hit.descriptionUrl);
        speciesAdded += 1;
        console.log(`  [SPECIES OK] ${deviceId} -> ${filename}  ||  "${hit.title}"`);
      } catch (err) {
        console.log(`  [SPECIES DL FAIL] ${deviceId}: ${err.message}`);
      }
    } else {
      console.log(`  [SPECIES MISS] ${deviceId}`);
    }
  }

  if (speciesAdded > 0) {
    fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2), 'utf8');
  }

  // === PART B: Brand / Series Model Photos ===
  console.log('\n=== PART B: Collecting Brand / Series Model Photos ===');
  const usedModelUrls = new Set();
  let modelAdded = 0;

  for (const [bucket, key, queries, re] of SERIES_TARGETS) {
    if (manifest[bucket][key]) continue;
    let hit = null;
    for (const q of queries) {
      await sleep(450);
      try {
        hit = await searchCommons(q, usedModelUrls, re);
        if (hit) break;
      } catch (err) {
        console.log(`  [ERR ${key}] ${err.message}`);
      }
    }
    if (hit) {
      const ext = extFromMime(hit.mime);
      const fname = `${slugify(key)}${ext}`;
      const target = path.join(MODELS_DIR, fname);
      try {
        await sleep(300);
        await downloadToFile(hit.url, target);
        manifest[bucket][key] = {
          imageUrl: `./uploads/models/${fname}`,
          imageAttribution: `${hit.author} · ${hit.license}`,
          imageSourceUrl: hit.descriptionUrl,
          wikiTitle: hit.title,
        };
        usedModelUrls.add(hit.descriptionUrl);
        modelAdded += 1;
        console.log(`  [MODEL OK] ${bucket}:${key} -> ${fname}  ||  "${hit.title}"`);
      } catch (err) {
        console.log(`  [MODEL DL FAIL] ${key}: ${err.message}`);
      }
    } else {
      console.log(`  [MODEL MISS] ${bucket}:${key}`);
    }
  }

  fs.mkdirSync(path.dirname(MANIFEST_FILE), { recursive: true });
  fs.writeFileSync(MANIFEST_FILE, JSON.stringify(manifest, null, 2), 'utf8');

  console.log(`\n=== DONE ===`);
  console.log(`Species added: ${speciesAdded} (total w/ photo: ${devices.filter((d) => d.productImage).length}/115)`);
  console.log(`Model/Series added: ${modelAdded}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
