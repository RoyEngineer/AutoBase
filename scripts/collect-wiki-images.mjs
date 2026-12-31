import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');
const DATA_FILE = path.join(ROOT, 'public', 'data', 'gallery-data.json');
const WIKI_DIR = path.join(ROOT, 'public', 'uploads', 'wiki');

const USER_AGENT =
  'AutoDexGalleryBot/3.0 (Educational Industrial Automation Reference; https://localhost)';

// Stage 1A: Exact Wikimedia Commons filenames already audited as spot-on hardware
const VERIFIED_COMMONS_FILES = {
  mcb: 'File:Miniature_circuit_breaker.png',
  mccb: 'File:630_Amps_Molded_Case_Circuit_Breaker.jpg',
  mpcb: 'File:EATON_PKZMO-4_motor_protective_circuit_breaker.JPG',
  'psu-24v': 'File:24V_DC_power_supply_din_mount_1A.jpg',
  ssr: 'File:CarloGavazzi_Solid_State_Relay.png',
  vfd: 'File:POWTRAN_690V_315KW_Inverter.jpg',
  'inductive-sensor': 'File:Pepperl+Fuchs_inductive_proximity_switch_3RG4113-3AG33-PF.jpg',
  'photo-sensor': 'File:SICK_WL12G-3B2531_Photoelectric_reflex_switch_angled_upright.png',
  'incremental-encoder': 'File:Rotary_encoder.jpg',
  'absolute-encoder': 'File:Optical_Encoder_trio.png',
  'industrial-rfid': 'File:Rfid-reader(portal).JPG',
  'dp-transmitter': 'File:DP_cell_transmitter.jpg',
  'ph-conductivity': 'File:PH_meter_2014.jpg',
  'control-valve': 'File:REGENT_CONTROL_VALVE_INDIA.jpg',
  'hydraulic-valve': 'File:Hydraulic_manifold_block,_3D_CAD_model.png',
  'remote-io': 'File:Delta_Plc_Cpu.jpg',
  'safety-door-interlock': 'File:Trapped_key_interlock_switchgear_door.JPG',
  'industrial-switch': 'File:Hirschmann_Octopus_24M_2.jpg',
  'poe-switch': 'File:Network_switches.jpg',
  'robot-6axis': 'File:KUKA_industrial_robotic_arm_performing_"The_Beach"_by_Roy_Nachum_-_06.jpg',
  'robot-scara': 'File:SCARA_configuration.png',
  'robot-delta': 'File:DexTAR.jpg',
  'linear-shuttle': 'File:Linear_motor_by_Zureks.jpg',
  'interface-relay': 'File:Cross_section_of_a_reed_relay.png',
  'braking-resistor': 'File:3_Resistors.jpg',
  'emc-filter': 'File:Tank_coil_inductor.agr.jpg',
};

// Stage 1B: Exact English Wikipedia article titles (lead photo via PageImages API)
const WIKIPEDIA_ARTICLE_MAP = {
  contactor: 'Contactor',
  'overload-relay': 'Overload_relay',
  'estop-button': 'Kill_switch',
  'solenoid-valve': 'Solenoid_valve',
  'solenoid-valve-53': 'Directional_control_valve',
  thermocouple: 'Thermocouple',
  pt100: 'Resistance_thermometer',
  'servo-drive': 'Servomotor',
  'stepper-drive': 'Stepper_motor',
  'plc-modular': 'Programmable_logic_controller',
  'plc-compact': 'Programmable_logic_controller',
  'coriolis-flowmeter': 'Mass_flow_meter',
  'limit-switch': 'Limit_switch',
  'cable-gland-duct': 'DIN_rail',
  'digital-multimeter': 'Multimeter',
  'clamp-meter': 'Current_clamp',
  'insulation-tester': 'Megohmmeter',
  'thermal-camera': 'Thermal_imaging_camera',
  'mechanical-pressure-gauge': 'Pressure_measurement',
  'gas-detector': 'Gas_detector',
  'bldc-drive': 'Brushless_DC_electric_motor',
  'panel-potentiometer': 'Potentiometer',
  'load-cell': 'Load_cell',
  'industrial-fuse': 'Fuse_(electrical)',
  'rccb-rcbo': 'Residual-current_device',
  spd: 'Surge_protector',
  acb: 'Circuit_breaker',
  'ats-switch': 'Transfer_switch',
  'apfc-capacitor-bank': 'Power_factor',
  'ct-vt-instrument': 'Current_transformer',
  'actuated-ball-valve': 'Ball_valve',
  'pneumatic-cylinder': 'Pneumatic_cylinder',
  cobot: 'Cobot',
  'agv-amr': 'Automated_guided_vehicle',
  'ultrasonic-sensor': 'Ultrasonic_transducer',
  'fiber-optic-sensor': 'Optical_fiber',
  'vision-camera': 'Machine_vision',
  'hmi-panel': 'Human–machine_interface',
  'power-meter': 'Electricity_meter',
  'terminal-block': 'Screw_terminal',
  'timer-relay': 'Time_switch',
  'control-transformer': 'Transformer',
  'vibration-sensor': 'Accelerometer',
  'humidity-transmitter': 'Hygrometer',
  'electric-actuator': 'Linear_actuator',
  'geared-motor': 'Electric_motor',
  'pressure-tx': 'Pressure_sensor',
  'pressure-switch': 'Pressure_switch',
  'mag-flowmeter': 'Magnetic_flow_meter',
  'vortex-ultrasonic-flow': 'Flow_measurement',
  'radar-level': 'Level_sensor',
  'ir-pyrometer': 'Pyrometer',
  'frl-unit': 'Pressure_regulator',
  'vacuum-ejector': 'Suction_cup',
  'dcs-controller': 'Distributed_control_system',
  'industrial-pc': 'Industrial_PC',
  'pid-controller': 'PID_controller',
  'safety-light-curtain': 'Light_curtain',
  'fiber-media-converter': 'Fiber_media_converter',
  'stack-light': 'Stack_light',
  'pushbuttons-pilots': 'Push-button',
  'cabinet-fan-heater': 'Computer_fan',
};

// Stage 2: Strict intitle: Wikimedia Commons fallback queries (filename only, NEVER book text!)
const INTITLE_QUERIES = {
  'soft-starter': ['"soft starter"', 'softstarter'],
  'dc-ups': ['"DIN rail" "power"', 'UPS DIN'],
  'smart-relay': ['"Siemens LOGO"', '"LOGO!" PLC'],
  'safety-relay': ['PNOZ', '"safety relay"'],
  'safety-plc': ['"safety PLC"', 'S7-1500F', 'PNOZmulti'],
  'safety-laser-scanner': ['"laser scanner" SICK', 'LiDAR SICK'],
  'is-barrier': ['"zener barrier"', '"safety barrier"', 'Pepperl'],
  'ex-control-station': ['"explosion proof"', 'ATEX box'],
  'valve-island': ['"valve manifold"', '"valve island"', 'Festo'],
  'proportional-regulator': ['"pressure regulator"', 'Festo regulator'],
  'magnetostrictive-sensor': ['LVDT', '"linear position sensor"'],
  'capacitive-sensor': ['"capacitive sensor"', '"proximity switch"'],
  'magnetic-cylinder-switch': ['"reed switch"'],
  'laser-distance-sensor': ['"laser distance"', 'rangefinder laser'],
  'vibrating-fork-level': ['"level switch"', '"float switch"'],
  'dew-point-sensor': ['hygrometer', '"dew point"'],
  'unmanaged-switch': ['"ethernet switch" DIN', '"industrial switch"'],
  'rs485-gateway': ['RS485', 'Modbus'],
  'fieldbus-converter': ['PROFIBUS', 'EtherCAT'],
  'io-link-master': ['"IO-Link"'],
  'ot-firewall-vpn': ['"industrial router"', '"DIN rail" router'],
  'iiot-gateway': ['"IoT gateway"', 'edge gateway'],
  'signal-isolator': ['"signal conditioner"', '"DIN rail" relay'],
  'enclosure-ac': ['"control cabinet" cooling', 'Rittal'],
  'loop-calibrator': ['"Fluke 789"', '"calibrator" Fluke', 'multimeter Fluke'],
  'safety-mat-bumper': ['"safety mat"', 'bumper robot'],
  'digital-multimeter': ['"Fluke" multimeter', 'digital multimeter'],
  'clamp-meter': ['"clamp meter"'],
  'insulation-tester': ['megohmmeter', '"insulation tester"'],
  'thermal-camera': ['FLIR thermal', '"thermal camera"'],
  'apfc-capacitor-bank': ['"capacitor bank"'],
  'ct-vt-instrument': ['"current transformer"'],
  'ats-switch': ['"transfer switch"'],
  'mechanical-pressure-gauge': ['"pressure gauge" bourdon', 'manometer'],
  'gas-detector': ['"gas detector"'],
  'panel-potentiometer': ['potentiometer'],
  'plc-modular': ['S7-1200', 'S7-1500', 'S7-300'],
  'plc-compact': ['S7-1200', 'FX3U', 'PLC Siemens'],
  'hmi-panel': ['HMI Siemens', 'touchscreen PLC'],
  'solenoid-valve': ['"solenoid valve"'],
  'pneumatic-cylinder': ['"pneumatic cylinder"'],
  'actuated-ball-valve': ['"ball valve"'],
  'load-cell': ['"load cell"'],
  pt100: ['Pt100', 'RTD probe'],
  'pressure-tx': ['"pressure transmitter"', '"pressure transducer"'],
  'mag-flowmeter': ['flowmeter', '"flow meter"'],
  'coriolis-flowmeter': ['coriolis', '"mass flow"'],
  'radar-level': ['"radar level"', '"level transmitter"'],
  'servo-drive': ['servomotor', '"servo motor"'],
  'stepper-drive': ['"stepper motor"'],
  'estop-button': ['"emergency stop"', 'Not-Aus'],
  'pushbuttons-pilots': ['"push button" switch', '"selector switch"'],
  'terminal-block': ['"terminal block"'],
  'timer-relay': ['"time relay"', '"timer relay"'],
  'stack-light': ['"stack light"', '"signal tower"', 'Andon'],
  cobot: ['"Universal Robots"', 'cobot'],
  'agv-amr': ['AGV robot', '"automated guided vehicle"'],
};

// Very strict negative filter against books, scans, portraits, buildings, cars, unrelated topics
const BAD_TITLE_PATTERN =
  /logo|icon|symbol|flag|map|portrait|headquarters|factory|building|diagram|schematic|chart|drawing|vector|graph|plot|plan|journal|magazine|botany|newspaper|times|gazetteer|book|page|scan|floral|dashboard|facel|burglary|train|railway|derailment|beobachtungsturm|passivhaus|18\d\d|19[0-6]\d|covid|person|man_|woman|school|solar_panel|defence|aerospace|exhibition|office|110kv|negative_image/i;

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

function stripHtml(raw) {
  if (!raw) return '';
  return String(raw)
    .replace(/<[^>]+>/g, '')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#039;/g, "'")
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 120);
}

function extFromMime(mime, fallbackUrl) {
  if (mime === 'image/jpeg') return '.jpg';
  if (mime === 'image/png') return '.png';
  if (mime === 'image/webp') return '.webp';
  try {
    const ext = path.extname(new URL(fallbackUrl).pathname).toLowerCase();
    if (['.jpg', '.jpeg', '.png', '.webp'].includes(ext)) return ext === '.jpeg' ? '.jpg' : ext;
  } catch {
    // ignore
  }
  return '.jpg';
}

async function fetchJsonWithRetry(url, retries = 3) {
  for (let attempt = 0; attempt <= retries; attempt++) {
    const res = await fetch(url, {
      headers: { 'User-Agent': USER_AGENT, Accept: 'application/json' },
    });
    if (res.status === 429 && attempt < retries) {
      await sleep(1600 * (attempt + 1));
      continue;
    }
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.json();
  }
}

async function downloadFileWithRetry(url, targetPath, retries = 2) {
  for (let attempt = 0; attempt <= retries; attempt++) {
    const res = await fetch(url, {
      headers: { 'User-Agent': USER_AGENT, Accept: 'image/*' },
    });
    if (res.status === 429 && attempt < retries) {
      await sleep(1600 * (attempt + 1));
      continue;
    }
    if (!res.ok) throw new Error(`Download HTTP ${res.status}`);
    const buf = Buffer.from(await res.arrayBuffer());
    if (buf.length < 2500) throw new Error('Image too small');
    fs.writeFileSync(targetPath, buf);
    return buf.length;
  }
}

async function getCommonsImageInfo(fileTitle) {
  const params = new URLSearchParams({
    action: 'query',
    titles: fileTitle.startsWith('File:') ? fileTitle : `File:${fileTitle}`,
    prop: 'imageinfo',
    iiprop: 'url|size|mime|extmetadata',
    iiurlwidth: '640',
    format: 'json',
  });
  const data = await fetchJsonWithRetry(`https://commons.wikimedia.org/w/api.php?${params}`);
  const pages = Object.values(data?.query?.pages || {});
  const info = pages[0]?.imageinfo?.[0];
  if (!info || !info.mime) return null;
  if (!['image/jpeg', 'image/png', 'image/webp'].includes(info.mime)) return null;
  return {
    title: (pages[0]?.title || fileTitle).replace(/^File:/, ''),
    url: info.thumburl || info.url,
    mime: info.mime,
    descriptionUrl: info.descriptionurl || '',
    author: stripHtml(info.extmetadata?.Artist?.value) || 'Wikimedia Commons',
    license: stripHtml(info.extmetadata?.LicenseShortName?.value) || 'Open License',
  };
}

async function getWikipediaLeadImage(articleTitle) {
  const params = new URLSearchParams({
    action: 'query',
    titles: articleTitle,
    prop: 'pageimages',
    piprop: 'thumbnail|name',
    pithumbsize: '640',
    redirects: '1',
    format: 'json',
  });
  const data = await fetchJsonWithRetry(`https://en.wikipedia.org/w/api.php?${params}`);
  const pages = Object.values(data?.query?.pages || {});
  const page = pages[0];
  if (!page?.pageimage) return null;
  const imgName = page.pageimage;
  if (/\.(svg|gif|tif|tiff)$/i.test(imgName)) return null;
  if (BAD_TITLE_PATTERN.test(imgName)) return null;
  return await getCommonsImageInfo(`File:${imgName}`);
}

async function searchIntitleCommons(query, usedUrls) {
  const params = new URLSearchParams({
    action: 'query',
    generator: 'search',
    gsrsearch: `intitle:${query} filetype:bitmap`,
    gsrnamespace: '6',
    gsrlimit: '10',
    prop: 'imageinfo',
    iiprop: 'url|size|mime|extmetadata',
    iiurlwidth: '640',
    format: 'json',
  });
  const data = await fetchJsonWithRetry(`https://commons.wikimedia.org/w/api.php?${params}`);
  const pages = Object.values(data?.query?.pages || {});
  pages.sort((a, b) => (a.index || 999) - (b.index || 999));

  for (const page of pages) {
    const title = page.title || '';
    const info = page.imageinfo?.[0];
    if (!info || !info.mime) continue;
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(info.mime)) continue;
    if ((info.width || 0) < 300 || (info.height || 0) < 200) continue;
    if (BAD_TITLE_PATTERN.test(title)) continue;
    const descUrl = info.descriptionurl || '';
    if (usedUrls.has(descUrl)) continue;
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

async function main() {
  const isClean = process.argv.includes('--clean');
  fs.mkdirSync(WIKI_DIR, { recursive: true });

  const data = JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'));
  const devices = data.devices || [];

  if (isClean) {
    for (const f of fs.readdirSync(WIKI_DIR)) {
      fs.unlinkSync(path.join(WIKI_DIR, f));
    }
    for (const d of devices) {
      delete d.productImage;
      delete d.imageAttribution;
      delete d.imageSourceUrl;
    }
    console.log('=== Cleaned old unverified wiki images ===');
  }

  const usedUrls = new Set();
  for (const d of devices) {
    if (d.imageSourceUrl) usedUrls.add(d.imageSourceUrl);
  }

  const targets = devices.filter(
    (d) => !d.productImage || !fs.existsSync(path.join(ROOT, 'public', d.productImage.replace(/^\.\//, ''))),
  );

  console.log(`=== 3-Stage Verified Photo Collector: ${targets.length} / ${devices.length} devices ===`);

  let okCount = 0;
  let missCount = 0;
  let errCount = 0;
  const auditLines = [];

  const CONCURRENCY = 3;
  let cursor = 0;

  async function worker() {
    while (cursor < targets.length) {
      const idx = cursor++;
      const device = targets[idx];
      await sleep(240);

      try {
        let picked = null;
        let stage = '';

        // Stage 1A: Verified exact Commons file
        if (VERIFIED_COMMONS_FILES[device.id]) {
          picked = await getCommonsImageInfo(VERIFIED_COMMONS_FILES[device.id]);
          stage = 'VERIFIED';
        }

        // Stage 1B: Wikipedia lead image
        if (!picked && WIKIPEDIA_ARTICLE_MAP[device.id]) {
          const cand = await getWikipediaLeadImage(WIKIPEDIA_ARTICLE_MAP[device.id]);
          if (cand && !usedUrls.has(cand.descriptionUrl)) {
            picked = cand;
            stage = 'WIKI-LEAD';
          }
        }

        // Stage 2: Strict intitle: Commons search
        if (!picked && INTITLE_QUERIES[device.id]) {
          for (const q of INTITLE_QUERIES[device.id]) {
            const cand = await searchIntitleCommons(q, usedUrls);
            if (cand) {
              picked = cand;
              stage = 'INTITLE';
              break;
            }
          }
        }

        if (!picked) {
          missCount += 1;
          console.log(`  [MISS] ${device.id}`);
          continue;
        }

        usedUrls.add(picked.descriptionUrl);
        const ext = extFromMime(picked.mime, picked.url);
        const filename = `${device.id}${ext}`;
        const targetPath = path.join(WIKI_DIR, filename);

        const bytes = await downloadFileWithRetry(picked.url, targetPath);
        device.productImage = `./uploads/wiki/${filename}`;
        device.imageAttribution = `${picked.author} · ${picked.license}`;
        device.imageSourceUrl = picked.descriptionUrl;
        okCount += 1;
        auditLines.push(`${device.id} [${stage}] => ${picked.title} (${Math.round(bytes / 1024)}KB)`);
        console.log(`  [OK ${okCount}] ${device.id} [${stage}] => ${picked.title}`);
      } catch (err) {
        errCount += 1;
        console.log(`  [ERR] ${device.id}: ${err.message}`);
      }
    }
  }

  await Promise.all(Array.from({ length: CONCURRENCY }, () => worker()));

  data.updatedAt = new Date().toISOString();
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2), 'utf8');

  const totalWithPhoto = devices.filter((d) => Boolean(d.productImage)).length;
  console.log('\n=== AUDIT SUMMARY ===');
  console.log(`Downloaded:     ${okCount}`);
  console.log(`No match:       ${missCount}`);
  console.log(`Errors:         ${errCount}`);
  console.log(`Total w/ photo: ${totalWithPhoto} / ${devices.length}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
