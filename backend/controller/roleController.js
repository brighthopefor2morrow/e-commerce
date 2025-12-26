
const createRole = require("../role/role") 

const roleController = async (req, res) =>{

    const {roleName} = req.body;
    try{
        const newRole = await createRole(roleName);
        
        res.status(200).json({Message :" New Role Created ", Role:newRole});

    }catch(err){
        res.status(400).json("Something Went Wrong " + err);

    }
}

module.exports = roleController