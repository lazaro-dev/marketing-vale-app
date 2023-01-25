import { verify } from 'jsonwebtoken'

export class TokenHelper {
    static getUserId(accessToken: string): string | (() => string) | undefined {
        const { sub: userId } = verify(accessToken, process.env.PRIVATE_KEY ?? '');

        return userId
    }
}