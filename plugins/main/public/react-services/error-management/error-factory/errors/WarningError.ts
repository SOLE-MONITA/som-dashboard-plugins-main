import { ISomErrorInfo, ISomErrorLogOpts } from '../../types';
import SomError from './SomError';

export class WarningError extends SomError {
  logOptions: ISomErrorLogOpts;
  constructor(error: Error, info?: ISomErrorInfo) {
    super(error, info);
    Object.setPrototypeOf(this, WarningError.prototype);
    this.logOptions = {
      error: {
        message: `[${this.constructor.name}]: ${error.message}`,
        title: `An warning has occurred`,
        error: error,
      },
      level: 'WARNING',
      severity: 'BUSINESS',
      display: true,
      store: false,
    };
  }
}
