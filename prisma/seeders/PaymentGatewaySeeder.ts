import { PrismaClient } from "@prisma/client";

export const PaymentGatewaySeeder = async (prisma: PrismaClient) => {
  const gateways = [
    {
      name: 'Mercado Pago',
      siteUrl: 'mercadopago.com',
      version: '1.0'
    },
    {
      name: 'PayPal',
      siteUrl: 'paypal.com',
      version: '1.0'
    },
    {
      name: 'PIX',
      siteUrl: 'pix.com',
      version: '1.0'
    },
  ];

  const paymentGateways = await prisma.paymentGateway.createMany({
    data: gateways
  })

  return paymentGateways;
}