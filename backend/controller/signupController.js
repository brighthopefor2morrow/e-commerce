

const signupUser = require("../signup/signupUser");

const generateWebToken = require("../jsonwebtoken/jwtoken");

const signupController = async (req,res) =>{

    const { firstName, lastName, email, password} = req.body;

    try{
        const user = await signupUser(firstName, lastName, email, password);

        const userWebToken = generateWebToken(user.id)

        res.status(200).json({user,userWebToken});

    }catch(error){

        res.status(400).json({Error : error.message})

    }

    
}
module.exports = signupController