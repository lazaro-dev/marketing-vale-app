import { BadRequestError, NotFoundError } from "@/errors";
import { Category, PrismaClient } from "@prisma/client";
import { Either, left, right } from "@shared/index";

export class CategoryService {
    constructor(private readonly prisma: PrismaClient) { }

    async index(): Promise<Category[]> {
        const category: Category[] = await this.prisma.category.findMany()

        return category;
    }

    async show({ categoryId }: ParamCategoryID): Promise<ResponseShow> {
        const category = await this.prisma.category.findFirst({
            where: { id: categoryId },
        })

        if (!category) {
            return left(new NotFoundError('Categoria não encontrada'));
        }

        return right(category)
    }

    async store(request: RequestStoreCategory): Promise<Category> {
        const categoryCreate: Category = await this.prisma.category.create({
            data: {
                name: request.name,
                desc: request.desc,
            }
        })

        return categoryCreate;
    }

    async update(request: RequestUpdateCategory, params: ParamCategoryID): Promise<ResponseUpdate> {
        const categoryExist: number = await this.prisma.category.count({
            where: { id: params.categoryId },
        })

        if (categoryExist == 0) {
            return left(new NotFoundError('Categoria não encontrada'));
        }

        const category = await this.prisma.category.update({
            where: {
                id: params.categoryId
            },
            data: {
                name: request.name,
                desc: request.desc,
            }
        })

        return right(category);
    }

}

type ResponseShow = Either<NotFoundError, Category>
type ResponseUpdate = Either<NotFoundError | BadRequestError, Category>

type RequestStoreCategory = {
    name: string
    desc: string
}

type RequestUpdateCategory = {
    name: string
    desc: string
}

type ParamCategoryID = {
    categoryId: string;
}
