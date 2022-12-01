import { adaptMiddleware } from "@/main/adapters/ExpressMiddleware";
import { adaptRoute } from "@/main/adapters/ExpressRoute";
import { authControllerFactory } from "@/main/factories/AuthControllerFactory";
import { AuthController } from "@controllers/AuthController";
import { AuthMiddleware } from "@middleware/AuthMiddleware";
import * as express from "express";

const AuthRouter = express.Router();
const authController: AuthController = authControllerFactory();

AuthRouter.post('/login', adaptRoute(authController, 'login'))

AuthRouter.get('/me', adaptMiddleware(new AuthMiddleware()), adaptRoute(authController, 'me'))

export default AuthRouter;