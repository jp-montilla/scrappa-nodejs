import { ScrappaException } from './ScrappaException';

/**
 * Exception thrown when authentication fails
 */
export class ScrappaAuthException extends ScrappaException {
  constructor(message: string, public readonly statusCode?: number) {
    super(message, 'AUTH_ERROR');
    this.name = 'ScrappaAuthException';
  }

  /**
   * Create an authentication exception for missing API key
   */
  static missingApiKey(): ScrappaAuthException {
    return new ScrappaAuthException('API key is required. Please provide a valid API key.');
  }

  /**
   * Create an authentication exception for unauthorized access
   */
  static unauthorized(statusCode: number): ScrappaAuthException {
    return new ScrappaAuthException(
      `Authentication failed. Status code: ${statusCode}. Please check your API key.`,
      statusCode
    );
  }
}
