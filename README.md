# Web Scraping API for Node.js

Get any web page as HTML, Markdown, text or JSON with the [Web Scraping API](https://hasdata.com/apis/web-scraping-api?utm_source=github&utm_medium=syndication&utm_campaign=web-scraping-api) from HasData. The API handles proxies and JavaScript rendering.

[Get an API key](https://app.hasdata.com/sign-up?utm_source=github&utm_medium=syndication&utm_campaign=web-scraping-api) | [API documentation](https://docs.hasdata.com/apis/web-scraping-api/quickstart?utm_source=github&utm_medium=syndication&utm_campaign=web-scraping-api)

## Install

```bash
npm install hasdata-web-scraping-api
```

## Quick start

```js
const WebScrapingAPI = require('hasdata-web-scraping-api');

const client = new WebScrapingAPI('YOUR_API_KEY');

const main = async () => {
  const result = await client.scrape({
    url: 'https://example.com',
    outputFormat: ['html', 'markdown'],
  });

  console.log(result.markdown);
};

main().catch((error) => console.log(error.message));
```

## Methods and parameters

| Method | What it does |
| --- | --- |
| `scrape(params)` | Loads a page and returns its content |

Parameters:

| Parameter | What it does |
| --- | --- |
| `url` | Required. Page to load |
| `outputFormat` | List: `html`, `text`, `markdown`, `json`. With one of the first three alone, the API returns the page itself, not JSON |
| `jsRendering` | Load the page in a browser and run its JavaScript |
| `autoMode` | Let the API pick the proxy type and JavaScript rendering for the page |
| `proxyType`, `proxyCountry` | `datacenter` or `residential`, and a country code such as `US` |
| `waitFor`, `wait` | CSS selector to wait for, or a pause in milliseconds |
| `jsScenario` | Clicks, scrolling and form input before the page is read |
| `extractRules` | CSS selectors for the fields you need, for example `{ "title": "h1" }` |
| `aiExtractRules` | Fields for AI to extract from the page |
| `screenshot` | Take a screenshot of the page |

All parameters are in the documentation: [Web Scraping API](https://docs.hasdata.com/apis/web-scraping-api/api-params?utm_source=github&utm_medium=syndication&utm_campaign=web-scraping-api).

## Response

Shortened:

```json
{
  "requestMetadata": {"id": "b70ccd60-29c9-45ae-ae29-77c1318d990d", "status": "ok"},
  "statusCode": 200,
  "headers": {"content-type": "text/html; charset=utf-8", "server": "cloudflare"},
  "cookies": [],
  "content": "<!DOCTYPE html><html lang=\"en\"><head><meta charset=\"utf-8\"><...",
  "markdown": "This domain is for use in documentation examples without needing permission..."
}
```

## Errors

The client throws an `Error` with the reason in `message` and the HTTP status in `statusCode`:

- **401**: the API key is wrong.
- **422**: a parameter is missing or invalid. The error also has `validationErrors`, a list with each field and the rule it broke.
- **429**: too many requests at the same time for your plan. Wait for a running request to finish, then try again.

```js
client.scrape({}).catch((error) => {
  console.log(error.statusCode, error.message);
  console.log(error.validationErrors);
});
```

## Free plan

The free plan includes 1,000 credits every month, no credit card required. See [plans and pricing](https://hasdata.com/prices?utm_source=github&utm_medium=syndication&utm_campaign=web-scraping-api).

## Migrating from @scrapeit-cloud/scrapeit-cloud-node-sdk

This package was `@scrapeit-cloud/scrapeit-cloud-node-sdk`, formerly Scrape-It.Cloud. Your API key stays the same.

```bash
npm uninstall @scrapeit-cloud/scrapeit-cloud-node-sdk
npm install hasdata-web-scraping-api
```

```js
// before
const WebScrapingAPI = require('@scrapeit-cloud/scrapeit-cloud-node-sdk');
// after
const WebScrapingAPI = require('hasdata-web-scraping-api');
```

The parameters are now in camelCase, such as `proxyCountry`. The old names, such as `proxy_country`, still work, except `window_width` and `window_height`, which the API no longer has.

## License

MIT
