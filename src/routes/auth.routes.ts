import { Router } from "express"
import { loginController, logoutController, registerController } from "../controller/auth.controller"

const authRoutes = Router()
authRoutes.route("/register").post(registerController)
authRoutes.route("/login").post(loginController)
authRoutes.route("/logout").post(logoutController)

export default authRoutes