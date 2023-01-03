import { PrismaClientService } from "@/external/database/prismaClient";
import { CategoryService } from "@/services/admin/CategoryService";
import { CategoryController } from "@controllers/admin/CategoryController";

export const categoryControllerFactory = (): CategoryController => {
    const categoryService = new CategoryService(PrismaClientService);
    const categoryController: CategoryController = new CategoryController(categoryService);

    return categoryController;
}