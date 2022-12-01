import { HttpRequest, HttpResponse } from "@/presentation/protocols"
import { ok, serverError, badRequest, notFound } from "@/presentation/helpers";
import { AuthService } from "@/services/AuthService";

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
}