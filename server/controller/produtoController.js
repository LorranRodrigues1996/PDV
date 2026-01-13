import Produtos from "../model/Produto.js"
/**
 * Adicionando um usuário ao banco de dados
 */
const addProduto = async (req, res) => {
  console.log("Entrou na função addProduto()");
  const {
    nome,
    sku,
    precoCusto,
    precoVenda,
    estoqueMinimo,
    estoqueAtual,
    ativo,
  } = req.body;

  try {
    // 1. Criar o produto
    const novoProduto = new Produtos({
      nome,
      sku,
      precoCusto,
      precoVenda,
      estoqueMinimo,
      estoqueAtual,
      ativo,
    });

    await novoProduto.save();

    res.json({ success: true, produto: novoProduto });
    console.log("Produto salvo com sucesso!");
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, error: 'Erro ao salvar produto' });
  }
};

/**
 * Obtendo todos os usuários cadastrados no banco de dados
 */
const getProdutos = async (req, res) => {
  try {
    const produtos = await Produtos.find()

    res.status(200).json({ success: true, produtos });
    console.log(produtos)
  } catch (err) {
    res.status(500).json({ success: false, message: 'Erro ao buscar produtos', error: err });
    console.log(err)
  }

}
/**
 * Obtendo 1 usuário cadastrado no banco de dados
 */
const getProduto = async (req, res) => {
  try {
    const produto = await Produtos.findById(req.params.id)
    if (!produto) {
      return res.status(404).json({ success: false, message: 'Produto não encontrado' });
    }
    res.json({ success: true, produto });
  } catch (error) {
    console.log("Erro ao recuperar dados do produto -------------------> getProduto()",error)
    res.status(500).json({ success: false, error: 'Erro ao buscar produto', detalhes: error.message });
  }
};
/**
 * Obtendo 1 usuário cadastrado no banco de dados
 */
const getCodigoProduto = async (req, res) => {
    const { codigo } = req.params;
  try {
    const produto = await Produtos.findOne({codigo}) // << Aqui está a mágica!
    if (!produto) {
      return res.status(404).json({ success: false, message: 'Produto não encontrado' });
    }
    res.json({ success: true, produto });
  } catch (error) {
    console.log("Erro ao recuperar dados do produto -------------------> getProduto()",error)
    res.status(500).json({ success: false, error: 'Erro ao buscar produto', detalhes: error.message });
  }
};
/**
 * Editando 1 usuário cadastrado no banco de dados
 */
const updateProduto = async (req, res) => {
  console.log("Encontrou a função updateProduto()");
  const { id } = req.params;
  const {
    nome,
    precoCusto,
    precoVenda,
    estoqueMinimo,
    estoqueAtual,
    ativo,
  } = req.body;

  try {
    const produto = await Produtos.findById(id);
    if (!produto) {
      return res.status(404).json({ success: false, error: "Produto não encontrado!" });
    }

    const estoqueAnterior = produto.estoqueAtual;
    const diferencaEstoque = estoqueAtual - estoqueAnterior;

    const produtoAtualizado = await Produtos.findByIdAndUpdate(
      id,
      {
        nome,
        precoCusto,
        precoVenda,
        estoqueMinimo,
        estoqueAtual,
        ativo,
      },
      { new: true }
    );

    return res.status(200).json({ success: true, message: "Produto atualizado com sucesso", produto: produtoAtualizado });
  } catch (error) {
    console.error("Erro no controller updateProduto():", error);
    return res.status(500).json({ success: false, error: "Erro no servidor ao atualizar produto." });
  }
};


const getProdutoPorCodigo = async (req, res) => {
  const { codigo } = req.params;

  try {
    const produto = await Produtos.findOne({ sku: new RegExp(`^${codigo}$`, 'i') }); // case-insensitive
    if (!produto) {
      return res.status(404).json({ success: false, message: 'Produto não encontrado' });
    }

    res.json({ success: true, produto });
  } catch (error) {
    console.error('Erro ao buscar produto por SKU:', error);
    res.status(500).json({ success: false, message: 'Erro no servidor' });
  }
};

const deletarProduto = async (req, res) => {
    try {
        await Produtos.findByIdAndDelete(req.params.id);
        res.status(200).json({ success: true, message: 'Produto excluída' });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
};

export { addProduto, getProdutos, getProduto, updateProduto, getProdutoPorCodigo, deletarProduto, getCodigoProduto }