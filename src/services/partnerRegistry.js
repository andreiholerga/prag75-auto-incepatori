/**
 * Partner Registry (Phase 2 Integration Architecture)
 *
 * Feature-flagged adapter registry for future Romanian automotive partners:
 * - Classifieds & dealers (Autovit, OLX Auto, Mobile.de)
 * - VIN & history verification (carVertical, RAR Auto-Pass)
 * - RCA insurance brokers (B0 beginner quotes)
 *
 * Disabled by default in v1 (ENABLE_PARTNER_LISTINGS !== 'true') so zero
 * unfinished partner widgets or ads appear in the UI.
 */

export const PARTNER_TYPES = Object.freeze({
  LISTINGS: 'listings',
  VIN_CHECK: 'vin_check',
  RCA_BROKER: 'rca_broker',
  DEALER: 'dealer',
});

/**
 * Base PartnerAdapter contract that Phase 2 integrations implement.
 */
export class PartnerAdapter {
  /**
   * @param {object} config
   * @param {string} config.name
   * @param {'listings' | 'vin_check' | 'rca_broker' | 'dealer'} config.type
   * @param {boolean} [config.enabled]
   */
  constructor({ name, type, enabled = false }) {
    this.name = name;
    this.type = type;
    this._enabled = Boolean(enabled);
  }

  isEnabled() {
    return isPartnerFeatureEnabled() && this._enabled;
  }

  /**
   * @param {string} _modelSlug
   * @param {string} [_trimId]
   * @returns {Promise<Array<object>>}
   */
  async getListingsForModel(_modelSlug, _trimId = null) {
    return [];
  }
}

/** @type {Map<string, PartnerAdapter>} */
const adapters = new Map();

export function isPartnerFeatureEnabled(env = null) {
  if (env && env.ENABLE_PARTNER_LISTINGS === 'true') return true;
  return typeof process !== 'undefined' && process.env?.ENABLE_PARTNER_LISTINGS === 'true';
}

/**
 * Register a partner adapter instance.
 * @param {PartnerAdapter} adapter
 */
export function registerPartnerAdapter(adapter) {
  if (!adapter || typeof adapter.name !== 'string' || typeof adapter.getListingsForModel !== 'function') {
    throw new Error('Invalid PartnerAdapter: requires name and getListingsForModel()');
  }
  adapters.set(adapter.name, adapter);
}

/**
 * List active partner providers (empty array in v1).
 */
export function getActiveProviders(type = null) {
  if (!isPartnerFeatureEnabled()) {
    return [];
  }
  return Array.from(adapters.values())
    .filter((adapter) => adapter.isEnabled() && (!type || adapter.type === type))
    .map((adapter) => ({ name: adapter.name, type: adapter.type }));
}

/**
 * Query partner listings for a given model/trim.
 * Always returns an empty disabled payload in v1.
 *
 * @param {string} modelSlug
 * @param {string | null} [trimId]
 */
export async function getPartnerListings(modelSlug, trimId = null) {
  if (!isPartnerFeatureEnabled()) {
    return {
      enabled: false,
      providers: [],
      listings: [],
    };
  }

  const active = Array.from(adapters.values()).filter((a) => a.isEnabled());
  const results = await Promise.all(
    active.map(async (adapter) => {
      try {
        const items = await adapter.getListingsForModel(modelSlug, trimId);
        return Array.isArray(items)
          ? items.map((item) => ({ ...item, provider: adapter.name, providerType: adapter.type }))
          : [];
      } catch {
        return [];
      }
    })
  );

  return {
    enabled: true,
    providers: active.map((a) => ({ name: a.name, type: a.type })),
    listings: results.flat(),
  };
}
