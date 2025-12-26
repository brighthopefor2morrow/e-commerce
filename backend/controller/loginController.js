
const loginUser = require("../login/loginUser");
const generateWebToken = require("../jsonwebtoken/jwtoken")


const loginController= async (req,res)=>{

    const {firstName,lastName,email,password} = req.body

    try{

        const userExist = await loginUser(firstName,lastName,email,password);
        const token = generateWebToken(userExist.id);

        res.status(200).json({email:email,token})

    }catch(err){
        res.status(404).json("Something Went Wrong " + err);

    }

}
module.exports = loginController