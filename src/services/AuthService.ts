import { BadRequestError, NotFoundError } from "@/errors";
import { PrismaClient, User } from "@prisma/client";
import { Either, left, right } from "@shared/either";
import { compare } from "bcrypt";
import { sign } from "jsonwebtoken";

export class AuthService {
    constructor(private readonly prisma: PrismaClient) { }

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

        const expiresInSeconds = 86400;
        const privateKey = process.env.PRIVATE_KEY ?? '';
        const token = sign({}, privateKey, {
            subject: user.id,
            expiresIn: expiresInSeconds,
        });

        return right({ token, expiresInSeconds });
    }

    async me({ userId }: RequestMe): Promise<User | null> {
        const user: User | null = await this.prisma.user.findFirst({
            where: { id: userId }
        })
        console.log('user', user)
        return user;
    }
}

type ResponseLogin = Either<BadRequestError, Token>

type RequestLogin = {
    email: string
    password: string
}

type Token = {
    token: string,
    expiresInSeconds: number,
}

type RequestMe = {
    userId: string;
};