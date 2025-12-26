
const {PrismaClient} = require("@prisma/client")

const permission = async (action)=>{

    const prisma = new PrismaClient();
    
    const actionToPerform = await prisma.permission.create({
        data:{
            action:action
        }
    })
    return actionToPerform
}
module.exports = permission;