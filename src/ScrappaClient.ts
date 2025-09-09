import { RestClient } from './RestClient';
import { ScrappaConfig, ScrappaResponse } from './types';
import { GoogleMapsClient } from './clients';

/**
 * Main client class for interacting with the Scrappa API
 * 
 * This is a production-ready implementation focusing on Google Maps advanced search functionality.
 * The client provides a clean, type-safe interface for making API requests.
 * 
 * @example
 * ```typescript
 * import { ScrappaClient } from './src/ScrappaClient';
 * 
 * const scrappa = new ScrappaClient({
 *   apiKey: 'your-api-key-here'
 * });
 * 
 * const results = await scrappa.maps.advancedSearch('restaurants in Manila', {
 *   zoom: 5,
 *   lat: 14.5995,
 *   lon: 120.9842,
 *   limit: 10
 * });
 * ```
 */
export class ScrappaClient {
  private restClient: RestClient;

  /**
   * Create a new ScrappaClient instance
   * 
   * @param config - Configuration object containing API key and optional settings
   */
  constructor(config: ScrappaConfig) {
    this.restClient = new RestClient(config);
  }

  // -----------------------------
  // Sub-clients
  // -----------------------------

  /**
   * Get the Google Maps client
   * 
   * Provides access to Google Maps API operations including advanced search functionality.
   * 
   * @returns GoogleMapsClient instance
   * 
   * @example
   * ```typescript
   * const scrappa = new ScrappaClient({ apiKey: 'your-api-key' });
   * const results = await scrappa.maps.advancedSearch('restaurants', { zoom: 5 });
   * ```
   */
  get maps(): GoogleMapsClient {
    return new GoogleMapsClient(this.restClient);
  }

  // -----------------------------
  // Global utilities
  // -----------------------------

  /**
   * Generic method to make GET requests with parameters
   * 
   * This method provides direct access to the underlying REST client for custom API calls.
   * 
   * @param endpoint - The API endpoint to call
   * @param params - Query parameters
   * @returns Promise with the API response
   * 
   * @example
   * ```typescript
   * const response = await scrappa.get('custom/endpoint', { param1: 'value1' });
   * ```
   */
  async get<T = any>(endpoint: string, params: Record<string, any> = {}): Promise<ScrappaResponse<T>> {
    return this.restClient.get<T>(endpoint, params);
  }

  /**
   * Set the API key
   * 
   * @param apiKey - Your Scrappa API key
   * @returns The client instance for method chaining
   */
  setApiKey(apiKey: string): this {
    this.restClient.setApiKey(apiKey);
    return this;
  }

  /**
   * Set the base URL
   * 
   * @param baseUrl - The base URL for the API
   * @returns The client instance for method chaining
   */
  setBaseUrl(baseUrl: string): this {
    this.restClient.setBaseUrl(baseUrl);
    return this;
  }

  /**
   * Set the timeout
   * 
   * @param timeout - Request timeout in milliseconds
   * @returns The client instance for method chaining
   */
  setTimeout(timeout: number): this {
    this.restClient.setTimeout(timeout);
    return this;
  }

  /**
   * Add a custom header
   * 
   * @param key - Header name
   * @param value - Header value
   * @returns The client instance for method chaining
   */
  addHeader(key: string, value: string): this {
    this.restClient.addHeader(key, value);
    return this;
  }

  /**
   * Get the underlying REST client
   * 
   * @returns The RestClient instance
   */
  getClient(): RestClient {
    return this.restClient;
  }

  /**
   * Get the current API key
   * 
   * @returns The current API key
   */
  getApiKey(): string {
    return this.restClient.getApiKey();
  }

  /**
   * Get the current base URL
   * 
   * @returns The current base URL
   */
  getBaseUrl(): string {
    return this.restClient.getBaseUrl();
  }

  /**
   * Get the current timeout
   * 
   * @returns The current timeout in milliseconds
   */
  getTimeout(): number {
    return this.restClient.getTimeout();
  }
}
