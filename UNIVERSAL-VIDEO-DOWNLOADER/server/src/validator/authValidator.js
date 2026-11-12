import { body, validationResult } from "express-validator";
// validate function which is used in all validators
const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      message: "Validation failed",
      error: errors.array(),
    });
  }
  next();
};

/// register validator
export const registerValidator = [
  // username validator
  body("username")
    .trim()
    .notEmpty()
    .withMessage("username is required")
    .isLength({ min: 3, max: 20 })
    .withMessage("username must be between 3 and 20 characters")
    .matches(/^[a-zA-Z0-9]+$/)
    .withMessage("username must contain only letters and numbers"),

  // email validator
  body("email")
    .trim()
    .notEmpty()
    .withMessage("email is required")
    .isEmail()
    .withMessage("email is invalid"),

  // password validator
  body("password")
    .trim()
    .notEmpty()
    .withMessage("password is required")
    .isLength({ min: 6, max: 20 })
    .withMessage("password must be between 6 and 20 characters")
    .matches(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
    )
    .withMessage(
      "Password must contain uppercase, lowercase, number and special character",
    ),
  validate,
];

// verify otp validator
export const verifyOtpValidator = [
  // email validator
  body("email")
    .trim()
    .notEmpty()
    .withMessage("email is required")
    .isEmail()
    .withMessage("email is invalid"),
  // otp validator
  body("otp")
    .trim()
    .notEmpty()
    .withMessage("otp is required")
    .isLength({ min: 6, max: 6 })
    .withMessage("otp must be 6 digits"),
  // username validator
  body("username")
    .trim()
    .notEmpty()
    .withMessage("username is required")
    .isLength({ min: 3, max: 20 })
    .withMessage("username must be between 3 and 20 characters")
    .matches(/^[a-zA-Z0-9]+$/)
    .withMessage("username must contain only letters and numbers"),
  // password validator
  body("password")
    .trim()
    .notEmpty()
    .withMessage("password is required")
    .isLength({ min: 6, max: 20 })
    .withMessage("password must be between 6 and 20 characters")
    .matches(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
    )
    .withMessage(
      "Password must contain uppercase, lowercase, number and special character",
    ),
  validate,
];

/// login validator
export const loginValidator = [
  // email validator
  body("emailOrUsername")
    .trim()
    .notEmpty()
    .withMessage("email or username is required")
    .isLength({ min: 3, max: 30 })
    .withMessage("email or username must be between 3 and 30 characters"),
  // password validator
  body("password")
    .trim()
    .notEmpty()
    .withMessage("password is required")
    .isLength({ min: 6, max: 30 })
    .withMessage("password must be between 6 and 20 characters")
    .matches(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
    )
    .withMessage(
      "Password must contain uppercase, lowercase, number and special character",
    ),
  validate,
];
