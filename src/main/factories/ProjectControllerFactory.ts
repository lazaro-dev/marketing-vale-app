import { PrismaClientService } from "@/external/database/prismaClient";
import { ProjectService } from "@/services/admin/ProjectService";
import { ProjectController } from "@controllers/admin/ProjectController";

export const projectControllerFactory = (): ProjectController => {
    const projectService = new ProjectService(PrismaClientService);
    const projectController: ProjectController = new ProjectController(projectService);

    return projectController;
}