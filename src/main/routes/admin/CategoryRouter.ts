import { adaptMiddleware } from "@/main/adapters/ExpressMiddleware";
import { adaptRoute } from "@/main/adapters/ExpressRoute";
import { categoryControllerFactory } from "@/main/factories/CategoryControllerFactory";
import { StoreCategoryValidator, UpdateCategoryValidator } from "@/presentation/validators";
import { CategoryController } from "@controllers/admin/CategoryController";
import { ZodValidatorMiddleware } from "@middleware/ZodValidatorMiddleware";
import * as express from "express";

const CategoryRouter = express.Router();
const categoryController: CategoryController = categoryControllerFactory();

CategoryRouter.get('/', adaptRoute(categoryController, 'index'))
CategoryRouter.post('/', adaptMiddleware(new ZodValidatorMiddleware(StoreCategoryValidator)), adaptRoute(categoryController, 'store'))
CategoryRouter.get('/:categoryId', adaptRoute(categoryController, 'show'))
CategoryRouter.put('/:categoryId', adaptMiddleware(new ZodValidatorMiddleware(UpdateCategoryValidator)), adaptRoute(categoryController, 'update'))

export default CategoryRouter;