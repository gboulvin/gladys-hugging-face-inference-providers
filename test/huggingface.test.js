import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createFakeGladys } from '@gladysassistant/integration-sdk/testing';
import { chatCompletion, resolveModel, ROUTER_URL } from '../src/huggingface.js';
import { normalizeConfig } from '../src/config.js';

const config = normalizeConfig({ api_key: 'hf_secret', model: 'org/big', fast_model: 'org/small' });

const okFetch = (calls) => async (url, init) => {
  calls.push({ url, init, body: JSON.parse(init.body) });
  return {
    ok: true,
    status: 200,
    json: async () => ({
      id: 'x',
      choices: [{ message: { role: 'assistant', content: 'Bonjour' } }],
    }),
  };
};

test('resolveModel applies the policy, the fast model and explicit providers', () => {
  assert.equal(resolveModel(config, 'chat'), 'org/big:fastest');
  assert.equal(resolveModel(config, 'intent-classification'), 'org/small:fastest');
  assert.equal(resolveModel(normalizeConfig({ model: 'a/b:novita' }), 'chat'), 'a/b:novita');
  assert.equal(
    resolveModel(normalizeConfig({ model: 'a/b', provider_policy: 'auto' }), 'chat'),
    'a/b',
  );
});

test('chatCompletion posts an OpenAI body without Gladys hints and returns the message', async () => {
  const calls = [];
  const result = await chatCompletion(
    {
      messages: [{ role: 'user', content: 'hi' }],
      purpose: 'chat',
      categories: ['x'],
      max_tokens: 5,
    },
    config,
    okFetch(calls),
  );
  assert.equal(calls[0].url, ROUTER_URL);
  assert.equal(calls[0].init.headers.Authorization, 'Bearer hf_secret');
  assert.equal(calls[0].body.model, 'org/big:fastest');
  assert.equal(calls[0].body.purpose, undefined);
  assert.equal(calls[0].body.categories, undefined);
  assert.equal(calls[0].body.max_tokens, 5);
  assert.deepEqual(result, { choices: [{ message: { role: 'assistant', content: 'Bonjour' } }] });
});

test('chatCompletion fails without token, on HTTP errors and on empty completions', async () => {
  await assert.rejects(chatCompletion({ messages: [] }, normalizeConfig(), okFetch([])), /token/);
  const http = async () => ({
    ok: false,
    status: 401,
    json: async () => ({ error: 'Invalid token' }),
  });
  await assert.rejects(chatCompletion({ messages: [] }, config, http), /HTTP 401: Invalid token/);
  const empty = async () => ({ ok: true, status: 200, json: async () => ({ choices: [] }) });
  await assert.rejects(chatCompletion({ messages: [] }, config, empty), /without message/);
});

test('the fake Gladys relays a chat request to a handler built on chatCompletion', async () => {
  const gladys = createFakeGladys();
  gladys.onAiChat((request) => chatCompletion(request, config, okFetch([])));
  await gladys.connect();
  const ack = await gladys.fake.aiChat({ messages: [{ role: 'user', content: 'hi' }] });
  assert.equal(ack.success, true);
  assert.equal(ack.data.choices[0].message.content, 'Bonjour');
});
