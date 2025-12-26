
const {PrismaClient} = require("@prisma/client")

const createRole = async(roleName)=>{

    const prisma = new PrismaClient();

    const newRole = await prisma.role.create({
        data:{
            roleName : roleName
        }
    })
    
    return newRole
}
module.exports = createRole