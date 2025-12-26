
const permission = require("../permission/permission")

const permissionController = async( req, res)=>{

    const {action} = req.body;

    try{

       const actionToPerform =  await permission(action);

       res.status(200).json({ActionTOPerform:actionToPerform});

    }catch(err){
        res.status(400).json("Something Went Wrong " + err)
    }

}
module.exports = permissionController