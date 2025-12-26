//const userPermission = require("../user_permision/userPermission");

const {PrismaClient} = require("@prisma/client");

const authorityChecker = async(req, res, next) =>{
    if(req.insecureUrl){
        next();
        return
    }

    const prisma = new PrismaClient();
    
    const permissions = await prisma.user_Permission.findMany({
        where :{
            userId : req.user.id
        },
        select:{
            permission: true
        }
    })

    console.log(permissions);
    console.log(permissions[0].permission.action);

    const actions = permissions.map(i=> i.permission.action)
    console.log(actions);
    
    var routToMap = {
        "/api/user":"ReadUser",
        
    }
    var expectedAuthority = routToMap[req.originalUrl.substring(0,req.originalUrl.lastIndexOf("/"))]
    if(actions.indexOf(expectedAuthority ) == -1){
        res.send({status:403,Message:"You don't have permission " + expectedAuthority})
    
    }
    // if(!req.insecureUrl){
    //     console.log("I want to verify authority")
    //     console.log(req.user)
    //     console.log()

    

    next();
}
module.exports = authorityChecker