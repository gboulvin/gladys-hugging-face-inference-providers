import { test } from 'node:test';
import assert from 'node:assert/strict';
import { normalizeConfig, DEFAULT_CONFIG } from '../src/config.js';

test('normalizeConfig returns the defaults when called with no argument', () => {
  assert.deepEqual(normalizeConfig(), DEFAULT_CONFIG);
});

test('normalizeConfig trims texts and keeps user values', () => {
  const config = normalizeConfig({ api_key: ' hf_x ', model: 'a/b', fast_model: 'c/d' });
  assert.equal(config.api_key, 'hf_x');
  assert.equal(config.model, 'a/b');
  assert.equal(config.fast_model, 'c/d');
});

test('normalizeConfig falls back on an empty model and an unknown policy', () => {
  const config = normalizeConfig({ model: '  ', provider_policy: 'nope' });
  assert.equal(config.model, DEFAULT_CONFIG.model);
  assert.equal(config.provider_policy, 'fastest');
});

test('normalizeConfig coerces and clamps the temperature', () => {
  assert.equal(normalizeConfig({ temperature: '0.2' }).temperature, 0.2);
  assert.equal(normalizeConfig({ temperature: 9 }).temperature, 2);
  assert.equal(normalizeConfig({ temperature: 'abc' }).temperature, DEFAULT_CONFIG.temperature);
});
