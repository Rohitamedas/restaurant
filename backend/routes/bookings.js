const express = require('express');
const router = express.Router();
const Booking = require('../models/Booking');
const Room = require('../models/Room');
const { protect } = require('../middleware/auth');

// Generate booking number
const generateBookingNumber = () => {
  const timestamp = Date.now().toString().slice(-6);
  const random = Math.floor(Math.random() * 1000).toString().padStart(3, '0');
  return `BK${timestamp}${random}`;
};

// Get all bookings
router.get('/', protect, async (req, res) => {
  try {
    const { status, startDate, endDate } = req.query;
    let query = {};

    if (status) query.bookingStatus = status;
    if (startDate && endDate) {
      query.checkInDate = { $gte: new Date(startDate), $lte: new Date(endDate) };
    }

    const bookings = await Booking.find(query)
      .populate('guest')
      .populate('room')
      .populate('services')
      .populate('createdBy', 'name email')
      .sort({ createdAt: -1 });

    res.status(200).json({ success: true, count: bookings.length, data: bookings });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Get single booking
router.get('/:id', protect, async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id)
      .populate('guest')
      .populate('room')
      .populate('services')
      .populate('createdBy', 'name email');

    if (!booking) {
      return res.status(404).json({ success: false, message: 'Booking not found' });
    }
    res.status(200).json({ success: true, data: booking });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Create booking
router.post('/', protect, async (req, res) => {
  try {
    const bookingData = {
      ...req.body,
      bookingNumber: generateBookingNumber(),
      createdBy: req.user.id
    };

    const booking = await Booking.create(bookingData);

    // Update room status
    await Room.findByIdAndUpdate(req.body.room, { status: 'Reserved' });

    const populatedBooking = await Booking.findById(booking._id)
      .populate('guest')
      .populate('room')
      .populate('services');

    res.status(201).json({ success: true, data: populatedBooking });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Update booking
router.put('/:id', protect, async (req, res) => {
  try {
    const booking = await Booking.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    })
      .populate('guest')
      .populate('room')
      .populate('services');

    if (!booking) {
      return res.status(404).json({ success: false, message: 'Booking not found' });
    }
    res.status(200).json({ success: true, data: booking });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Check-in
router.post('/:id/checkin', protect, async (req, res) => {
  try {
    const booking = await Booking.findByIdAndUpdate(
      req.params.id,
      { 
        bookingStatus: 'CheckedIn',
        actualCheckIn: new Date()
      },
      { new: true }
    ).populate('guest').populate('room');

    await Room.findByIdAndUpdate(booking.room._id, { status: 'Occupied' });

    res.status(200).json({ success: true, data: booking });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Check-out
router.post('/:id/checkout', protect, async (req, res) => {
  try {
    const booking = await Booking.findByIdAndUpdate(
      req.params.id,
      { 
        bookingStatus: 'CheckedOut',
        actualCheckOut: new Date()
      },
      { new: true }
    ).populate('guest').populate('room');

    await Room.findByIdAndUpdate(booking.room._id, { status: 'Available' });

    res.status(200).json({ success: true, data: booking });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Cancel booking
router.post('/:id/cancel', protect, async (req, res) => {
  try {
    const booking = await Booking.findByIdAndUpdate(
      req.params.id,
      { bookingStatus: 'Cancelled' },
      { new: true }
    ).populate('guest').populate('room');

    await Room.findByIdAndUpdate(booking.room._id, { status: 'Available' });

    res.status(200).json({ success: true, data: booking });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

module.exports = router;
