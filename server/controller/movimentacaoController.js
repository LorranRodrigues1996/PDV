import Movimentacao from '../model/Movimentacao.js';
import Produto from '../model/Produto.js';

const addMovimentacao = async (req, res) => {
  try {
    const { produtoId, tipo, quantidade } = req.body

    if (!['entrada', 'saida', 'ajuste'].includes(tipo)) {
      return res.status(400).json({ error: 'Tipo inválido' })
    }

    if (quantidade <= 0) {
      return res.status(400).json({ error: 'Quantidade deve ser maior que zero' })
    }

    const produto = await Produto.findById(produtoId)
    if (!produto) return res.status(404).json({ error: 'Produto não encontrado' })

    // Atualiza estoqueAtual conforme tipo
    if (tipo === 'entrada' || tipo === 'ajuste') {
      produto.estoqueAtual += quantidade
    } else if (tipo === 'saida') {
      if (produto.estoqueAtual < quantidade) {
        return res.status(400).json({ error: 'Estoque insuficiente' })
      }
      produto.estoqueAtual -= quantidade
    }

    await produto.save()

    const movimentacao = new Movimentacao(req.body)
    await movimentacao.save()

    res.status(201).json(movimentacao)
  } catch (err) {
    res.status(400).json({ error: err.message })
  }
}

const listMovimentacao = async (req, res) => {
  console.log("Entrou na função listMovimentacao()")
  try {
    const { tipo, produtoId, dataInicial, dataFinal } = req.query;

    const filtro = {};
    if (tipo) filtro.tipo = tipo;
    if (produtoId) filtro.produtoId = produtoId;
    if (dataInicial || dataFinal) {
      filtro.data = {};
      if (dataInicial) filtro.data.$gte = new Date(dataInicial);
      if (dataFinal) filtro.data.$lte = new Date(dataFinal);
    }

    const movimentacoes = await Movimentacao.find(filtro)
      .populate('produtoId', 'nome sku')
      .sort({ data: -1 });

    res.json({ success: true, movimentacoes });
  } catch (err) {
    console.error('Erro ao listar movimentações:', err);
    res.status(500).json({ success: false, message: 'Erro ao buscar movimentações' });
  }

}
// Relatório básico de produtos abaixo do estoque mínimo
const RelatorioEstoqueBaixo = async (req, res) => {
  const produtos = await Produto.find({ $expr: { $lt: ["$estoqueAtual", "$estoqueMinimo"] } })
  res.json(produtos)
}

export { addMovimentacao, listMovimentacao, RelatorioEstoqueBaixo }