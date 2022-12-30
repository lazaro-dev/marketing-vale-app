import { PrismaClientService } from "@/external/database/prismaClient";
import { AuthService } from "@/services/auth/AuthService";
import { AuthController } from "@controllers/AuthController";
import { EmailService } from "@external/mail/EmailService";
import { NodemailerEmailService } from "@external/mail/MailNodemailerProvider";

export const authControllerFactory = (): AuthController => {
    const emailService: EmailService = new NodemailerEmailService();
    const authService = new AuthService(PrismaClientService, emailService);
    const authController: AuthController = new AuthController(authService);

    return authController;
}