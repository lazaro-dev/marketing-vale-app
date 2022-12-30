import { PrismaClientService } from "@/external/database/prismaClient";
import { BusinessService } from "@/services/admin/business/BusinessService";
import { BusinessController } from "@controllers/admin/BusinessController";

export const businessControllerFactory = (): BusinessController => {
    const businessService = new BusinessService(PrismaClientService);
    const businessController: BusinessController = new BusinessController(businessService);

    return businessController;
}