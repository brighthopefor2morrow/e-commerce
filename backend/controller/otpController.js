

const verifiedOtp = require("../otpCheck/verifyOtp");

const otpController = async(req, res) =>{

    const {email, otp } = req.body;

    try {

        const userOtpVerify = await verifiedOtp(email,otp);

        res.status(200).json("User OTP Successfully Verified " );

        
    } catch (error) {

        res.status(400).json({errorMessage: error.message})
        
    }
}
module.exports = otpController