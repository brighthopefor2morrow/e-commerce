

const {PrismaClient} = require('@prisma/client')

const makeOrder = async function(trackingId,productId,productQuantity,unitPrice,amount){

    const prisma = new PrismaClient();

    const orderProduct = prisma.order_Product.create({
        data :{
            trackingId : trackingId,
            productId : productId,
            productQuantity :productQuantity,
            unitPrice : unitPrice,
            amount : (productQuantity*unitPrice)
        }
    })
    return orderProduct

}
module.exports = makeOrder