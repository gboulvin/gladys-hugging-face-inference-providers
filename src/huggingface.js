// -----------------------------------------------------------------------------
// Hugging Face Inference Providers client (OpenAI-compatible router).
// Uses the built-in fetch: no extra dependency. The API key is only ever sent
// in the Authorization header and never logged.
// -----------------------------------------------------------------------------

import { AI_CHAT_PURPOSES } from '@gladysassistant/integration-sdk';

export const ROUTER_URL = 'https://router.huggingface.co/v1/chat/completions';

// The core awaits 120 s (20 s for the intent router): stay below.
const TIMEOUT_MS = 110_000;
const FAST_TIMEOUT_MS = 18_000;

/**
 * Model id sent to the router. A model that already carries a provider suffix
 * ("model:provider") is left untouched; otherwise the routing policy is added.
 */
export function resolveModel(config, purpose) {
  const base =
    purpose === AI_CHAT_PURPOSES.INTENT_CLASSIFICATION && config.fast_model
      ? config.fast_model
      : config.model;
  if (base.includes(':') || config.provider_policy === 'auto') {
    return base;
  }
  return `${base}:${config.provider_policy}`;
}

/**
 * Answer a Gladys chat completion request with Hugging Face.
 * @param {object} request OpenAI-compatible request relayed by Gladys
 * @param {object} config normalized config
 * @param {typeof fetch} [fetchImpl] injectable for tests
 */
export async function chatCompletion(request, config, fetchImpl = fetch) {
  if (!config.api_key) {
    throw new Error('No Hugging Face access token configured.');
  }
  // `purpose` and `categories` are Gladys hints, not part of the OpenAI body.
  const { purpose, categories, ...body } = request;
  void categories;
  const payload = {
    ...body,
    model: resolveModel(config, purpose),
    temperature: config.temperature,
    stream: false,
  };
  const timeout = purpose === AI_CHAT_PURPOSES.INTENT_CLASSIFICATION ? FAST_TIMEOUT_MS : TIMEOUT_MS;
  const response = await fetchImpl(ROUTER_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${config.api_key}`,
    },
    body: JSON.stringify(payload),
    signal: AbortSignal.timeout(timeout),
  });
  if (!response.ok) {
    let detail = '';
    try {
      const err = await response.json();
      detail = err?.error?.message ?? err?.error ?? '';
    } catch {
      // Non-JSON error body: the status is enough.
    }
    throw new Error(
      `Hugging Face answered HTTP ${response.status}${detail ? `: ${String(detail).slice(0, 200)}` : ''}`,
    );
  }
  const completion = await response.json();
  const message = completion?.choices?.[0]?.message;
  if (!message || typeof message !== 'object') {
    throw new Error('Hugging Face returned a completion without message.');
  }
  return { choices: [{ message }] };
}
