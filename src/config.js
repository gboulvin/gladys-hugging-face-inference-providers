// -----------------------------------------------------------------------------
// Integration configuration, filled in by the user from the manifest
// `config_schema`. Defaults MUST mirror the manifest `default` values.
// -----------------------------------------------------------------------------

export const DEFAULT_CONFIG = {
  api_key: '',
  model: 'meta-llama/Llama-3.3-70B-Instruct',
  // Optional cheaper/faster model for the intent router (empty = use `model`).
  fast_model: '',
  // Hugging Face routing policy appended to the model id (":fastest", ":cheapest").
  provider_policy: 'fastest',
  temperature: 0.7,
};

const POLICIES = ['auto', 'fastest', 'cheapest'];

/**
 * Merge the user config with the defaults and force the types.
 * @param {Record<string, unknown>} raw config returned by the SDK
 */
export function normalizeConfig(raw = {}) {
  const text = (value, fallback) =>
    typeof value === 'string' && value.trim() !== '' ? value.trim() : fallback;
  const temperature = Number(raw.temperature ?? DEFAULT_CONFIG.temperature);
  return {
    api_key: text(raw.api_key, ''),
    model: text(raw.model, DEFAULT_CONFIG.model),
    fast_model: text(raw.fast_model, ''),
    provider_policy: POLICIES.includes(raw.provider_policy)
      ? raw.provider_policy
      : DEFAULT_CONFIG.provider_policy,
    temperature: Number.isFinite(temperature)
      ? Math.min(2, Math.max(0, temperature))
      : DEFAULT_CONFIG.temperature,
  };
}
