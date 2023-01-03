import { HttpRequest, HttpResponse } from "@/presentation/protocols"
import { ok, serverError, badRequest, notFound, noContent } from "@/presentation/helpers";
import { BusinessService } from "@/services/admin/BusinessService";
import { NotFoundError } from "@/errors";

export class BusinessController {

    constructor(private readonly businessService: BusinessService) { }

    async index(httpRequest: HttpRequest): Promise<HttpResponse> {
        try {
            const data = await this.businessService.index(httpRequest.query)

            return ok(data);
        } catch (error: any) {
            return serverError(error)
        }
    }

    async store(httpRequest: HttpRequest): Promise<HttpResponse> {
        try {
            const dataOrError = await this.businessService.store(httpRequest.body)

            if (dataOrError.isLeft()) {
                if (dataOrError.value instanceof NotFoundError) {
                    return notFound(dataOrError.value)
                } else {
                    return badRequest(dataOrError.value)
                }
            }

            return ok(dataOrError.value);
        } catch (error: any) {
            console.log('error', error)
            return serverError(error)
        }
    }

    async update(httpRequest: HttpRequest): Promise<HttpResponse> {
        try {
            const dataOrError = await this.businessService.update(httpRequest.body, httpRequest.params)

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

    async show(httpRequest: HttpRequest): Promise<HttpResponse> {
        try {
            const dataOrError = await this.businessService.show(httpRequest.params)

            if (dataOrError.isLeft()) 
                return notFound(dataOrError.value)
    
            return ok(dataOrError);
        } catch (error: any) {
            return serverError(error)
        }
    }

    async handleStatus(httpRequest: HttpRequest): Promise<HttpResponse> {
        try {
            const dataOrError = await this.businessService.handleStatus(httpRequest.params)

            if (dataOrError.isLeft()) 
                return notFound(dataOrError.value)

            return ok(dataOrError);
        } catch (error: any) {
            return serverError(error)
        }
    }
}