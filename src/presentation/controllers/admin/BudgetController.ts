import { HttpRequest, HttpResponse } from "@/presentation/protocols"
import { ok, serverError, badRequest, notFound } from "@/presentation/helpers";
import { BudgetService } from "@/services/admin/BudgetService";
import { NotFoundError } from "@/errors";

export class BudgetController {

    constructor(private readonly budgetService: BudgetService) { }

    async index(httpRequest: HttpRequest): Promise<HttpResponse> {
        try {
            const data = await this.budgetService.index(httpRequest.params)

            return ok(data);
        } catch (error: any) {
            return serverError(error)
        }
    }

    async store(httpRequest: HttpRequest): Promise<HttpResponse> {
        try {
            const dataOrError = await this.budgetService.store(httpRequest.body, httpRequest.params)

            if (dataOrError.isLeft()) {
                return badRequest(dataOrError.value)
            }

            return ok(dataOrError.value);
        } catch (error: any) {
            return serverError(error)
        }
    }

    async update(httpRequest: HttpRequest): Promise<HttpResponse> {
        try {
            const dataOrError = await this.budgetService.update(httpRequest.body, httpRequest.params)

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
            const dataOrError = await this.budgetService.show(httpRequest.params)

            if (dataOrError.isLeft())
                return notFound(dataOrError.value)

            return ok(dataOrError.value);
        } catch (error: any) {
            return serverError(error)
        }
    }
}