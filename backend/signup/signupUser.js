
const {PrismaClient} = require("@prisma/client")
const bcrypt = require("bcrypt");
const validator = require("validator");
const mailSender = require("../email/mailSender");
const otpgenarator = require("../codegenerator/otpgenarator");

const signupUser = async(firstName,lastName,email, password) => {

    const prisma = new PrismaClient();

    const exists = await prisma.user.findUnique({
        where:{
            email:email
        }
    })

    if(exists){
        throw Error("Email Already in use");
    }
    // if(!(validator.isEmail(email)) || (validator.isEmpty(password))){
    //     throw Error("All fields must be filled ");
    // }


    const salt = await bcrypt.genSalt(10);
    const hash = await bcrypt.hash(password,salt);

    console.log(salt);
    const user = await prisma.user.create({
        data:{
            firstName:firstName,
            lastName:lastName,
            email:email,
            password:hash,
            //businessType:businessType
        }
    })

    
    const time =  Date()
    const laterTime = new Date(Date.now() + (30*60*1000));

    
    console.log(laterTime);

    const createdAt =  new Date(Date.now());
    const otp = otpgenarator();
    console.log(otp + " otp 47");
    const convertedOtp = otp.toString();
    console.log(convertedOtp)
    const hashotp =await bcrypt.hash(convertedOtp,salt)
    await mailSender(otp);



    await prisma.otpverification.create({
        data :{
            email: email,
            otp :hashotp,
            expiresAt :laterTime,
            createdAt : createdAt
        }
    })
    return user;
}

module.exports = signupUser