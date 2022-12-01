import { PrismaClientService } from "@/external/database/prisma";
import { AuthService } from "@/services/AuthService";
import { AuthController } from "@controllers/AuthController";

export const authControllerFactory = (): AuthController => {
    const authService = new AuthService(PrismaClientService);
    const authController: AuthController = new AuthController(authService);

    return authController;
}