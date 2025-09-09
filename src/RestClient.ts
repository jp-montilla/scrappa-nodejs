import axios, { AxiosRequestConfig } from 'axios';
import { ScrappaConfig, ScrappaResponse } from './types';
import { ScrappaValidationException, ScrappaAuthException, ScrappaHttpException } from './exceptions';

/**
 * REST client for making HTTP requests to the Scrappa API
 * 
 * Simplified version using axios.get directly instead of axios instance
 */
export class RestClient {
  private config: ScrappaConfig;

  constructor(config: ScrappaConfig) {
    this.config = {
      baseUrl: 'https://app.scrappa.co/api',
      timeout: 30000,
      headers: {},
      ...config
    };

    if (!this.config.apiKey) {
      throw ScrappaAuthException.missingApiKey();
    }
  }

  /**
   * Make a GET request to the specified endpoint
   */
  async get<T = any>(endpoint: string, params: Record<string, any> = {}): Promise<ScrappaResponse<T>> {
    try {
      // Build the full URL
      const url = `${this.config.baseUrl}/${endpoint}`.replace(/\/+/g, '/').replace(':/', '://');
      
      // Build request configuration
      const requestConfig: AxiosRequestConfig = {
        params: this.buildQueryParams(params),
        timeout: this.config.timeout,
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
          'User-Agent': 'Scrappa-NodeJS-Prod/1.0',
          'x-api-key': this.config.apiKey,
          ...this.config.headers
        }
      };

      // Make the request
      const response = await axios.get(url, requestConfig);

      return {
        parameters: params,
        results: response.data
      };
    } catch (error: any) {
      // Handle axios errors
      if (error.response) {
        const { status, data } = error.response;
        
        if (status === 401 || status === 403) {
          throw ScrappaAuthException.unauthorized(status);
        } else if (status >= 400 && status < 500) {
          throw ScrappaHttpException.clientError(status, data);
        } else if (status >= 500) {
          throw ScrappaHttpException.serverError(status, data);
        }
      } else if (error.code === 'ECONNABORTED') {
        throw ScrappaHttpException.timeoutError(this.config.timeout!);
      } else if (error.request) {
        throw ScrappaHttpException.networkError(error);
      }
      
      // Re-throw our custom exceptions
      if (error instanceof ScrappaAuthException || 
          error instanceof ScrappaHttpException) {
        throw error;
      }
      
      // Handle any other errors
      throw ScrappaHttpException.networkError(error as Error);
    }
  }

  /**
   * Build query parameters, filtering out null/undefined values
   */
  private buildQueryParams(params: Record<string, any>): Record<string, any> {
    const filteredParams: Record<string, any> = {};
    
    for (const [key, value] of Object.entries(params)) {
      if (value !== null && value !== undefined && value !== '') {
        filteredParams[key] = value;
      }
    }
    
    return filteredParams;
  }

  /**
   * Set the API key
   */
  setApiKey(apiKey: string): this {
    this.config.apiKey = apiKey;
    return this;
  }

  /**
   * Set the base URL
   */
  setBaseUrl(baseUrl: string): this {
    this.config.baseUrl = baseUrl.replace(/\/$/, '');
    return this;
  }

  /**
   * Set the timeout
   */
  setTimeout(timeout: number): this {
    this.config.timeout = timeout;
    return this;
  }

  /**
   * Add a custom header
   */
  addHeader(key: string, value: string): this {
    this.config.headers = this.config.headers || {};
    this.config.headers[key] = value;
    return this;
  }

  /**
   * Get the current API key
   */
  getApiKey(): string {
    return this.config.apiKey;
  }

  /**
   * Get the current base URL
   */
  getBaseUrl(): string {
    return this.config.baseUrl!;
  }

  /**
   * Get the current timeout
   */
  getTimeout(): number {
    return this.config.timeout!;
  }
}