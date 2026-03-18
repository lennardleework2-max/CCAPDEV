const mongoose = require('mongoose');

const ReservationSeatSchema = new mongoose.Schema({ 
    reservationSeatID: { type: Number, required: true },
    SeatRow: { type: Number, required: true },
    SeatColumn: { type: Number, required: true }
});

const ReservationSeat = mongoose.model('ReservationSeat', ReservationSeatSchema);

module.exports = ReservationSeat;