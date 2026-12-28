const { WEB_SCRAPING_API } = require('./consts');
const { doRequest } = require('./utils/http');

const toCamelCase = (name) => name.replace(/_([a-z])/g, (match, letter) => letter.toUpperCase());

const renameKeys = (object) => Object.fromEntries(
  Object.entries(object).map(([key, value]) => [toCamelCase(key), value]),
);

// Old parameter names (proxy_country, wait_for, js_scenario) still work
const toApiParams = (params) => {
  const result = renameKeys(params);

  if (Array.isArray(result.jsScenario)) {
    result.jsScenario = result.jsScenario.map(renameKeys);
  }

  return result;
};

class WebScrapingAPI {
  /**
   * @param {string} apiKey - HasData API key
   */
  constructor(apiKey = null) {
    if (!apiKey) {
      throw new Error('API Key is not provided');
    }

    this.apiKey = apiKey;
  }

  async scrape(params) {
    const result = await doRequest(WEB_SCRAPING_API, {
      apiKey: this.apiKey,
      method: 'POST',
      body: JSON.stringify({ ...toApiParams(params), source: 'nodejs_sdk' }),
    });

    if (result.error) {
      throw new Error(result.error);
    }

    return result;
  }
}

module.exports = WebScrapingAPI;
