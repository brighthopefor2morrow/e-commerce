
const {PrismaClient} = require("@prisma/client")

const user_role = async(userId, roleId)=>{

    const prisma = new PrismaClient();

  const userRole =  await prisma.user_Role.create({
        data:{
            userId :userId,
            roleId:roleId
        }
    })
    
    return userRole
}
module.exports = user_role