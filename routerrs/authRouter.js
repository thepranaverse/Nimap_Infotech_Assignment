import { Router } from "express";
import { login, register, adminLogin } from "../controllers/authController.js";

const authRouter = Router();

authRouter.post("/login", login);
authRouter.post("/register", register);
authRouter.post("/admin", adminLogin);

export default authRouter;
