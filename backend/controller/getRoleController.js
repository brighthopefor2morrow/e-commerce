
const {PrismaClient} = require("@prisma/client")

const getUserController = (req,res) =>{

    const prisma = new PrismaClient();

    const role = req.params.id;

    try {
        prisma.role.id
        
    } catch (error) {
        
    }
}

module.exports = getUserController