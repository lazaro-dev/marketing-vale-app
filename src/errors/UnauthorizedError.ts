export class UnauthorizedError extends Error {
    constructor (msg: string = 'Unauthorized') {
      super(msg)
      this.name = 'UnauthorizedError'
    }
  }