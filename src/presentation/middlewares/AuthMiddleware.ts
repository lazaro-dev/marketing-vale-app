import { Middleware, HttpResponse } from '@/presentation/protocols'
import { unauthorized, ok } from '@/presentation/helpers'
import { UnauthorizedError } from '@/errors'
import { verify } from 'jsonwebtoken'

export class AuthMiddleware implements Middleware {
    async handle(request: Request): Promise<HttpResponse> {
        try {
            const { accessToken } = request;

            if (accessToken) {
                const { sub: userId } = verify(accessToken, process.env.PRIVATE_KEY ?? '');

                return ok({ authUserId: userId })
            }

            return unauthorized(new UnauthorizedError('Não autorizado'));
        } catch (error: any) {
            return unauthorized(new UnauthorizedError('Token Inválido'));
        }
    }
}

type Request = {
    accessToken?: string
}