import { BadRequestError, NotFoundError } from "@/errors";
import { Budget, PrismaClient, Project } from "@prisma/client";
import { Either, left, right } from "@shared/index";

export class BudgetService {
    constructor(private readonly prisma: PrismaClient) { }

    async index({ projectId }: ParamProjectID): Promise<Budget[]> {
        const budgets: Budget[] = await this.prisma.budget.findMany({
            where: {
                projectId
            }
        })

        return budgets;
    }

    async show({ budgetId }: ParamBudgetID): Promise<ResponseShow> {
        const budget = await this.prisma.budget.findFirst({
            where: { id: budgetId },
            include: {
                project: true
            }
        })

        if (!budget) {
            return left(new NotFoundError('Orçamento não encontrado'));
        }

        return right(budget)
    }

    async store(request: RequestStoreBudget, { projectId }: ParamProjectID): Promise<ResponseStore> {
        const budgetExistName: number = await this.prisma.budget.count({
            where: { name: request.name },
        })

        if (budgetExistName > 0) {
            return left(new BadRequestError('Já existe um orçamento com esse nome'));
        }

        const budgetCreate: Budget = await this.prisma.budget.create({
            data: {
                name: request?.name,
                desc: request?.desc,
                value: request?.value,
                projectId: projectId,
            }
        })

        return right(budgetCreate);
    }

    async update(request: RequestUpdateBudget, params: ParamBudgetID): Promise<ResponseUpdate> {
        const budgetExist: number = await this.prisma.budget.count({
            where: { id: params.budgetId },
        })

        if (budgetExist == 0) {
            return left(new NotFoundError('Orçamento não encontrado'));
        }

        const budgetExistName: number = await this.prisma.budget.count({
            where: {
                name: request.name,
                id: {
                    not: params.budgetId
                }
            },
        })

        if (budgetExistName) {
            return left(new BadRequestError('Já existe um orçamento com esse nome'));
        }

        const budget = await this.prisma.budget.update({
            where: {
                id: params.budgetId
            },
            data: {
                name: request?.name,
                desc: request?.desc,
                value: request?.value,
            }
        })

        return right(budget);
    }

}

type ResponseShow = Either<NotFoundError, Budget>
type ResponseStore = Either<BadRequestError, Budget>
type ResponseUpdate = Either<NotFoundError | BadRequestError, Budget>

type RequestStoreBudget = {
    name: string
    value: number
    desc: string
}

type RequestUpdateBudget = {
    name: string
    value: number
    desc: string
}

type ParamBudgetID = {
    budgetId: string;
}

type ParamProjectID = {
    projectId: string;
}
