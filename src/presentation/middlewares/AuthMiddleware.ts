import { Middleware, HttpResponse } from '@/presentation/protocols'
import { unauthorized, ok, TokenHelper } from '@/presentation/helpers'
import { UnauthorizedError } from '@/errors'

export class AuthMiddleware implements Middleware {
    async handle(request: Request): Promise<HttpResponse> {
        try {
            const { accessToken } = request;

            if (accessToken) {
                const userId = TokenHelper.getUserId(accessToken);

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