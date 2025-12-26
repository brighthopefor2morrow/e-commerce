const express = require("express")
const route = express.Router();
const signupController = require("../controller/signupController");
const loginController = require("../controller/loginController");
const otpController = require("../controller/otpController");
const roleController = require("../controller/roleController");
const permissionController = require("../controller/permissionController");
const role_permissionController = require("../controller/role_permisionController");
const userRoleController = require("../controller/userRoleController");
const getUserController = require("../controller/getUserController");
const userPermissionController = require("../controller/userPermissionController");
const checkUser = require("../middleware/checker");
const authorityChecker = require("../middleware/authorityChecker");
const productController = require("../controller/productController");
const productUpdate = require('../controller/updateProductController');
const studentController = require("../controller/studentController");
const orderController = require("../controller/orderController");
// route.get("/getinfo", (req, res) =>{
//     res.json({Message : "In formation retrieved"})

// });

// middleware for User Authorization
// route.use(checkUser);

// route.use(authorityChecker);
 
//sign up 
route.post("/signup",signupController);

//log in 
route.post("/login",loginController);

//otp verification
route.post("/verifyOtp", otpController);

// create role 
route.post("/createRole",roleController);

//create permission
route.post("/permission",permissionController);

//create role_permission
route.post("/role/permission",role_permissionController);

//create user_role
route.post("/user/role",userRoleController);

//create user_permission
route.post("/user/permission",userPermissionController);

//Get a user with role 
route.get("/user/:id", getUserController);

//upload a production
route.post("/newproduct",productController);

//update product
route.put("/product/update/:id", productUpdate);

//student admission just to test prisma
route.post("/admitstudent",studentController);

//make order for product
route.post('/makeorder',orderController)


module.exports = route;
