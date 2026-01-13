import jwt from 'jsonwebtoken'
import Vendedor from '../model/Vendedor.js'

const verifyUser = async (req, res, next) => {
    try {
        const token = req.headers.authorization?.split(' ')[1];

        if (!token) {
            return res.status(404).json({success: false, error: "Token não fornecido"})
        }
        const decoded = jwt?.verify(token, process.env.JWT_KEY)
        if (!decoded) {
            return res.status(404).json({success: false, error: "Token não válido"})
        }

        const user = await Vendedor.findById({_id: decoded._id}).select('-password')

        if (!user) {
            return res.status(404).json({success: false, error: "Usuário não encontrado"})
        }
        // console.log(decoded)
        req.user = user
        next()
    } catch (error) {
        console.log("Erro no Catch em server/middleawre/AuthMiddleware.verifyUser() ", error)
        return res.status(500).json({success: false, error: "Erro no servidor Aquiiii"})
    }
}


export default verifyUser