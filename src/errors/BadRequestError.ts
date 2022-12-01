export class BadRequestError extends Error {
    constructor (msg: string = 'Bad Request Error') {
      super(msg);
      this.name = 'BadRequestError';
    }
  }