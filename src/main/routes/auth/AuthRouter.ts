import {
    LoginValidator, RegisterValidator, ResetPasswordValidator,
    SolicitResetPasswordValidator, UpdateProfileValidator
} from "@/presentation/validators";
import { adaptMiddleware } from "@/main/adapters/ExpressMiddleware";
import { adaptRoute } from "@/main/adapters/ExpressRoute";
import { authControllerFactory } from "@/main/factories/AuthControllerFactory";
import { AuthController } from "@controllers/AuthController";
import { AuthMiddleware } from "@middleware/AuthMiddleware";
import { ZodValidatorMiddleware } from "@middleware/ZodValidatorMiddleware";
import * as express from "express";

const AuthRouter = express.Router();
const authController: AuthController = authControllerFactory();

AuthRouter.post(
    '/register',
    adaptMiddleware(new ZodValidatorMiddleware(RegisterValidator)),
    adaptRoute(authController, 'register')
)

AuthRouter.post(
    '/login',
    adaptMiddleware(new ZodValidatorMiddleware(LoginValidator)),
    adaptRoute(authController, 'login')
)

AuthRouter.get('/me', adaptMiddleware(new AuthMiddleware()), adaptRoute(authController, 'me'))

AuthRouter.post(
    '/solicit-reset-password',
    adaptMiddleware(new ZodValidatorMiddleware(SolicitResetPasswordValidator)),
    adaptRoute(authController, 'solicitResetPassword')
)

AuthRouter.post(
    '/reset-password',
    adaptMiddleware(new ZodValidatorMiddleware(ResetPasswordValidator)),
    adaptRoute(authController, 'resetPassword')
)

AuthRouter.post(
    '/update-profile',
    [
        adaptMiddleware(new AuthMiddleware()),
        adaptMiddleware(new ZodValidatorMiddleware(UpdateProfileValidator)),
    ],
    adaptRoute(authController, 'updateProfile')
)

export default AuthRouter;