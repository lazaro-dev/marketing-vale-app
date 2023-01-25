import { BadRequestError, NotFoundError, TokenExpiredError, TokenNotMatchError } from "@/errors";
import { PasswordReset, PaymentGateway, PrismaClient, User } from "@prisma/client";
import { Either, left, right } from "@/shared";
import { compare, hash } from "bcrypt";
import { sign } from "jsonwebtoken";
import { EmailService } from "@external/mail/EmailService";
import { TransportOptions } from "@external/mail/TransportOptions";
import { templateEmail } from "./TemplateEmail";
import moment from "moment";
import { OmitResource } from "@/presentation/resources/OmitResource";

export class AuthService {
    constructor(private readonly prisma: PrismaClient, private readonly emailService: EmailService) { }

    async login(request: RequestLogin): Promise<ResponseLogin> {

        const { email, password } = request;
        const user: User | null = await this.prisma.user.findFirst({
            where: { email }
        })

        if (!user) {
            return left(new BadRequestError('Usuário ou senha incorreta'));
        }

        const passwordMatch: boolean = await compare(password, user.password);

        if (!passwordMatch) {
            return left(new BadRequestError('Usuário ou senha incorreta'));
        }

        const tokenData = this.makeToken(user.id)

        return right(tokenData);
    }

    private makeToken(userId: string) {
        const expiresInSeconds = 86400;
        const privateKey = process.env.PRIVATE_KEY ?? '';
        const token = sign({}, privateKey, {
            subject: userId,
            expiresIn: expiresInSeconds,
        })

        return { token, expiresInSeconds }
    }

    async me({ authUserId }: RequestMe): Promise<Omit<User, "password"> | null> {
        const user: User | null = await this.prisma.user.findFirst({
            where: { id: authUserId },
            include: {
                document: true,
                telephoneUser: {
                    include: {
                        telephones: true
                    }
                }
            }
        })

        return OmitResource.excludeField(user, ['password']);
    }

    async solicitResetPassword({ email }: RequestSolicitResetPassword): Promise<ResponseSolicitResetPassword> {
        const user: User | null = await this.prisma.user.findFirst({
            where: { email: email }
        })

        if (!user) {
            return left(new BadRequestError('Email não cadastrado'));
        }

        const token = await hash(user.email, 6)
        const now = new Date();
        now.setHours(now.getHours() + 1);

        const passwordReset: PasswordReset | null = await this.prisma.passwordReset.findFirst({
            where: { email: email }
        })

        if (!passwordReset) {
            await this.prisma.passwordReset.create({
                data: {
                    email: email,
                    token: token,
                    expires: now
                }
            })
        } else {
            await this.prisma.passwordReset.update({
                where: {
                    id: passwordReset?.id
                },
                data: {
                    token: token,
                    expires: now
                }
            })
        }

        const link: String = process.env.LINK_RESET_PASSWORD + `\\${token}\\${email}`;
        const dataOptions: TransportOptions = {
            host: process.env.SMTP_HOST ?? '',
            port: parseInt(process.env.SMTP_PORT ?? '0'),
            username: process.env.SMTP_USERNAME ?? '',
            password: process.env.SMTP_PASSWORD ?? '',
            from: process.env.DEFAULT_FROM_EMAIL ?? '',
            to: user.email,
            subject: 'Solicitação de recuperação de senha',
            html: templateEmail(user, link)
        };
        await this.emailService.send(dataOptions);

        return right('Um link para atualização de senha foi enviado ao seu email');
    }

    async resetPassword({ token: tokenProvided, email, password }: RequestResetPassword): Promise<ResponseResetPassword> {

        const user = await this.prisma.user.findFirst({
            where: { email: email },
            select: {
                id: true,
                email: true
            }
        })

        if (!user) {
            return left(new NotFoundError('Email não cadastrado'));
        }

        const passwordReset = await this.prisma.passwordReset.findFirst({
            where: { email: email }
        })

        if (!passwordReset || tokenProvided !== passwordReset.token)
            return left(new TokenNotMatchError('Token invalido'))

        // const tokenExpired = moment().subtract(1, 'hours').isAfter(passwordReset.createdAt)
        const tokenExpired = moment().isAfter(passwordReset.expires)

        if (tokenExpired)
            return left(new TokenExpiredError('Token Expirado'))

        const updateUser = this.prisma.user.update({
            where: {
                email: email,
            },
            data: {
                password: await hash(password, 8),
            },
        })

        const deletePasswordReset = this.prisma.passwordReset.delete({
            where: { id: passwordReset.id }
        })

        await this.prisma.$transaction([updateUser, deletePasswordReset]);

        return right(user);
    }

    async register(request: RequestRegister): Promise<ResponseRegister> {
        const { email, password, firstName, lastName, username, paymentGatewayData, document, telephones } = request;

        const userEmailValid: User | null = await this.prisma.user.findFirst({
            where: { email }
        })

        if (userEmailValid) {
            return left(new BadRequestError('Email já cadastrado'));
        }

        const userUsernameValid: User | null = await this.prisma.user.findFirst({
            where: { username }
        })

        if (userUsernameValid) {
            return left(new BadRequestError('Usuário já cadastrado'));
        }

        const paymentGateway: PaymentGateway | null = await this.prisma.paymentGateway.findFirst({
            where: { id: paymentGatewayData.paymentGatewayId }
        })

        if (!paymentGateway) {
            return left(new NotFoundError('Gateway de pagamento não encontrado'));
        }

        const transactionUser = await this.prisma.$transaction(async (tx) => {
            const documentCreate = await tx.document.create({
                data: document
            })

            const paymentGatewayDataCreate = await tx.paymentGatewayData.create({
                data: {
                    authData: JSON.stringify(paymentGatewayData?.authData ?? {}),
                    paymentGatewayId: paymentGatewayData.paymentGatewayId
                }
            })

            return await tx.user.create({
                data: {
                    firstName: firstName,
                    lastName: lastName,
                    username: username,
                    email: email,
                    password: await hash(password, 8),
                    isActive: true,
                    documentId: documentCreate.id,
                    paymentGatewayDataId: paymentGatewayDataCreate.id,
                    telephoneUser: {
                        create: telephones.map(tel => (
                            {
                                telephones: {
                                    create: {
                                        number: tel.number,
                                        isMain: tel.isMain,
                                    }
                                }
                            }
                        ))
                    }
                }
            })
        })

        const tokenData = this.makeToken(transactionUser.id)

        return right({
            data: OmitResource.excludeField(transactionUser, ['password']),
            login: tokenData
        });
    }

    async updateProfile(request: RequestUpdateProfile): Promise<ResponseUpdateProfile> {
        const emailValid: number = await this.prisma.user.count({
            where: {
                email: request.email,
                id: {
                    notIn: request.authUserId
                }
            }
        })

        if (emailValid > 0) {
            return left(new BadRequestError('Email já cadastrado para outro usuário'));
        }

        const usernameValid: number = await this.prisma.user.count({
            where: {
                username: request.username,
                id: {
                    notIn: request.authUserId
                }
            }
        })

        if (usernameValid > 0) {
            return left(new BadRequestError('Usuário já cadastrado'));
        }

        const user = await this.prisma.user.findUnique({
            where: { id: request.authUserId },
            include: {
                telephoneUser: {
                    include: {
                        telephones: true
                    }
                },
            }
        })

        if (!user) {
            return left(new NotFoundError('Usuário não encontrado'));
        }

        const transactionUser = await this.prisma.$transaction(async (tx) => {

            await tx.user.update({
                where: {
                    id: request.authUserId
                },
                data: {
                    telephoneUser: {
                        deleteMany: {}
                    }
                }
            });

            await tx.telephone.deleteMany({
                where: {
                    id: {
                        in: user.telephoneUser?.map(tel => tel.telephoneId)
                    }
                }
            });

            return await tx.user.update({
                where: {
                    id: request.authUserId
                },
                data: {
                    email: request.email,
                    firstName: request.firstName,
                    lastName: request.lastName,
                    username: request.username,
                    document: {
                        update: {
                            name: request.document.name,
                            value: request.document.value
                        }
                    },
                    telephoneUser: {
                        create: request.telephones.map(tel => (
                            {
                                telephones: {
                                    create: {
                                        number: tel.number,
                                        isMain: tel.isMain,
                                    }
                                }
                            }
                        ))
                    }
                }
            })
        })

        return right(OmitResource.excludeField(transactionUser, ['password']));

    }
}

type ResponseLogin = Either<BadRequestError, Token>
type ResponseSolicitResetPassword = Either<NotFoundError, String>
type ResponseResetPassword = Either<NotFoundError | TokenNotMatchError | TokenExpiredError, any>
type ResponseRegister = Either<BadRequestError | NotFoundError, any>
type ResponseUpdateProfile = Either<BadRequestError | NotFoundError, Omit<User, "password"> | null>

type RequestLogin = {
    email: string
    password: string
}

type Token = {
    token: string,
    expiresInSeconds: number,
}

type RequestMe = {
    authUserId: string;
};

type RequestSolicitResetPassword = {
    email: string;
};

type RequestResetPassword = {
    token: string;
    email: string;
    password: string;
};

type RequestRegister = {
    email: string;
    password: string;
    firstName: string;
    lastName: string;
    username: string;
    paymentGatewayData: {
        authData?: JSON;
        paymentGatewayId: string;
    },
    document: {
        name: string;
        value: string;
    },
    telephones: Array<{
        number: string;
        isMain: boolean;
    }>,
};

type RequestUpdateProfile = {
    email: string;
    password: string;
    firstName: string;
    lastName: string;
    username: string;
    authUserId: string;
    paymentGatewayData: {
        authData?: JSON;
        paymentGatewayId: string;
    },
    document: {
        name: string;
        value: string;
    },
    telephones: Array<{
        number: string;
        isMain: boolean;
    }>,
};