declare class WebScrapingAPI {
  constructor(apiKey: string);

  /** With one outputFormat (html, text or markdown) the result is a string: scrape<string>(...) */
  scrape<T = WebScrapingAPI.ScrapeResponse>(params: WebScrapingAPI.ScrapeParams): Promise<T>;
}

declare namespace WebScrapingAPI {
  type ScrapeParams = {
    url: string
    outputFormat?: Array<'html' | 'text' | 'markdown' | 'json'>
    jsRendering?: boolean
    autoMode?: boolean
    proxyType?: 'datacenter' | 'residential'
    proxyCountry?: string
    headers?: Record<string, string>
    wait?: number
    waitFor?: string
    screenshot?: boolean
    blockResources?: boolean
    blockAds?: boolean
    blockUrls?: string[]
    jsScenario?: Array<Record<string, any>>
    extractRules?: Record<string, string>
    aiExtractRules?: Record<string, any>
    extractEmails?: boolean
    extractLinks?: boolean
    extractMeta?: boolean
    includeOnlyTags?: string[]
    excludeTags?: string[]
    removeBase64Images?: boolean
    /** Old snake_case names, such as proxy_country */
    [oldName: string]: any
  }

  type ScrapeResponse = {
    requestMetadata: Record<string, any>
    content?: string
    markdown?: string
    text?: string
    screenshot?: string
    headers?: Record<string, string>
    statusCode?: number
    cookies?: Array<Record<string, any>>
    [key: string]: any
  }
}

export = WebScrapingAPI;
