import { AuthService } from '@/services/auth/AuthService';
import { assertType, expect, test } from 'vitest';
import { prismaMock } from '@/../tests/unit/singleton';
import { PasswordReset, User } from '@prisma/client';
import { EmailService } from '@external/mail/EmailService';
import { TransportOptions } from '@external/mail/TransportOptions';
// import crypto from 'node:crypto';

class MailServiceStub implements EmailService {
    async send(info: TransportOptions): Promise<void> {
        //ok
    }
}

test('Should solicit reset password correctly', async () => {
    const userValid: User = {
        id: 'aaaaa',
        email: 'teste@admin.com',
        username: 'teste',
        isActive: true,
        firstName: 'teste',
        lastName: '',
        password: '',
        documentId: '',
        paymentGatewayDataId: '',
        emailVerifiedAt: null,
        createdAt: new Date,
        updateAt: new Date
    };
    const passwordResetValid: PasswordReset = {
        id: 'aaa',
        email: 'teste@admin.com',
        token: 'token valid',
        expires: new Date,
        createdAt: new Date,
    }
    const mailServiceStub: MailServiceStub = new MailServiceStub();
    const authService: AuthService = new AuthService(prismaMock, mailServiceStub);

    prismaMock.user.findFirst.mockResolvedValue(userValid);
    prismaMock.passwordReset.create.mockResolvedValue(passwordResetValid);


    const requestValid = {
        email: 'teste@admin.com'
    }
    const result: String = (await authService.solicitResetPassword(requestValid)).value as unknown as String;

    assertType<String>(result)
});