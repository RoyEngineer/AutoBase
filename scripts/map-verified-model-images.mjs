import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');

const GALLERY_PATH = path.join(ROOT, 'public', 'data', 'gallery-data.json');
const CATALOG_PATH = path.join(ROOT, 'public', 'data', 'catalog-models.json');

const gallery = JSON.parse(fs.readFileSync(GALLERY_PATH, 'utf8'));
const catalog = JSON.parse(fs.readFileSync(CATALOG_PATH, 'utf8'));
const devById = new Map(gallery.devices.map((d) => [d.id, d]));

// Verified brand-authentic real Wikimedia Commons photographs ALREADY on disk
const RULES = [
  { brandId: 'eaton', deviceIds: ['mpcb'], srcDevId: 'mpcb', imageUrl: './uploads/wiki/mpcb.jpg', note: 'Eaton PKZM0 (Wikimedia)' },
  { brandId: 'carlo-gavazzi', deviceIds: ['ssr'], srcDevId: 'ssr', imageUrl: './uploads/wiki/ssr.png', note: 'Carlo Gavazzi SSR (Wikimedia)' },
  { brandId: 'carlo-gavazzi', deviceIds: ['soft-starter'], srcDevId: 'soft-starter', imageUrl: './uploads/wiki/soft-starter.png', note: 'Carlo Gavazzi RSBT Soft Starter (Wikimedia)' },
  { brandId: 'sew', deviceIds: ['servo-drive'], srcDevId: 'servo-drive', imageUrl: './uploads/wiki/servo-drive.jpg', note: 'SEW-EURODRIVE Servogetriebe (Wikimedia)' },
  { brandId: 'pepperl-fuchs', deviceIds: ['inductive-sensor'], srcDevId: 'inductive-sensor', imageUrl: './uploads/wiki/inductive-sensor.jpg', note: 'Pepperl+Fuchs 3RG4113 (Wikimedia)' },
  { brandId: 'pepperl-fuchs', deviceIds: ['capacitive-sensor'], srcDevId: 'capacitive-sensor', imageUrl: './uploads/wiki/capacitive-sensor.jpg', note: 'Pepperl+Fuchs CJ8-18GM (Wikimedia)' },
  { brandId: 'sick', deviceIds: ['photo-sensor'], srcDevId: 'photo-sensor', imageUrl: './uploads/wiki/photo-sensor.png', note: 'SICK WL12G-3B2531 (Wikimedia)' },
  { brandId: 'wago', deviceIds: ['plc-compact', 'plc-modular', 'remote-io'], srcDevId: 'plc-compact', imageUrl: './uploads/wiki/plc-compact.jpg', note: 'WAGO 750 Industrial PLC/IO (Wikimedia)' },
  { brandId: 'siemens', deviceIds: ['unmanaged-switch'], srcDevId: 'unmanaged-switch', imageUrl: './uploads/wiki/unmanaged-switch.jpg', note: 'Siemens SCALANCE XB004 (Wikimedia)' },
  { brandId: 'siemens', deviceIds: ['psu-24v', 'dc-ups'], srcDevId: 'dc-ups', imageUrl: './uploads/wiki/dc-ups.jpg', note: 'Siemens SITOP POWER 6EP1 (Wikimedia)' },
  { brandId: 'siemens', deviceIds: ['fieldbus-converter'], srcDevId: 'fieldbus-converter', imageUrl: './uploads/wiki/fieldbus-converter.jpg', note: 'Siemens PN/PN Coupler (Wikimedia)' },
  { brandId: 'hirschmann', deviceIds: ['industrial-switch'], srcDevId: 'industrial-switch', imageUrl: './uploads/wiki/industrial-switch.jpg', note: 'Hirschmann Octopus 24M (Wikimedia)' },
  { brandId: 'kuka', deviceIds: ['robot-6axis'], srcDevId: 'robot-6axis', imageUrl: './uploads/wiki/robot-6axis.jpg', note: 'KUKA Industrial Robot (Wikimedia)' },
  { brandId: 'universal-robots', deviceIds: ['cobot'], srcDevId: 'cobot', imageUrl: './uploads/wiki/cobot.jpg', note: 'Universal Robots e-Series (Wikimedia)' },
  { brandId: 'fluke', deviceIds: ['clamp-meter'], srcDevId: 'clamp-meter', imageUrl: './uploads/wiki/clamp-meter.jpg', note: 'Fluke 337 Clamp Meter (Wikimedia)' },
];

let assigned = 0;
let skippedMissing = 0;

for (const rule of RULES) {
  const diskPath = path.join(ROOT, 'public', rule.imageUrl.slice(2));
  if (!fs.existsSync(diskPath)) {
    console.log('SKIP missing:', rule.imageUrl);
    skippedMissing += 1;
    continue;
  }
  const srcDev = devById.get(rule.srcDevId);
  for (const m of catalog.models) {
    if (m.imageMatch === 'user' || m.imageMatch === 'exact') continue;
    if (m.brandId === rule.brandId && rule.deviceIds.includes(m.deviceId)) {
      m.imageUrl = rule.imageUrl;
      m.imageMatch = 'series';
      m.imageAttribution = srcDev?.imageAttribution || rule.note;
      if (srcDev?.imageSourceUrl) m.imageSourceUrl = srcDev.imageSourceUrl;
      assigned += 1;
    }
  }
}

fs.writeFileSync(CATALOG_PATH, JSON.stringify(catalog, null, 2) + '\n', 'utf8');

const totalWithImg = catalog.models.filter((m) => Boolean(m.imageUrl)).length;
console.log(`Done! newlyAssigned=${assigned}, skippedMissing=${skippedMissing}, totalModelsWithImg=${totalWithImg}/${catalog.models.length}`);
