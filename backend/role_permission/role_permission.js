
const {PrismaClient} = require("@prisma/client")

const role_permission = async( roleId, permissionId)=>{

    const prisma = new PrismaClient();
    
    const rolePermisson =  await prisma.role_permission.create({
        data:{
            roleId : roleId,
            permissionId : permissionId
        }
    })

    return rolePermisson

}
module.exports = role_permission