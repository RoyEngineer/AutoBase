import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');
const DATA_FILE = path.join(ROOT, 'public', 'data', 'gallery-data.json');
const WIKI_DIR = path.join(ROOT, 'public', 'uploads', 'wiki');

const UA =
  'AutoDexPokedexBot/3.1 (Educational Industrial Automation Reference; https://localhost)';
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// Exact verified Wikimedia Commons filenames probed beforehand
const EXACT_FILES = {
  pt100: 'File:3_wire_PT100_Sensor.jpg',
  'thermal-camera': 'File:Flir_E8-Thermal_imaging_camera-Thermographic_camera-02ASD.jpg',
  'actuated-ball-valve': 'File:Automated_ball_valve.jpg',
  'rccb-rcbo': 'File:Residual_current_device_(RCD).jpg',
  cobot: 'File:R-24_-_Universal_Robots.jpg',
  'stepper-drive': 'File:Arduino_UNO_compatible_board,_CNC_shield_stepper_motor_controller,_and_a_NEMA_17_stepper_motor.jpg',
};

// Polite strict intitle: fallback queries for remaining missing devices
const FALLBACK_INTITLE = {
  'mag-flowmeter': ['"electromagnetic flow"', '"magnetic flow"', '"flow meter"'],
  'hmi-panel': ['"SIMATIC" HMI', '"touch panel" PLC', 'HMI industrial'],
  'safety-relay': ['PNOZ', '"Pilz" relay', '"safety relay"'],
  'safety-plc': ['"PNOZmulti"', '"safety PLC"', 'S7-1500F'],
  'safety-light-curtain': ['"safety light curtain"', 'SICK curtain'],
  'safety-laser-scanner': ['SICK "laser scanner"', 'SICK lidar'],
  'is-barrier': ['"Pepperl" barrier', 'Zener barrier'],
  'pid-controller': ['"PID controller"', '"temperature controller"'],
  'io-link-master': ['"IO-Link"'],
  'pushbuttons-pilots': ['"pushbutton" industrial', '"emergency" button panel'],
  'loop-calibrator': ['"Fluke 789"', '"Fluke 754"', '"calibrator" Fluke'],
  'overload-relay': ['"overload relay"', '"thermal relay"'],
  'frl-unit': ['"air filter regulator"', '"FRL" pneumatic'],
  'industrial-fuse': ['"cartridge fuse"', '"knife fuse"', 'NH fuse'],
  'dcs-controller': ['"control cabinet" PLC', '"control room" DCS'],
  'smart-relay': ['"Siemens LOGO"', '"Zelio"'],
  'two-hand-control': ['"two-hand" control'],
  'unmanaged-switch': ['"DIN rail" switch', '"SCALANCE"'],
  'rs485-gateway': ['"Modbus" gateway', 'Moxa'],
  'fieldbus-converter': ['"PROFIBUS" module', '"PROFINET"'],
  'ot-firewall-vpn': ['"industrial router"', 'Moxa'],
  'signal-isolator': ['"signal isolator"', '"Phoenix Contact"'],
  'enclosure-ac': ['"Rittal"', '"control cabinet" cooling'],
  'control-transformer': ['"toroidal transformer"', '"isolation transformer"'],
  'electric-actuator': ['"linear actuator" motor'],
  'ultrasonic-sensor': ['"ultrasonic sensor"', '"HC-SR04"'],
  'vortex-ultrasonic-flow': ['"vortex flow"', '"ultrasonic flow"'],
  'solenoid-valve-53': ['"pneumatic valve"'],
  'safety-mat-bumper': ['"pressure mat"'],
  'dc-ups': ['"DIN rail" UPS', 'SITOP'],
};

const BAD_PATTERN =
  /logo|icon|symbol|flag|map|portrait|headquarters|factory|building|diagram|schematic|chart|drawing|vector|graph|plot|plan|journal|magazine|botany|newspaper|times|gazetteer|book|page|scan|window|room|macbook|house|townhouse|my_room|theatre|plakat|18\d\d|19[0-7]\d|covid|person|man_|woman|school|car_|auto_|arcade|burglary|missile/i;

function stripHtml(raw) {
  return String(raw || '')
    .replace(/<[^>]+>/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 110);
}

async function fetchJson(url) {
  for (let i = 0; i < 3; i++) {
    const res = await fetch(url, { headers: { 'User-Agent': UA } });
    if (res.status === 429 && i < 2) {
      await sleep(2000 * (i + 1));
      continue;
    }
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.json();
  }
}

async function getCommonsInfo(fileTitle) {
  const params = new URLSearchParams({
    action: 'query',
    titles: fileTitle.startsWith('File:') ? fileTitle : `File:${fileTitle}`,
    prop: 'imageinfo',
    iiprop: 'url|size|mime|extmetadata',
    iiurlwidth: '640',
    format: 'json',
  });
  const json = await fetchJson(`https://commons.wikimedia.org/w/api.php?${params}`);
  const page = Object.values(json?.query?.pages || {})[0];
  const info = page?.imageinfo?.[0];
  if (!info || !info.mime) return null;
  if (!['image/jpeg', 'image/png', 'image/webp'].includes(info.mime)) return null;
  return {
    title: (page?.title || fileTitle).replace(/^File:/, ''),
    url: info.thumburl || info.url,
    mime: info.mime,
    descriptionUrl: info.descriptionurl || '',
    author: stripHtml(info.extmetadata?.Artist?.value) || 'Wikimedia Commons',
    license: stripHtml(info.extmetadata?.LicenseShortName?.value) || 'Open License',
  };
}

async function searchIntitle(query, usedUrls) {
  const params = new URLSearchParams({
    action: 'query',
    generator: 'search',
    gsrsearch: `intitle:${query} filetype:bitmap`,
    gsrnamespace: '6',
    gsrlimit: '8',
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
    if (usedUrls.has(info.descriptionurl || '')) continue;
    return {
      title: title.replace(/^File:/, ''),
      url: info.thumburl || info.url,
      mime: info.mime,
      descriptionUrl: info.descriptionurl || '',
      author: stripHtml(info.extmetadata?.Artist?.value) || 'Wikimedia Commons',
      license: stripHtml(info.extmetadata?.LicenseShortName?.value) || 'Open License',
    };
  }
  return null;
}

async function main() {
  fs.mkdirSync(WIKI_DIR, { recursive: true });
  const data = JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'));
  const devices = data.devices || [];
  const usedUrls = new Set(devices.map((d) => d.imageSourceUrl).filter(Boolean));
  const missing = devices.filter((d) => !d.productImage);

  console.log(`=== Filling missing photos politely (concurrency=1): ${missing.length} devices ===`);
  let added = 0;

  for (const dev of missing) {
    await sleep(550);
    try {
      let picked = null;
      let tag = '';
      if (EXACT_FILES[dev.id]) {
        picked = await getCommonsInfo(EXACT_FILES[dev.id]);
        tag = 'EXACT';
      }
      if (!picked && FALLBACK_INTITLE[dev.id]) {
        for (const q of FALLBACK_INTITLE[dev.id]) {
          await sleep(300);
          picked = await searchIntitle(q, usedUrls);
          if (picked) {
            tag = 'INTITLE';
            break;
          }
        }
      }
      if (!picked) {
        console.log(`  [MISS] ${dev.id}`);
        continue;
      }

      const imgRes = await fetch(picked.url, { headers: { 'User-Agent': UA } });
      if (!imgRes.ok) {
        console.log(`  [DL-ERR] ${dev.id}: HTTP ${imgRes.status}`);
        continue;
      }
      const buf = Buffer.from(await imgRes.arrayBuffer());
      if (buf.length < 2500) {
        console.log(`  [SMALL] ${dev.id}`);
        continue;
      }
      const ext =
        picked.mime === 'image/png' ? '.png' : picked.mime === 'image/webp' ? '.webp' : '.jpg';
      const filename = `${dev.id}${ext}`;
      fs.writeFileSync(path.join(WIKI_DIR, filename), buf);
      dev.productImage = `./uploads/wiki/${filename}`;
      dev.imageAttribution = `${picked.author} · ${picked.license}`;
      dev.imageSourceUrl = picked.descriptionUrl;
      usedUrls.add(picked.descriptionUrl);
      added++;
      console.log(`  [OK +${added}] ${dev.id} [${tag}] => ${picked.title} (${Math.round(buf.length / 1024)}KB)`);
    } catch (e) {
      console.log(`  [ERR] ${dev.id}: ${e.message}`);
    }
  }

  data.updatedAt = new Date().toISOString();
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2), 'utf8');
  console.log(`\nAdded ${added} new photos. Total with photo: ${devices.filter((d) => d.productImage).length} / ${devices.length}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
