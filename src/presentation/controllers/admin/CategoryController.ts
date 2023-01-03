import { HttpRequest, HttpResponse } from "@/presentation/protocols"
import { ok, serverError, badRequest, notFound, noContent } from "@/presentation/helpers";
import { CategoryService } from "@/services/admin/CategoryService";
import { NotFoundError } from "@/errors";

export class CategoryController {

    constructor(private readonly categoryService: CategoryService) { }

    async index(): Promise<HttpResponse> {
        try {
            const data = await this.categoryService.index()

            return ok(data);
        } catch (error: any) {
            return serverError(error)
        }
    }

    async store(httpRequest: HttpRequest): Promise<HttpResponse> {
        try {
            const data = await this.categoryService.store(httpRequest.body)

            return ok(data);
        } catch (error: any) {
            return serverError(error)
        }
    }

    async update(httpRequest: HttpRequest): Promise<HttpResponse> {
        try {
            const dataOrError = await this.categoryService.update(httpRequest.body, httpRequest.params)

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
            const dataOrError = await this.categoryService.show(httpRequest.params)

            if (dataOrError.isLeft()) 
                return notFound(dataOrError.value)

            return ok(dataOrError.value);
        } catch (error: any) {
            return serverError(error)
        }
    }
}