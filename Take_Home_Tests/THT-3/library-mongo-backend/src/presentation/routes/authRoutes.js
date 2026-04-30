const { body } = require("express-validator");
const validateRequest = require("../middleware/validate");
const authenticate = require("../middleware/auth");
const createAuthController = require("../controllers/authController");

module.exports = (container) => {
  const router = require("express").Router();
  const controller = createAuthController(container.useCases);

  router.post(
    "/register",
    [
      body("name").trim().isLength({ min: 2 }).withMessage("Name must be at least 2 characters"),
      body("email").trim().isEmail().withMessage("Valid email is required").normalizeEmail(),
      body("password").isLength({ min: 6 }).withMessage("Password must be at least 6 characters"),
      body("role").optional().isIn(["student", "librarian"]).withMessage("Invalid role"),
      body("studentId").optional().trim().isLength({ min: 2 }).withMessage("Student ID must be valid"),
    ],
    validateRequest,
    controller.register
  );

  router.post(
    "/login",
    [
      body("email").trim().isEmail().withMessage("Valid email is required").normalizeEmail(),
      body("password").notEmpty().withMessage("Password is required"),
    ],
    validateRequest,
    controller.login
  );

  router.get("/me", authenticate, controller.me);

  return router;
};
