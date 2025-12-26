
const{PrismaClient} = require("@prisma/client");

const  createProduct = async function(id,productName,unitPrice,description,availableUnit,discount){

    const prisma = new PrismaClient();

    const newProduct = await prisma.product.create({
        data:{
            id:id,
            productName : productName,
            unitPrice   : unitPrice,
            description : description,
            availableUnit : availableUnit,
            discount : discount
        }
    })
    //console.log(newProduct)
    return newProduct
}

module.exports = createProduct;