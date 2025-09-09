import { ScrappaException } from './ScrappaException';

/**
 * Exception thrown when HTTP requests fail
 */
export class ScrappaHttpException extends ScrappaException {
  constructor(
    message: string, 
    public readonly statusCode?: number,
    public readonly responseData?: any
  ) {
    super(message, 'HTTP_ERROR');
    this.name = 'ScrappaHttpException';
  }

  /**
   * Create an HTTP exception for client errors (4xx)
   */
  static clientError(statusCode: number, responseData?: any): ScrappaHttpException {
    return new ScrappaHttpException(
      `Client error occurred. Status code: ${statusCode}`,
      statusCode,
      responseData
    );
  }

  /**
   * Create an HTTP exception for server errors (5xx)
   */
  static serverError(statusCode: number, responseData?: any): ScrappaHttpException {
    return new ScrappaHttpException(
      `Server error occurred. Status code: ${statusCode}`,
      statusCode,
      responseData
    );
  }

  /**
   * Create an HTTP exception for timeout errors
   */
  static timeoutError(timeout: number): ScrappaHttpException {
    return new ScrappaHttpException(
      `Request timeout after ${timeout}ms`,
      undefined
    );
  }

  /**
   * Create an HTTP exception for network errors
   */
  static networkError(error: Error): ScrappaHttpException {
    return new ScrappaHttpException(
      `Network error: ${error.message}`,
      undefined
    );
  }
}
