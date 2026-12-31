export type DeviceCategory =
  | 'power-protection'
  | 'motor-control'
  | 'discrete-sensors'
  | 'process-instruments'
  | 'actuators-valves'
  | 'control-hmi'
  | 'functional-safety'
  | 'networking'
  | 'panel-accessories'
  | 'robotics-intralogistics'
  | 'field-test-tools';

export type FunctionalRole =
  | 'power-protect'
  | 'sensing-input'
  | 'control-logic'
  | 'drive-actuate'
  | 'hmi-signaling'
  | 'comms-network'
  | 'safety-ex'
  | 'infra-test';

export type Isa95Level =
  | 'L0-field'
  | 'L1-control'
  | 'L2-supervisory'
  | 'infra-power';

export type RegionKey = 'europe' | 'americas' | 'japan' | 'asia-other';

export type DeviceLocation = 'cabinet' | 'field' | 'both';

export type MasteryLevel = 'new' | 'learning' | 'mastered';

export type VisualPresetKey =
  | 'mcb'
  | 'mccb'
  | 'mpcb'
  | 'psu-24v'
  | 'contactor'
  | 'ssr'
  | 'vfd'
  | 'soft-starter'
  | 'servo'
  | 'inductive-sensor'
  | 'photo-sensor'
  | 'encoder'
  | 'vision-camera'
  | 'pt100'
  | 'pressure-tx'
  | 'flowmeter'
  | 'radar-level'
  | 'load-cell'
  | 'solenoid-valve'
  | 'control-valve'
  | 'plc-modular'
  | 'hmi'
  | 'safety-relay'
  | 'safety-curtain'
  | 'is-barrier'
  | 'industrial-switch'
  | 'interface-relay'
  | 'robot-arm'
  | 'multimeter'
  | 'thermal-cam'
  | 'capacitor-bank'
  | 'generic';

export interface SpecItem {
  label: string;
  value: string;
}

export interface TroubleshootingItem {
  symptom: string;
  cause: string;
  check: string;
}

export interface ReferenceLink {
  label: string;
  url: string;
  kind: 'datasheet' | 'catalog' | 'wiki' | 'pdf-search';
}

export interface GlobalBrand {
  id: string;
  name: string;
  country: string;
  region: RegionKey;
  headquarters: string;
  standardsFocus: string[];
  strengths: DeviceCategory[];
  flagshipEcosystem: string;
  summary: string;
  website: string;
}

export interface ProductSeries {
  id: string;
  brandId: string;
  brandName: string;
  country: string;
  region: RegionKey;
  seriesName: string;
  sampleOrderCode: string;
  keySpecs: string;
  certifications: string[];
  officialUrl: string;
}

export interface Device {
  id: string;
  dexNumber?: number;
  code: string;
  nfpaCode?: string;
  name: string;
  englishName: string;
  category: DeviceCategory;
  location: DeviceLocation;
  mastery: MasteryLevel;
  bookmarked?: boolean;
  visualPreset: VisualPresetKey;
  summary: string;
  voltages: string[];
  signals: string[];
  standards?: string[];
  ipRating: string;
  mounting: string;
  brands: string[];
  tags: string[];
  workingPrinciple: string;
  applications: string[];
  selectionSpecs: SpecItem[];
  wiringNotes: string[];
  pros: string[];
  cons: string[];
  troubleshooting: TroubleshootingItem[];
  series?: ProductSeries[];
  relatedDeviceIds?: string[];
  referenceLinks?: ReferenceLink[];
  productImage?: string;
  imageAttribution?: string;
  imageSourceUrl?: string;
  wikiSearchQuery?: string;
  fieldImage?: string;
  iecSymbolImage?: string;
  wiringImage?: string;
  datasheetUrl?: string;
  datasheetName?: string;
  updatedAt?: string;
}

export interface PanelHotspot {
  id: string;
  label: string;
  deviceId: string;
  x: number; // percentage 0..100
  y: number; // percentage 0..100
  note: string;
}

export interface PanelMap {
  id: string;
  name: string;
  description: string;
  imageUrl?: string; // undefined => built-in DefaultCabinetSvg
  hotspots: PanelHotspot[];
}

export type GlossaryCategory =
  | 'signals-wiring'
  | 'power-protection'
  | 'motion-drives'
  | 'plc-control'
  | 'networking'
  | 'process-pid'
  | 'safety-ex'
  | 'standards-codes';

export interface GlossaryEntry {
  id: string;
  term: string;
  fullName: string;
  vietnameseTitle: string;
  category: GlossaryCategory;
  definition: string;
  fieldTip?: string;
  relatedDeviceIds: string[];
  tags: string[];
}

export type ModelTier = 'Standard' | 'Compact' | 'Heavy Duty' | 'Safety' | 'Ex' | 'IIoT';

export interface CatalogModel {
  id: string;
  modelCode: string;
  seriesName: string;
  variantLabel: string;
  deviceId: string;
  brandId: string;
  brandName: string;
  country: string;
  region: RegionKey;
  category: DeviceCategory;
  voltage: string;
  protocolOrSignal: string;
  ipRating: string;
  certifications: string[];
  keySpecs: string;
  tier?: ModelTier;
  officialUrl: string;
  pdfSearchUrl: string;
  imageUrl?: string;
  imageAttribution?: string;
  imageSourceUrl?: string;
  imageMatch?: 'exact' | 'series' | 'user';
  bookmarked?: boolean;
  userAdded?: boolean;
}

export interface CatalogModelsFile {
  version: number;
  updatedAt?: string;
  models: CatalogModel[];
}

export interface GalleryData {
  version?: number;
  brands: GlobalBrand[];
  devices: Device[];
  panels: PanelMap[];
  glossary: GlossaryEntry[];
  updatedAt?: string;
}

export interface WikiImageCandidate {
  title: string;
  thumbUrl: string;
  fullUrl: string;
  descriptionUrl: string;
  license: string;
  author: string;
  width: number;
  height: number;
}

export type StorageMode = 'local-dev' | 'static-localstorage' | 'static-readonly';

export type ActiveTab = 'gallery' | 'dictionary' | 'global' | 'compare' | 'panel' | 'tools' | 'quiz';

export interface BomItem {
  id: string;
  modelId: string;
  modelCode: string;
  brandName: string;
  seriesName: string;
  variantLabel: string;
  deviceId: string;
  deviceName: string;
  tag: string;
  qty: number;
  note: string;
  officialUrl: string;
  pdfSearchUrl: string;
}

export interface BomProject {
  id: string;
  name: string;
  createdAt: string;
  items: BomItem[];
}

export type ThemeMode = 'dark' | 'light';
