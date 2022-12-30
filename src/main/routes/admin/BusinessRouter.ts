import { adaptMiddleware } from "@/main/adapters/ExpressMiddleware";
import { adaptRoute } from "@/main/adapters/ExpressRoute";
import { businessControllerFactory } from "@/main/factories/BusinessControllerFactory";
import { StoreBusinessValidator, UpdateBusinessValidator } from "@/presentation/validators";
import { BusinessController } from "@controllers/admin/BusinessController";
import { ZodValidatorMiddleware } from "@middleware/ZodValidatorMiddleware";
import * as express from "express";

const BusinessRouter = express.Router();
const businessController: BusinessController = businessControllerFactory();

BusinessRouter.get('/', adaptRoute(businessController, 'index'))
BusinessRouter.post('/', adaptMiddleware(new ZodValidatorMiddleware(StoreBusinessValidator)), adaptRoute(businessController, 'store'))
BusinessRouter.get('/:businessId', adaptRoute(businessController, 'show'))
BusinessRouter.put('/:businessId', adaptMiddleware(new ZodValidatorMiddleware(UpdateBusinessValidator)), adaptRoute(businessController, 'update'))
BusinessRouter.put('/:businessId/handle-status', adaptRoute(businessController, 'handleStatus'))

export default BusinessRouter;