/**
 * Expands a real manufacturer model family into structured CatalogModel seed records.
 * Each variant tuple: [modelCode, variantLabel, keySpecs, overrides?]
 */
export function family(spec, variants) {
  return variants.map(([modelCode, variantLabel, keySpecs, overrides = {}]) => ({
    deviceId: overrides.deviceId || spec.deviceId,
    brandId: overrides.brandId || spec.brandId,
    seriesName: overrides.seriesName || spec.seriesName,
    modelCode,
    variantLabel,
    voltage: overrides.voltage || spec.voltage || '—',
    protocolOrSignal: overrides.protocolOrSignal || spec.protocolOrSignal || '—',
    ipRating: overrides.ipRating || spec.ipRating || 'IP20',
    certifications: overrides.certifications || spec.certifications || ['CE', 'IEC'],
    tier: overrides.tier || spec.tier || 'Standard',
    keySpecs,
  }));
}
