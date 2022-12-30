export class TokenNotMatchError extends Error {
    constructor(msg: string = 'Token Not Match Error') {
        super(msg);
        this.name = 'TokenNotMatchError';
    }
}