const mongoose = require('mongoose');

const PostSchema = new mongoose.Schema({ 
    LabID: {type: number, ref: 'LabID'},
    StudentID: {type: number, ref: 'StudentID'},
    Date: {type: Date, required: true},
    Time: {type: String, required: true},
    RowSeat: {type: String, required: true},
    ColumnSeat: {type: String, required: true},
    isAnonymous: {type: String},
})

const Lab = mongoose.model('Lab', LabSchema);

module.exports = Lab;
