import { ISomErrorInfo, ISomErrorLogOpts } from '../../types';
import { HttpError } from './HttpError';

export class SomReportingError extends HttpError {
  constructor(error: Error, info?: ISomErrorInfo) {
    super(error, info);
  }
}
