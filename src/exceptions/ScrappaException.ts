/**
 * Base exception class for all Scrappa-related errors
 */
export class ScrappaException extends Error {
  public readonly code: string;

  constructor(message: string, code: string = 'SCRAPPA_ERROR') {
    super(message);
    this.name = 'ScrappaException';
    this.code = code;
    
    // Maintains proper stack trace for where our error was thrown (only available on V8)
    if (Error.captureStackTrace) {
      Error.captureStackTrace(this, ScrappaException);
    }
  }
}
