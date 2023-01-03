import { PrismaClientService } from "@/external/database/prismaClient";
import { BudgetService } from "@/services/admin/BudgetService";
import { BudgetController } from "@controllers/admin/BudgetController";

export const budgetControllerFactory = (): BudgetController => {
    const budgetService = new BudgetService(PrismaClientService);
    const budgetController: BudgetController = new BudgetController(budgetService);

    return budgetController;
}