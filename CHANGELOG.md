# Changelog

## 1.1.0

- Fixed: every request returned 404, because the client called an old address.
- Renamed: `@scrapeit-cloud/scrapeit-cloud-node-sdk` is now `hasdata-web-scraping-api`.
- Fixed: the TypeScript types now compile and match the module.
- Changed: errors carry `statusCode` and `validationErrors`.
- Changed: the parameters are in camelCase. The old snake_case names still work.
- Removed: `window_width` and `window_height`, which the API no longer has.
- Added: a request timeout of 300 seconds.
