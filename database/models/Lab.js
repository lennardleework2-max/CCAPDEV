const mongoose = require('mongoose');

const PostSchema = new mongoose.Schema({ 
    LabName: String,
    LabLocation: String,
    LabTotalSeats: Number,
    LabRow: Number,
    LabColumn: Number,
    LabID: Number
})

const Lab = mongoose.model('Lab', LabSchema);

module.exports = Lab;
