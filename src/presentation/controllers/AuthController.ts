import { HttpRequest, HttpResponse } from "@/presentation/protocols"
import { ok, serverError, badRequest, notFound, noContent } from "@/presentation/helpers";
import { AuthService } from "@/services/auth/AuthService";
import { NotFoundError } from "@/errors";

export class AuthController {

    constructor(private readonly authService: AuthService) { }

    async login(httpRequest: HttpRequest): Promise<HttpResponse> {

        try {
            const dataOrError = await this.authService.login(httpRequest.body)

            if (dataOrError.isLeft())
                return badRequest(dataOrError.value)

            return ok(dataOrError.value);
        } catch (error: any) {
            return serverError(error)
        }
    }

    async me(httpRequest: HttpRequest): Promise<HttpResponse> {
        const data = await this.authService.me(httpRequest.body);

        return ok(data)
    }

    async solicitResetPassword(httpRequest: HttpRequest): Promise<HttpResponse> {
        try {
            const dataOrError = await this.authService.solicitResetPassword(httpRequest.body);

            if (dataOrError.isLeft())
                return notFound(dataOrError.value)

            return ok(dataOrError.value);
        } catch (error: any) {
            return serverError(error)
        }
    }

    async resetPassword(httpRequest: HttpRequest): Promise<HttpResponse> {
        try {
            const dataOrError = await this.authService.resetPassword(httpRequest.body);

            if (dataOrError.isLeft()) {
                if (dataOrError.value instanceof NotFoundError) {
                    return notFound(dataOrError.value)
                } else {
                    return badRequest(dataOrError.value)
                }
            }

            return noContent();
        } catch (error: any) {
            return serverError(error)
        }
    }

    async register(httpRequest: HttpRequest): Promise<HttpResponse> {
        try {
            const dataOrError = await this.authService.register(httpRequest.body);

            if (dataOrError.isLeft()) {
                if (dataOrError.value instanceof NotFoundError) {
                    return notFound(dataOrError.value)
                } else {
                    return badRequest(dataOrError.value)
                }
            }

            return ok(dataOrError.value);
        } catch (error: any) {
            return serverError(error)
        }
    }

    async updateProfile(httpRequest: HttpRequest): Promise<HttpResponse> {
        try {
            const dataOrError = await this.authService.updateProfile(httpRequest.body);

            if (dataOrError.isLeft()) {
                if (dataOrError.value instanceof NotFoundError) {
                    return notFound(dataOrError.value)
                } else {
                    return badRequest(dataOrError.value)
                }
            }

            return ok(dataOrError.value);
        } catch (error: any) {
            return serverError(error)
        }
    }
}