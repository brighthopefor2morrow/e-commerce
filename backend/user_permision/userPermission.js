

const {PrismaClient} = require("@prisma/client")

const userPermission= async(userId, permissionId)=>{

    const prisma = new PrismaClient();

    const userPermission = prisma.user_Permission.create({
        data:{
            userId:userId,
            permissionId:permissionId
        }
    })

    return userPermission

}
module.exports = userPermission;