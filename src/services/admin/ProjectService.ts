import { BadRequestError, NotFoundError } from "@/errors";
import { PaginationData, PaginationFactory } from "@/presentation/helpers";
import { PrismaClient, Project, ProjectStatus } from "@prisma/client";
import { Either, left, right } from "@shared/index";

export class ProjectService {
    constructor(private readonly prisma: PrismaClient) { }

    async index({ page, per_page }: QueryPagination): Promise<PaginationData> {
        const project: Project[] = await this.prisma.project.findMany({
            include: {
                budgets: true
            },
            ...PaginationFactory.query(page, per_page),
        })

        return PaginationFactory.build(project);
    }

    async show({ projectId }: ParamProjectID): Promise<ResponseShow> {
        const project = await this.prisma.project.findFirst({
            where: { id: projectId },
            include: {
                budgets: true,
                payments: true,
                categoryProject: {
                    include: {
                        categories: true
                    }
                }
            },
        })

        if (!project) {
            return left(new NotFoundError('Projeto não encontrado'));
        }

        return right(project)
    }

    async store(request: RequestStoreProject): Promise<ResponseStore> {
        const projectExistName: number = await this.prisma.project.count({
            where: { name: request.name },
        })

        if (projectExistName > 0) {
            return left(new BadRequestError('Já existe um projeto com esse nome'));
        }

        const categories = request?.categories?.map(catID => ({ categoryId: catID })) || [];

        const transactionProject = await this.prisma.$transaction(async (tx) => {

            return await tx.project.create({
                data: {
                    name: request?.name,
                    desc: request?.desc,
                    status: request?.status ?? ProjectStatus.OPEN,
                    categoryProject: {
                        createMany: {
                            data: categories
                        }
                    }
                }
            })
        })

        return right(transactionProject);
    }

    async update(request: RequestUpdateProject, params: ParamProjectID): Promise<ResponseUpdate> {
        const projectExist: number = await this.prisma.project.count({
            where: { id: params.projectId },
        })

        if (projectExist == 0) {
            return left(new NotFoundError('Projeto não encontrado'));
        }

        const projectExistName: number = await this.prisma.project.count({
            where: {
                name: request.name,
                id: {
                    not: params.projectId
                }
            },
        })

        if (projectExistName) {
            return left(new BadRequestError('Já existe um projeto com esse nome'));
        }

        const categories = request?.categories?.map(catID => ({ categoryId: catID })) || [];

        const transactionProject = await this.prisma.$transaction(async (tx) => {

            if(categories.length > 0){
                await tx.project.update({
                    where: {
                        id: params.projectId
                    },
                    data: {
                        categoryProject: {
                            deleteMany: {}
                        }
                    }
                });
            }


            return await this.prisma.project.update({
                where: {
                    id: params.projectId
                },
                data: {
                    name: request?.name,
                    desc: request?.desc,
                    status: request.status,
                    categoryProject: {
                        createMany: {
                            data: [
                                ...categories
                            ]
                        }
                    }
                }
            })
        })

        return right(transactionProject);
    }

}

type ResponseShow = Either<NotFoundError, any>
type ResponseStore = Either<BadRequestError, Project>
type ResponseUpdate = Either<NotFoundError | BadRequestError, Project>

type QueryPagination = {
    per_page: number;
    page: number;
}

type RequestStoreProject = {
    name: string
    status?: ProjectStatus
    desc: string
    categories?: Array<string>
}

type RequestUpdateProject = {
    name: string
    status: ProjectStatus
    desc: string
    categories?: Array<string>
}

type ParamProjectID = {
    projectId: string;
}
