

const role_permission = require("../role_permission/role_permission");

const role_permissionController = async(req, res)=>{

    const {roleId,permissionId} = req.body
    try{
       const rolePermission =  role_permission(roleId,permissionId);
       res.status(200).json({Message:"Role and Permission created successfully",
       RolePermission:  {roleId:roleId,permissionId: permissionId
    }})

    }catch(err){
        res.status(400).json({ErrorMessage : "Something went wrong "})

    }
}
module.exports = role_permissionController