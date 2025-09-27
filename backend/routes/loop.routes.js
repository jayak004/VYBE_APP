import express from "express"
import isAuth from "../middlewares/isAuth.js"

import { upload } from "../middlewares/multer.js"
import { comment, getAllLoops, like, uploadLoop } from "../controllers/loop.controllers.js"



const loopRouter =  express.Router()

 loopRouter.post("/upload",isAuth,upload.single("media"),uploadLoop)
 loopRouter.get("/like/:loopId",isAuth,like)
 loopRouter.get("/getAll",isAuth,getAllLoops)
 
 loopRouter.post("/saved/:loopId",comment)
 
export default  loopRouter