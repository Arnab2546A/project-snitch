import express from 'express'
import {validateRegister,validateLogin} from '../validators/auth.validator.js'
import {registerUserController,loginController,refreshController,authMeController} from '../controllers/auth.controller.js'
import {authenticate} from '../middlewares/auth.middleware.js'
const route=express.Router()
route.post('/register',validateRegister,registerUserController);
route.post('/login',validateLogin,loginController)
route.post('/refresh',refreshController)
route.get('/me',authenticate,authMeController)
export default route;