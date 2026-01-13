import express from 'express';
import cors from 'cors';
import produtoRouter from './routes/produto.js';
import vendedorRouter from './routes/vendedor.js';
import caixaRouter from './routes/caixa.js';
import vendaRouter from './routes/venda.js';
import usuarioRouter from './routes/usuario.js';
import movimentacaoRoute from './routes/movimentacao.js';
import connectToDatabase from './database/connect.js'
connectToDatabase()
const app = express()
app.use(cors())
app.use(express.json())

app.use('/api/produtos', produtoRouter)
app.use('/api/vendedores', vendedorRouter)
app.use('/api/caixa', caixaRouter)
app.use('/api/vendas', vendaRouter)
app.use('/api/movimentacao', movimentacaoRoute)
app.use('/api/usuario', usuarioRouter)
app.listen(process.env.PORT, () => {
    console.log(`Servidor rodando na porta ${process.env.PORT}`)
})