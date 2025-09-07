// utils/expressError.js
class ExpressError extends Error {
  constructor(message = 'Something went wrong', statusCode = 500) {
    super(message);            // set Error.message properly
    this.name = this.constructor.name;
    this.statusCode = statusCode;
    Error.captureStackTrace?.(this, this.constructor); // optional but nice
  }
}

module.exports = ExpressError;
