export class MailServiceError extends Error {
    constructor (msg: string = 'Mail service error.') {
      super(msg)
      this.name = 'MailServiceError'
    }
  }