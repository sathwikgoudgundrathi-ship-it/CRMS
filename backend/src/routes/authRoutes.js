const express = require("express");
const { body } = require("express-validator");

const { register, login } = require("../controllers/authController");
const { validate } = require("../middleware/validate");

const router = express.Router();

router.post(
  "/register",
  [
    body("name").trim().notEmpty().withMessage("Name is required").isLength({ max: 100 })
      .withMessage("Name must be at most 100 characters"),
    body("email").trim().isEmail().withMessage("Valid email is required").normalizeEmail(),
    body("password").isString().isLength({ min: 8, max: 72 })
      .withMessage("Password must be between 8 and 72 characters"),
    validate,
  ],
  register,
);

router.post(
  "/login",
  [
    body("email").trim().isEmail().withMessage("Valid email is required").normalizeEmail(),
    body("password").isString().notEmpty().withMessage("Password is required"),
    validate,
  ],
  login,
);

module.exports = router;

