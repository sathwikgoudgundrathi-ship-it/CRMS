const { createBooking } = require("../models/bookingModel");

async function createBookingHandler(req, res, next) {
  try {
    const {
      userId,
      resourceId,
      resourceName,
      date,
      timeSlot,
      purpose,
      requesterName,
      requesterEmail,
    } = req.body;

    const booking = await createBooking({
      userId: userId || null,
      resourceId,
      resourceName,
      date,
      timeSlot,
      purpose,
      requesterName,
      requesterEmail,
    });

    return res.status(201).json({
      message: "Booking created successfully",
      booking,
    });
  } catch (err) {
    return next(err);
  }
}

module.exports = {
  createBookingHandler,
};

