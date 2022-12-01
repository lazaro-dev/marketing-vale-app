export class NotFoundError extends Error {
    constructor (msg: string = 'Not Found Error') {
      super(msg);
      this.name = 'NotFoundError';
    }
  }