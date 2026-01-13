import express from 'express';
import { criarVenda } from '../controller/vendaController.js';
// import authMiddleware from '../middleware/authMiddleware.js'
const router = express.Router();

router.post('/finalizar', criarVenda);
// router.get('/', authMiddleware, listarVendas);
// router.put('/fechar/:caixaId', authMiddleware, fecharCaixa);
// router.get('/relatorio/:caixaId/pdf', authMiddleware, gerarRelatorioPDF);

export default router;