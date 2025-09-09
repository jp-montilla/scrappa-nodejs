/**
 * Configuration interface for ScrappaClient
 */
export interface ScrappaConfig {
  apiKey: string;
  baseUrl?: string;
  timeout?: number;
  headers?: Record<string, string>;
}

/**
 * Response structure for all API calls
 */
export interface ScrappaResponse<T = any> {
  parameters: Record<string, any>;
  results: T;
}

/**
 * Google Maps Place interface - basic version for advanced search
 */
export interface GoogleMapsPlace {
  name: string;
  price_level?: number;
  review_count: number;
  rating?: number;
  website?: string;
  latitude: number;
  longitude: number;
  business_id: string;
  full_address: string;
  place_id: string;
  phone_numbers: string[];
}

/**
 * Parameter types for advanced search
 */
export interface AdvancedSearchParams {
  zoom: number;
  lat?: number;
  lon?: number;
  limit?: number;
}
