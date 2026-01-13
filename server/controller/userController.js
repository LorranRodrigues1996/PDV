import Usuario from "../model/User.js";

const criaUSuario = async (req, res) => {
    try {
        const {nome, role, senha} = req.body;

        if(!nome || !role || !senha){
            console.log("Os campos não podem esta vazio")
        }
        
        const user = await Usuario.create({
            nome: nome,
            role: role,
            senha: senha
        })

        await user.save()
        console.log("Usuário criado com sucesso")
        res.status(200).json({success: true, message: "Usuário salvo com sucesso!"})
    } catch (error) {
        console.log("Erro interno ao criar usuário", error)
        res.status(500).json({success: false, message: error})
    }
}

export {
    criaUSuario
}