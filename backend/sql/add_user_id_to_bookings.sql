-- Add user_id column to link bookings to registered users
-- Run this if you already have a bookings table without user_id

USE campus_flow;

ALTER TABLE bookings
  ADD COLUMN user_id BIGINT UNSIGNED NULL AFTER id,
  ADD INDEX idx_user_id (user_id);
