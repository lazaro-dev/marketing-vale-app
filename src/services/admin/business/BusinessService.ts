import { BadRequestError, NotFoundError } from "@/errors";
import { PaginationData, PaginationFactory } from "@/presentation/helpers";
import { Business, PrismaClient } from "@prisma/client";
import { Either, left, right } from "@shared/index";

export class BusinessService {
    constructor(private readonly prisma: PrismaClient) { }

    async index({ page, per_page }: QueryPagination): Promise<PaginationData | null> {
        const business = await this.prisma.business.findMany({
            ...PaginationFactory.query(page, per_page),
            include: {
                businessTelephone: {
                    include: {
                        telephones: true
                    }

                },
            }
        })

        return PaginationFactory.build(business);
    }

    async store(request: RequestStoreBusiness): Promise<ResponseStore> {
        const userValid: number = await this.prisma.user.count({
            where: { id: request.userId }
        })

        if (userValid == 0) {
            return left(new NotFoundError('Usuário não encontrado'));
        }

        const emailValid: number = await this.prisma.business.count({
            where: { email: request.email }
        })

        if (emailValid > 0) {
            return left(new BadRequestError('Email já cadastrado'));
        }

        const transactionBusiness = await this.prisma.$transaction(async (tx) => {
            const documentCreate = await tx.document.create({
                data: request.document
            })
            return await tx.business.create({
                data: {
                    name: request.name,
                    logo: request?.logo ?? null,
                    email: request.email,
                    isActive: true,
                    openedAt: new Date().toISOString(),
                    // openedAt: moment().format("YYYY-MM-DDTHH:mm:ss"),
                    userId: request.userId,
                    documentId: documentCreate.id,
                    businessTelephone: {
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

        return right(transactionBusiness);
    }

    async update(request: RequestUpdateBusiness, params: ParamBusinessID): Promise<ResponseUpdate> {
        const business = await this.prisma.business.findUnique({
            where: { id: params.businessId },
            include: {
                businessTelephone: {
                    include: {
                        telephones: true
                    }

                },
            }
        })

        // console.log('bussss', business?.businessTelephone)
        // console.log('telll', business?.businessTelephone?.[0].telephones)

        if (!business) {
            return left(new NotFoundError('Negócio não encontrado'));
        }

        const emailValid: number = await this.prisma.business.count({
            where: {
                email: request.email,
                id: {
                    notIn: params.businessId
                }
            }
        })

        if (emailValid > 0) {
            return left(new BadRequestError('Email já cadastrado para outro negócio'));
        }

        const transactionBusiness = await this.prisma.$transaction(async (tx) => {

            await tx.business.update({
                where: {
                    id: params.businessId
                },
                data: {
                    businessTelephone: {
                        deleteMany: {}
                    }
                }
            });

            await tx.telephone.deleteMany({
                where: {
                    id: {
                        in: business.businessTelephone?.map(tel => tel.telephoneId)
                    }
                }
            });

            return await tx.business.update({
                where: {
                    id: params.businessId
                },
                data: {
                    name: request.name,
                    logo: request?.logo ?? null,
                    email: request.email,
                    document: {
                        update: {
                            name: request.document.name,
                            value: request.document.value
                        }
                    },
                    businessTelephone: {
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

        return right(transactionBusiness);
    }

    async show({ businessId }: ParamBusinessID): Promise<Business | null> {
        return await this.prisma.business.findFirst({
            where: { id: businessId },
            include: {
                document: true,
                user: true,
                businessTelephone: {
                    include: {
                        telephones: true
                    }

                },
            }
        })
    }

    async handleStatus({ businessId }: ParamBusinessID): Promise<ResponseHandleStatus> {
        const business: Business | null = await this.prisma.business.findFirst({
            where: { id: businessId }
        })

        if (!business) {
            return left(new NotFoundError('Negócio não encontrado'));
        }

        const businessUp = await this.prisma.business.update({
            where: {
                id: businessId
            },
            data: {
                isActive: !business.isActive,
            }
        });

        return right(businessUp);
    }
}

type ResponseStore = Either<NotFoundError | BadRequestError, Business>
type ResponseUpdate = Either<NotFoundError | BadRequestError, Business>
type ResponseHandleStatus = Either<NotFoundError, Business>

type QueryPagination = {
    per_page: number;
    page: number;
}

type RequestStoreBusiness = {
    name: string
    logo: string
    email: string
    userId: string
    document: {
        name: string;
        value: string;
    },
    telephones: Array<{
        number: string;
        isMain: boolean;
    }>,
}

type RequestUpdateBusiness = {
    name: string
    logo: string
    email: string
    document: {
        name: string;
        value: string;
    },
    telephones: Array<{
        number: string;
        isMain: boolean;
    }>,
}

type ParamBusinessID = {
    businessId: string;
}

// name              String
// logo              String?
// email             String              @unique
// isActive          Boolean             @map("is_active")
// documentId        String              @map("document_id")
// userId            String              @map("user_id")
// openedAt          DateTime?           @map("opened_at")