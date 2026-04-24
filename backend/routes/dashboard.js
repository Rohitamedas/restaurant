const express = require('express');
const router = express.Router();
const Booking = require('../models/Booking');
const Room = require('../models/Room');
const Guest = require('../models/Guest');
const { protect } = require('../middleware/auth');

// Get dashboard statistics
router.get('/stats', protect, async (req, res) => {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const totalRooms = await Room.countDocuments();
    const availableRooms = await Room.countDocuments({ status: 'Available' });
    const occupiedRooms = await Room.countDocuments({ status: 'Occupied' });
    const totalGuests = await Guest.countDocuments();

    const todayCheckIns = await Booking.countDocuments({
      checkInDate: { $gte: today, $lt: new Date(today.getTime() + 24 * 60 * 60 * 1000) },
      bookingStatus: { $in: ['Confirmed', 'CheckedIn'] }
    });

    const todayCheckOuts = await Booking.countDocuments({
      checkOutDate: { $gte: today, $lt: new Date(today.getTime() + 24 * 60 * 60 * 1000) },
      bookingStatus: 'CheckedIn'
    });

    const activeBookings = await Booking.countDocuments({
      bookingStatus: { $in: ['Confirmed', 'CheckedIn'] }
    });

    const monthStart = new Date(today.getFullYear(), today.getMonth(), 1);
    const monthRevenue = await Booking.aggregate([
      {
        $match: {
          createdAt: { $gte: monthStart },
          bookingStatus: { $ne: 'Cancelled' }
        }
      },
      {
        $group: {
          _id: null,
          total: { $sum: '$amountPaid' }
        }
      }
    ]);

    const recentBookings = await Booking.find()
      .populate('guest', 'firstName lastName')
      .populate('room', 'roomNumber roomType')
      .sort({ createdAt: -1 })
      .limit(5);

    res.status(200).json({
      success: true,
      data: {
        totalRooms,
        availableRooms,
        occupiedRooms,
        totalGuests,
        todayCheckIns,
        todayCheckOuts,
        activeBookings,
        monthRevenue: monthRevenue.length > 0 ? monthRevenue[0].total : 0,
        occupancyRate: totalRooms > 0 ? ((occupiedRooms / totalRooms) * 100).toFixed(2) : 0,
        recentBookings
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

module.exports = router;
