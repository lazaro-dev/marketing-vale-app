import { HttpRequest, HttpResponse } from "@/presentation/protocols"
import { ok, serverError, badRequest, notFound } from "@/presentation/helpers";
import { ProjectService } from "@/services/admin/ProjectService";
import { NotFoundError } from "@/errors";

export class ProjectController {

    constructor(private readonly projectService: ProjectService) { }

    async index(httpRequest: HttpRequest): Promise<HttpResponse> {
        try {
            const data = await this.projectService.index(httpRequest.query)

            return ok(data);
        } catch (error: any) {
            return serverError(error)
        }
    }

    async store(httpRequest: HttpRequest): Promise<HttpResponse> {
        try {
            const dataOrError = await this.projectService.store(httpRequest.body)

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
            const dataOrError = await this.projectService.update(httpRequest.body, httpRequest.params)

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
            const dataOrError = await this.projectService.show(httpRequest.params)

            if (dataOrError.isLeft())
                return notFound(dataOrError.value)

            return ok(dataOrError.value);
        } catch (error: any) {
            return serverError(error)
        }
    }
}