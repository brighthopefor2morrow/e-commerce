
const createProduct = require('../product/createProduct') 

const productController = async function(req, res){

    const {id,productName,unitPrice,description,availableUnit,discount} = req.body;
    

    try {

        const newProduct = await createProduct(id,productName,unitPrice,description,availableUnit,discount);
        
        //console.log(newProduct);
        res.status(200).json({Messege : "New Product upLoaded ", Product :newProduct})
        
    } catch (error) {
        res.status(400).json({Message : error.message})  
    }
}

module.exports = productController;