const express = require("express");

const router = express.Router();

let bookings = [];

const TOTAL_ROOMS = 5;

router.post("/book", (req, res) => {

 const { name, date } = req.body;

 const bookedRooms = bookings.filter(b => b.date === date);

 if (bookedRooms.length >= TOTAL_ROOMS) {
  return res.json({ message: "Rooms Full" });
 }

 const roomNumber = bookedRooms.length + 1;

 const booking = {
  name,
  date,
  room: "Room " + roomNumber
 };

 bookings.push(booking);

 res.json({
  message: "Room booked",
  booking
 });

});


router.get("/bookings", (req, res) => {
 res.json(bookings);
});


router.get("/availability/:date", (req, res) => {

 const date = req.params.date;

 const booked = bookings.filter(b => b.date === date).length;

 const available = TOTAL_ROOMS - booked;

 res.json({
  booked,
  available
 });

});

module.exports = router;