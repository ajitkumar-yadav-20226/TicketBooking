import Booking from "../models/Booking.js";

// Create Booking
export const createBooking = async (req, res) => {
  const { from, to, date, price, passengerName } = req.body;

  try {
    const booking = await Booking.create({
      userId: req.user._id,
      from,
      to,
      date,
      price,
      passengerName,
    });

    res.status(201).json(booking);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get User Bookings
export const getUserBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({ userId: req.user._id });

    res.json(bookings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};