
const {PrismaClient} = require("@prisma/client")

const getUserController = async(req, res)=>{

    const prisma = new PrismaClient();

    const id  = req.params.id;

    const numberid = parseInt(id)

    // await prisma.post.findMany({
    //     include: { tags: { include: { tag: true } } },
    //   })

    try {
       const user = await prisma.user.findUnique({
        where:{
            id:numberid
        },
           select:{
            firstName:true,
            lastName:true,
            email:true,
            verified:true,
            createdAt:true,
            roles:{
                select:{
                    role:true
                }
            },
            permissions:{
                select:{
                    permission:true
                }
            }
           }
           
       });
    //    user.map((eachUser)=>{
    //     return{...eachUser,roles:eachUser.roles.map((role)=>role.role)}
    //    })
    //    const result = user.map((user) => {
    //     return { ...user, roles: user.roles.map((role) => role.role) }
    //   })
       
        console.log(id)
        res.status(200).json({ 
            // FirstName:user.firstName, 
            // LastName:user.lastName,
            // Email:user.email,
            // Verified:user.verified,
            // CreatedAt:user.createdAt,
            user
            
        });

    } catch (err) {
        res.status(400).json({Message : "Record Not Found " + err});
        
    }

}
module.exports = getUserController