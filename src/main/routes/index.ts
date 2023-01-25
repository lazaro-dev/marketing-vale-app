import * as express from "express";
import AuthRouter from "@/main/routes/auth/AuthRouter";
import BusinessRouter from "@/main/routes/admin/BusinessRouter";
import { AuthMiddleware } from "@middleware/AuthMiddleware";
import { adaptMiddleware } from "@/main/adapters/ExpressMiddleware";
import CategoryRouter from "@/main/routes/admin/CategoryRouter";
import ProjectRouter from "./admin/ProjectRouter";
import BudgetRouter from "./admin/BudgetRouter";
import swaggerUi from 'swagger-ui-express';
import { swaggerSpec } from "@/docs/swaggerDocument";
import { StorageS3 } from "@external/storage/StorageS3";

const router = express.Router();

router.get('/', (req, res) => res.json({ data: 'Api Privada' }))

router.use('/auth', AuthRouter)
router.use('/business', adaptMiddleware(new AuthMiddleware()), BusinessRouter)
router.use('/categories', adaptMiddleware(new AuthMiddleware()), CategoryRouter)
router.use('/projects', adaptMiddleware(new AuthMiddleware()), ProjectRouter)
router.use('/budgets', adaptMiddleware(new AuthMiddleware()), BudgetRouter)

router.use('/docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec))

router.get("/link-files", (request, response) => {
    return response.redirect(new StorageS3().getObject('11161c17-e11b-47c2-b2be-b2ff3e07b15c.jpeg'))
})

//PARA TESTE
router.get('/chat', (req, res) => {
    res.sendFile(__dirname + '/public/index.html');
});

router.get('/chat1', (req, res) => {
    res.sendFile(__dirname + '/public/index2.html');
});

export default router