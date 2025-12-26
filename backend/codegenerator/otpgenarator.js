

const otpgenerator =  ()=>{


    const otpCode = ((Math.floor(90000* Math.random())+10000));

    return otpCode;

}
module.exports = otpgenerator;