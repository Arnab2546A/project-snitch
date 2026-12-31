import express from 'express'
import {validateRegister,validateLogin} from '../validators/auth.validator.js'
import {registerUserController,loginController,refreshController} from '../controllers/auth.controller.js'
const route=express.Router()
route.post('/register',validateRegister,registerUserController);
route.post('/login',validateLogin,loginController)
route.post('/refresh',refreshController)
export default route;