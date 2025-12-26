

const student = require('../student/student')


const studentController = async function(req, res){

    console.log("student Controller")
    const {id,firstName,lastName, gender,matricNo}= req.body;

    try {

        const newStudent = await student(id,firstName,lastName,gender,matricNo);

        res.status(200).json({Message:"New Student Admitted", student:newStudent})
    } catch (error) {
        res.status(404).json({Error : error.message, Message: "Something went wrong"})
    }

}

module.exports = studentController;