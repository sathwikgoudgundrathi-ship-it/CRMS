const express = require("express");
const { body } = require("express-validator");

const { createBookingHandler } = require("../controllers/bookingController");
const { validate } = require("../middleware/validate");

const router = express.Router();

router.post(
  "/",
  [
    body("userId").optional().isInt().withMessage("userId must be an integer"),
    body("resourceId").isInt().withMessage("resourceId is required"),
    body("resourceName").trim().notEmpty().withMessage("resourceName is required"),
    body("date").trim().notEmpty().withMessage("date is required"),
    body("timeSlot").trim().notEmpty().withMessage("timeSlot is required"),
    body("purpose").trim().notEmpty().withMessage("purpose is required"),
    body("requesterName").trim().notEmpty().withMessage("requesterName is required"),
    body("requesterEmail").isEmail().withMessage("Valid requesterEmail is required"),
    validate,
  ],
  createBookingHandler,
);

module.exports = router;

