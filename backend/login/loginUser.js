
const bcrypt = require("bcrypt");
const {PrismaClient} = require("@prisma/client");
const validator = require("validator");


const loginUser = async(firstName,lastName,email,password)=>{

    const prisma = new PrismaClient();

    if(!(validator.isEmail(email)) || (validator.isEmpty(password))){
        throw Error("All fields must be filled ");
    }

    const userExist = await prisma.user.findUnique({
        where:{
            email:email,
        }
    });

    if (!userExist){
        throw Error("Please sign up first ")
    }
    
    const verifiedPassword = await bcrypt.compare(password,userExist.password);

    if(!verifiedPassword){
        throw Error("Incorrect Password");
    }

    return userExist
}
module.exports = loginUser;