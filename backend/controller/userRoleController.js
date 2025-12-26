

const user_role = require("../user_role/user_role");

const userRoleController = async(req, res) =>{

    const {userId, roleId} = req.body

    try{

       const userRole = await user_role(userId,roleId);
       
       res.status(200).json({Message:"User Role created Successfully", UserRole:{userId:userId,roleId:roleId}})


    }catch(err){

    }

}
module.exports = userRoleController;