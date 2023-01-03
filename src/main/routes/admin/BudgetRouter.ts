import { adaptMiddleware } from "@/main/adapters/ExpressMiddleware";
import { adaptRoute } from "@/main/adapters/ExpressRoute";
import { budgetControllerFactory } from "@/main/factories/BudgetControllerFactory";
import { UpdateBudgetValidator } from "@/presentation/validators";
import { BudgetController } from "@controllers/admin/BudgetController";
import { ZodValidatorMiddleware } from "@middleware/ZodValidatorMiddleware";
import * as express from "express";

const BudgetRouter = express.Router();
const budgetController: BudgetController = budgetControllerFactory();

BudgetRouter.get('/:budgetId', adaptRoute(budgetController, 'show'))
BudgetRouter.put('/:budgetId', adaptMiddleware(new ZodValidatorMiddleware(UpdateBudgetValidator)), adaptRoute(budgetController, 'update'))

export default BudgetRouter;