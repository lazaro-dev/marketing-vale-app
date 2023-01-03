import { adaptMiddleware } from "@/main/adapters/ExpressMiddleware";
import { adaptRoute } from "@/main/adapters/ExpressRoute";
import { budgetControllerFactory } from "@/main/factories/BudgetControllerFactory";
import { projectControllerFactory } from "@/main/factories/ProjectControllerFactory";
import { StoreBudgetValidator, StoreProjectValidator, UpdateProjectValidator } from "@/presentation/validators";
import { BudgetController } from "@controllers/admin/BudgetController";
import { ProjectController } from "@controllers/admin/ProjectController";
import { ZodValidatorMiddleware } from "@middleware/ZodValidatorMiddleware";
import * as express from "express";

const ProjectRouter = express.Router();
const projectController: ProjectController = projectControllerFactory();
const budgetController: BudgetController = budgetControllerFactory();

ProjectRouter.get('/', adaptRoute(projectController, 'index'))
ProjectRouter.post('/', adaptMiddleware(new ZodValidatorMiddleware(StoreProjectValidator)), adaptRoute(projectController, 'store'))
ProjectRouter.get('/:projectId', adaptRoute(projectController, 'show'))
ProjectRouter.put('/:projectId', adaptMiddleware(new ZodValidatorMiddleware(UpdateProjectValidator)), adaptRoute(projectController, 'update'))

ProjectRouter.get('/:projectId/budgets', adaptRoute(budgetController, 'index'))
ProjectRouter.post('/:projectId/budgets', adaptMiddleware(new ZodValidatorMiddleware(StoreBudgetValidator)), adaptRoute(budgetController, 'store'))

export default ProjectRouter;