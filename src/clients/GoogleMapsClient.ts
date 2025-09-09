import { RestClient } from '../RestClient';
import { ScrappaValidationException } from '../exceptions';
import {
  ScrappaResponse,
  GoogleMapsPlace,
  AdvancedSearchParams
} from '../types';

/**
 * API endpoint constants for the Scrappa service
 */
export class ScrappaEndpoint {
  static readonly MAPS_ADVANCED_SEARCH = 'maps/advance-search';
}

/**
 * Client for Google Maps API operations
 * 
 * This client provides access to Google Maps advanced search functionality.
 */
export class GoogleMapsClient {
  constructor(private client: RestClient) {}

  /**
   * Perform an advanced search on Google Maps
   * 
   * This method allows you to search for places on Google Maps with advanced parameters
   * like zoom level, location coordinates, and result limits.
   * 
   * @param query - The search query (e.g., "restaurants in Manila", "hotels near airport")
   * @param params - Advanced search parameters
   * @returns Promise with search results containing an array of GoogleMapsPlace objects
   * 
   * @example
   * ```typescript
   * const results = await mapsClient.advancedSearch('restaurants in Manila', {
   *   zoom: 5,
   *   lat: 14.5995,
   *   lon: 120.9842,
   *   limit: 10
   * });
   * 
   * console.log(`Found ${results.results.items.length} restaurants`);
   * results.results.items.forEach(place => {
   *   console.log(`${place.name} - ${place.full_address}`);
   * });
   * ```
   * 
   * @throws {ScrappaValidationException} When required parameters are missing or invalid
   * @throws {ScrappaAuthException} When API key is invalid or missing
   * @throws {ScrappaHttpException} When HTTP request fails
   */
  async advancedSearch(
    query: string, 
    params: AdvancedSearchParams
  ): Promise<ScrappaResponse<{ items: GoogleMapsPlace[] }>> {
    // Validate required parameters
    if (!query || query.trim() === '') {
      throw ScrappaValidationException.missingParameter('query');
    }

    if (!params.zoom) {
      throw ScrappaValidationException.missingParameter('zoom');
    }

    if (params.zoom < 3) {
      throw ScrappaValidationException.invalidParameter('zoom', params.zoom, 'Minimum value is 3');
    }

    // Build query parameters
    const queryParams = {
      query,
      ...params
    };

    // Make the API request
    const response = await this.client.get(ScrappaEndpoint.MAPS_ADVANCED_SEARCH, queryParams);
    
    return response;
  }
}
