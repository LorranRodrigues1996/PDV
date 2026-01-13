import express from 'express'
import { addProduto, getProdutos, getProduto, updateProduto, deletarProduto, getProdutoPorCodigo } from '../controller/produtoController.js'

const router = express.Router()

router.get('/', getProdutos)
router.post('/add', addProduto)
router.get('/:id', getProduto)
router.put('/:id', updateProduto)
router.delete('/:id', deletarProduto)
router.get('/codigo/:codigo', getProdutoPorCodigo)

export default router