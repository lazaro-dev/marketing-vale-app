import * as express from "express";
import AuthRouter from "@/main/routes/auth/AuthRouter";
import BusinessRouter from "@/main/routes/admin/BusinessRouter";
import { AuthMiddleware } from "@middleware/AuthMiddleware";
import { adaptMiddleware } from "@/main/adapters/ExpressMiddleware";
import CategoryRouter from "@/main/routes/admin/CategoryRouter";
import ProjectRouter from "./admin/ProjectRouter";
import BudgetRouter from "./admin/BudgetRouter";

const router = express.Router();

router.get('/', (req, res) => res.json({ data: 'Api Privada' }))

router.use('/auth', AuthRouter)
router.use('/business', adaptMiddleware(new AuthMiddleware()), BusinessRouter)
router.use('/categories', adaptMiddleware(new AuthMiddleware()), CategoryRouter)
router.use('/projects', adaptMiddleware(new AuthMiddleware()), ProjectRouter)
router.use('/budgets', adaptMiddleware(new AuthMiddleware()), BudgetRouter)

router.get('/chat', (req, res) => {
    res.sendFile(__dirname + '/public/index.html');
});

export default router