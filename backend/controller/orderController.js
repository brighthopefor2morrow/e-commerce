


const orderProduct = require('../orderProduct/makeOrder');

const orderController = async function(req,res) {

    const {trackingId,productId,productQuantity,unitPrice,amount} = req.body;

    try {

        const newOrder = await orderProduct(trackingId,productId,productQuantity,unitPrice,amount);

        res.status(200).json({Message : "Order made successfully", OrderDetails : newOrder})

    } catch (error) {
        res.status(404).json({Message : error.message})
        
    }   
}

module.exports = orderController