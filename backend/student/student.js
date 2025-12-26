
const {PrismaClient} = require("@prisma/client")

const student = async function(id, firstName, lastName,gender,matricNo){

    const prisma = new PrismaClient();
    const newStudent = await prisma.student.create({
        data :{
            id : id,
            firstName : firstName,
            lastName : lastName,
            gender : gender,
            matricNo : matricNo
        }
    })
    return newStudent

}

module.exports = student