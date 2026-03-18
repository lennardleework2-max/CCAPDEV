const mongoose = require('mongoose');

const LabReservationSchema = new mongoose.Schema({ 
    LabID: { type: Number, required: true },
    userID: { type: Number, required: true },
    date: { type: Date, required: true },
    timeFrom: { type: String, required: true },
    timeTo: { type: String, required: true },
    reservationSeatID: { type: Number, required: true, unique: true },
    isAnonymous: { type: Boolean, default: false }
});

const LabReservation = mongoose.model('LabReservation', LabReservationSchema);

module.exports = LabReservation;