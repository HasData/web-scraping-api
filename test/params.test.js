const assert = require('node:assert');
const https = require('node:https');
const test = require('node:test');
const WebScrapingAPI = require('..');

test('old parameter names are sent under the new ones', async (t) => {
  let sent;

  t.mock.method(https, 'request', () => ({
    setTimeout() {},
    on(event, listener) { this[event] = listener; },
    end(body) { sent = JSON.parse(body); this.error(new Error('stop')); },
  }));

  await assert.rejects(new WebScrapingAPI('key').scrape({
    url: 'https://example.com',
    proxy_country: 'US',
    js_scenario: [{ wait_for_and_click: '#more' }],
    headers: { x_custom: '1' },
  }), { message: 'stop' });

  assert.deepStrictEqual(sent, {
    url: 'https://example.com',
    proxyCountry: 'US',
    jsScenario: [{ waitForAndClick: '#more' }],
    headers: { x_custom: '1' },
    source: 'nodejs_sdk',
  });
});
