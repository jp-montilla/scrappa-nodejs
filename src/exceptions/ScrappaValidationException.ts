import { ScrappaException } from './ScrappaException';

/**
 * Exception thrown when validation fails (missing required parameters, etc.)
 */
export class ScrappaValidationException extends ScrappaException {
  constructor(message: string, public readonly parameter?: string) {
    super(message, 'VALIDATION_ERROR');
    this.name = 'ScrappaValidationException';
  }

  /**
   * Create a validation exception for a missing required parameter
   */
  static missingParameter(param: string): ScrappaValidationException {
    return new ScrappaValidationException(`The parameter [${param}] is required.`, param);
  }

  /**
   * Create a validation exception for an invalid parameter value
   */
  static invalidParameter(param: string, value: any, reason?: string): ScrappaValidationException {
    const message = reason 
      ? `The parameter [${param}] has an invalid value [${value}]. ${reason}`
      : `The parameter [${param}] has an invalid value [${value}].`;
    return new ScrappaValidationException(message, param);
  }
}
