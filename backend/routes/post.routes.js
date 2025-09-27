import express from "express"
import isAuth from "../middlewares/isAuth.js"



import { upload } from "../middlewares/multer.js"
import { comment, like, saved, uploadPost,getAllPosts } from "../controllers/post.controllers.js"


const postRouter =  express.Router()

 postRouter.post("/upload",isAuth,upload.single("media"),uploadPost)
 postRouter.get("/like/:postId",isAuth,like)
 postRouter.get("/saved/:postId",isAuth,saved)
 postRouter.post("/comment/:postId",isAuth,comment)
postRouter.get("/getAll", isAuth, getAllPosts)

export default  postRouter