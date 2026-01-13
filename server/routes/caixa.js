import express from 'express'
// import authMiddleware from '../middleware/authMiddleware.js'
import { abrirCaixa, fecharCaixa, pegaVendasVendedor } from '../controller/caixaController.js'

const router = express.Router()

// router.get('/ativo', authMiddleware, ativo)
router.post('/abrir', abrirCaixa)
router.post('/fechar', fecharCaixa)
router.get('/resumo/:operadorNome', pegaVendasVendedor)
// router.get('/relatorio/:id', authMiddleware, relatorioCaixa)
// router.get('/relatorio/pdf/:id', authMiddleware, gerarPDFRelatorio)

export default router;