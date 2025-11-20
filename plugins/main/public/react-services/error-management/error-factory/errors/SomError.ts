import { ISomError, ISomErrorInfo, ISomErrorLogOpts } from "../../types";


export default abstract class SomError extends Error {
    abstract logOptions: ISomErrorLogOpts;
    constructor(public error: Error, info?: ISomErrorInfo) {
        super(info?.message || error.message);
        const childrenName = this.constructor.name; // keep the children class name
        Object.setPrototypeOf(this, SomError.prototype); // Because we are extending built in class
        this.name = childrenName;
        this.stack = this.error.stack; // keep the stack trace from children
    }
}