 
//  const jwt = require("jsonwebtoken");
//  const {PrismaClient} = require("@prisma/client");

// const checker = async(req, res, next) =>{

//     if(!issecureRoute(req.originalUrl)){
//         req.insecureUrl = true;
//         next();
//         return
//     }


//     console.log("This is it" + req.originalUrl);

//     const prisma = new PrismaClient();

//     const {authorization} = req.headers;

//     console.log(authorization);

//     if(!authorization){
//         res.status(401).json({Message:"Authorization token is required"});
//     }
//     const token = authorization.split(' ')[1]
//     try{
//         const { _id } = jwt.verify(token, process.env.SECRET)

//         req.user = await prisma.user.findUnique({ 
//             where :{
//                 id :_id
//             }
//         })
//         next();

//     }catch(error){
//         console.log(error)
//         res.status(401).json({error: " Request is not authorized"})
        
//     }

// }

// const issecureRoute = (url)=>{
//     let insecureUrls = ["/api/user/login"]
//     return insecureUrls.indexOf(url) == -1
// }
// module.exports = checker