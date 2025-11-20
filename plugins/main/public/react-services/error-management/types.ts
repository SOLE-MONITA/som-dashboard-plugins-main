import { UIErrorLog } from '../error-orchestrator/types';

export interface ISomErrorLogOpts extends Omit<UIErrorLog,'context'> {}
export interface IErrorOpts {
  error: Error;
  message: string;
  code?: number;
}

export interface ISomError extends Error, IErrorOpts {
  error: Error;
  message: string;
  code?: number;
  logOptions: ISomErrorLogOpts;
}

export interface ISomErrorConstructor {
  new (error: Error, info: ISomErrorInfo): ISomError;
}

export interface ISomErrorInfo {
  message: string;
  code?: number;
}
