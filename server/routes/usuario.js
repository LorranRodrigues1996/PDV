import express from 'express';
import { criaUSuario } from '../controller/userController.js';

const router = express.Router()

router.post("/criausuario", criaUSuario)

export default router