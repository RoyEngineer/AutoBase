import { GLOBAL_BRANDS } from './brands.mjs';

const BRAND_BY_ID = Object.fromEntries(GLOBAL_BRANDS.map((b) => [b.id, b]));

export function ser(brandId, seriesName, sampleOrderCode, keySpecs, certifications = ['CE'], officialUrl) {
  const brand = BRAND_BY_ID[brandId];
  if (!brand) {
    throw new Error(`Unknown brandId in series: ${brandId}`);
  }
  const slug = `${brandId}-${seriesName}`
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 48);
  return {
    id: slug,
    brandId: brand.id,
    brandName: brand.name,
    country: brand.country,
    region: brand.region,
    seriesName,
    sampleOrderCode,
    keySpecs,
    certifications,
    officialUrl: officialUrl || brand.website,
  };
}

export function dev(data) {
  const brandNames =
    data.brands && data.brands.length > 0
      ? data.brands
      : Array.from(new Set((data.series || []).map((s) => s.brandName)));

  return {
    mastery: 'new',
    standards: ['IEC', 'CE'],
    nfpaCode: data.nfpaCode || '',
    ...data,
    brands: brandNames,
    series: data.series || [],
  };
}
