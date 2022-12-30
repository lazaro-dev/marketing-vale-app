export class TokenExpiredError extends Error {
    constructor (msg: string = 'Token Expired Error') {
      super(msg);
      this.name = 'TokenExpiredError';
    }
  }