export class UnprocessableEntityError extends Error {
  messageObj: any;

  constructor(msg: any = 'Unprocessable Entity Error') {
    super(msg);
    this.name = 'UnprocessableEntityError';
    this.messageObj = msg;
  }
}