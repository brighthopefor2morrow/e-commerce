


const user_Permission = require("../user_permision/userPermission")

const userPermissionController= async(req, res)=>{

    const {userId, permissionId} = req.body;
    

    try {

        const intUserId = parseInt(userId);
        const intPermissionId = parseInt(permissionId);

        const userPermission = await user_Permission(intUserId,intPermissionId);

        res.status(200).json({UserPermission : userPermission});
        
    } catch (err) {
        res.status(400).json({Message:"Something Went Wrong " + err });
        
    }

}
module.exports = userPermissionController