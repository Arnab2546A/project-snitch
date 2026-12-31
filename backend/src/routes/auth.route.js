import express from 'express'
import {validateRegister,validateLogin} from '../validators/auth.validator.js'
import {registerUserController,loginController} from '../controllers/auth.controller.js'
const route=express.Router()
route.post('/register',validateRegister,registerUserController);
route.post('/login',validateLogin,loginController)
export default route;