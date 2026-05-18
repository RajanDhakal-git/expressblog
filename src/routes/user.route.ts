import { Router } from "express"
import { createPost, deletePost, getAllPost, updatePost } from "../controller/user.controller"
import verifyUser from "../middleware/verifyJwtAndAuthUser"

const profileRoute = Router()

profileRoute.route("/create-post/:id").post(verifyUser, createPost)
profileRoute.route("/update-post/:id").patch(verifyUser, updatePost)
profileRoute.route("/delete-post/:id").post(verifyUser, deletePost)
profileRoute.route("/getAll-post").get(verifyUser, getAllPost)

export default profileRoute