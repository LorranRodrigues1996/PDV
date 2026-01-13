import express from 'express'
// import authMiddleware from '../middleware/authMiddleware.js'
import { addMovimentacao, listMovimentacao, RelatorioEstoqueBaixo } from '../controller/movimentacaoController.js'

const router = express.Router()

router.post('/add', addMovimentacao)
router.get('/', listMovimentacao)
router.get('/', RelatorioEstoqueBaixo)



export default router