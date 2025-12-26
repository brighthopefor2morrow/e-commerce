

require("dotenv").config();
const express = require("express");
const allRoute = require("./route/allRoutes");
const mysql = require("mysql2");

//const mailSender = require("./email/mailSender.js");
//const otpgenerator = require("./codegenerator/otpgenarator.js");
const otpController = require("./controller/otpController")


//create express app
const app = express();



//middleware
// app.use((req, res, next)=>{
//     console.log(req.url, req.method);
//     next();
// }) 

app.use(express.json());
//app.use(bodyParser.urlencoded({extended: true}));
 //send mail
 //mailSender();

 //otp generator 
 //otpgenerator();

 //const timeNow = new Date()
 //console.log(timeNow);
//  const laterTime = timeNow.setMinutes(timeNow.getMinutes() + 10);
//  console.log(new Date(laterTime))

//console.log(new Date(Date.now()))

//route
app.use("/api/user", allRoute);

//app.use("/api/user", allRoute);
  
//otpController();

//connection with database 
const dbconnection = mysql.createConnection({
    host:"localhost",
    user:"root",
    password:"jeffery123",
    database:"onlinestore"
});
dbconnection.connect((err)=>{
    if(err){
        console.log("connection with Database NOT Established  " + err)
    }
    else {
        //connection with server
        const server = app.listen(process.env.PORT,()=>{
            console.log("Connection with Database is Established  & Server is listening on port",process.env.PORT)
        
        });
    }

})




