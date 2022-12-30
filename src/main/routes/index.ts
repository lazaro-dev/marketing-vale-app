import * as express from "express";
import AuthRouter from "./auth/AuthRouter";
import BusinessRouter from "@/main/routes/admin/BusinessRouter";
import { AuthMiddleware } from "@middleware/AuthMiddleware";
import { adaptMiddleware } from "../adapters/ExpressMiddleware";

const router = express.Router();

router.get('/', (req, res) => res.json({ data: 'Api Privada' }))

router.use('/auth', AuthRouter)
router.use('/business', adaptMiddleware(new AuthMiddleware()), BusinessRouter)

router.get('/chat', (req, res) => {
    res.sendFile(__dirname + '/public/index.html');
});

export default router