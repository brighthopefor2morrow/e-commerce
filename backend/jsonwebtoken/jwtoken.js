
const jwt = require("jsonwebtoken");

const generateWebToken=(_id)=>{
    
   return jwt.sign({_id}, process.env.SECRET, {expiresIn:"1h"})

}

module.exports = generateWebToken