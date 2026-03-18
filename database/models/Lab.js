const mongoose = require('mongoose');

const LabSchema = new mongoose.Schema({ 
    LabName: String,
    LabLocation: String,
    LabRow: Number,
    LabColumn: Number,
    LabID: Number
})

const Lab = mongoose.model('Lab', LabSchema);

module.exports = Lab;
