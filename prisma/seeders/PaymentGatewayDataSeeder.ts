import { PaymentGateway, PaymentGatewayData, PrismaClient } from "@prisma/client";

export const PaymentGatewayDataSeeder = async (prisma: PrismaClient) => {
  const paymentGateway = await prisma.$queryRaw<PaymentGateway[]>`SELECT id FROM payment_gateways ORDER BY RAND() LIMIT 1`;
  const paymentGatewayData: PaymentGatewayData = await prisma.paymentGatewayData.create({
    data: {
      authData: {},
      paymentGatewayId: paymentGateway?.[0].id
    },
  });

  return paymentGatewayData;
}