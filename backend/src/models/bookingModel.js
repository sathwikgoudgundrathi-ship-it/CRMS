const { pool } = require("../config/db");

async function createBooking({
  userId,
  resourceId,
  resourceName,
  date,
  timeSlot,
  purpose,
  requesterName,
  requesterEmail,
}) {
  const [result] = await pool.execute(
    `INSERT INTO bookings
      (user_id, resource_id, resource_name, booking_date, time_slot, purpose, requester_name, requester_email)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
    [userId || null, resourceId, resourceName, date, timeSlot, purpose, requesterName, requesterEmail],
  );

  const [rows] = await pool.execute(
    "SELECT * FROM bookings WHERE id = ?",
    [result.insertId],
  );

  return rows[0];
}

module.exports = {
  createBooking,
};

