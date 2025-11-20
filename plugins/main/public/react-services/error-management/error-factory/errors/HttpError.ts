import { ISomErrorInfo, ISomErrorLogOpts } from '../../types';
import SomError from './SomError';

export class HttpError extends SomError {
  logOptions: ISomErrorLogOpts;
  constructor(error: Error, info?: ISomErrorInfo) {
    super(error, info);
    this.logOptions = {
      error: {
        message: `[${this.constructor.name}]: ${error.message}`,
        title: `An error has occurred`,
        error: error,
      },
      level: 'ERROR',
      severity: 'BUSINESS',
      display: true,
      store: false,
    };
  }
}