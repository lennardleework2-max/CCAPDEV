const mongoose = require('mongoose');

const PostSchema = new mongoose.Schema({ 
    fName: String,
    lName: String,
    Description: String,
    studentID: Number
})

const Student = mongoose.model('Student', StudentSchema);

module.exports = Student;
