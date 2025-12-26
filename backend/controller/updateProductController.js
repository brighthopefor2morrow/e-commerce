

const {PrismaClient} = require("@prisma/client")


const updateProductController = async function(req, res){

    const prisma = new PrismaClient();

    let {id} = req.params;
    

    try {
        id = Number(id);
        const productUpdate = await prisma.product.update({
            where:{
                id : id
            },
            data : {
                ...req.body
            }
        })
        res.status(200).json({message : 'update successfull', Product : productUpdate})
    } catch (error) {
        res.status(400).json({error: error.message,message :"Something Went wrong"})
    }
}

module.exports = updateProductController;