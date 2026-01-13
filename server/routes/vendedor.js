import express from 'express'
import { addVendedor, listVendedores } from "../controller/vendedorController.js";

const router = express.Router()

router.post("/", addVendedor)
router.get("/", listVendedores)

export default router

