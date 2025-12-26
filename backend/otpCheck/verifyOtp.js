

const {PrismaClient} = require("@prisma/client")
const bcrypt = require("bcrypt")

const verifyOtp = async(email, otp)=>{

   const prisma = new PrismaClient();

   const userVerificationOtp = await prisma.otpverification.findUnique({
        where :{
            email:email
        }
    })

   // console.log(userVerificationOtp.email);

    if(!userVerificationOtp){
        throw Error("User Record Does Not Exist or User Verified already");
    }

    const hashOtp = userVerificationOtp.otp;

    const expiresAt = userVerificationOtp.expiresAt;

    console.log(expiresAt);

   // console.log(new Date(Date.now()))
    if(expiresAt < (new Date(Date.now()))){

        // await prisma.otpverification.delete({
        //      email:email
        //  })
         throw Error("Your OTP has Expired, Request for another")

    }

   const verifiedOtp = await bcrypt.compare(otp,hashOtp);

   if(!verifiedOtp){

    throw Error("Incorrect OTP inputted");
   }
   await prisma.user.update({
    where:{
        email:email
    },
    data:{
        verified:"True"
    }
   })
 return userVerificationOtp.email
}
module.exports = verifyOtp;