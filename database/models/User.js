const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({ 
    fName: String,
    lName: String,
    //userType either 'student' or 'admin'
    userType: String,
    Description: String,
    userID: Number
})

const User = mongoose.model('User', UserSchema);

module.exports = User;
