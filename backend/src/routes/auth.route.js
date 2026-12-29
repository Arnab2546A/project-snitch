import express from 'express'
import {validateRegister} from '../validators/auth.validator.js'
import {registerUserController} from '../controllers/auth.controller.js'
const route=express.Router()
route.post('/register',validateRegister,registerUserController);
export default route;