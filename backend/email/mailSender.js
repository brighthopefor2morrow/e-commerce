
const nodemailer = require("nodemailer");
const otpgenarator = require("../codegenerator/otpgenarator");

const mailSender = async (otp) =>{

  const transporter = nodemailer.createTransport({
    service:"gmail",
    auth:{
      user:"brightesthope11@gmail.com",
      pass:"spxq lsxn scjm amek"
    }
  });

  const message = {
    from:"brightesthope11@gmail.com",
    to: "testcodeemail11@gmail.com",
    subject:"Testing email messaging ",
    html:`<p>Here is your verificcation code  </p>  ${otp} 
    And it will expire in 30 minutes time `
  }
  transporter.sendMail(message,(err)=>{
    if(err){
      console.log("Something went wrong, email not sent " + err);
    }
    else{
      console.log("Message sent sucessfully");
    }
  })
  console.log(otp)
}

module.exports = mailSender;