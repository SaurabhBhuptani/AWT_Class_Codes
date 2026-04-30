const { body, param, query } = require("express-validator");
const authenticate = require("../middleware/auth");
const requireRole = require("../middleware/role");
const validateRequest = require("../middleware/validate");
const createTransactionController = require("../controllers/transactionController");

module.exports = (container) => {
  const router = require("express").Router();
  const controller = createTransactionController(container.useCases);

  router.get("/", authenticate, requireRole("librarian"), [
    query("page").optional().isInt({ min: 1 }).toInt(),
    query("limit").optional().isInt({ min: 1, max: 100 }).toInt(),
  ], validateRequest, controller.list);

  router.post(
    "/issue",
    authenticate,
    requireRole("librarian"),
    [
      body("bookId").isMongoId().withMessage("Valid bookId is required"),
      body("userId").isMongoId().withMessage("Valid userId is required"),
      body("issueDate").optional().isISO8601().toDate(),
    ],
    validateRequest,
    controller.issue
  );

  router.post(
    "/renew",
    authenticate,
    requireRole("librarian"),
    [
      body("transactionId").isMongoId().withMessage("Valid transactionId is required"),
      body("extraDays").optional().isInt({ min: 1, max: 60 }).toInt(),
    ],
    validateRequest,
    controller.renew
  );

  router.post(
    "/return",
    authenticate,
    requireRole("librarian"),
    [
      body("transactionId").isMongoId().withMessage("Valid transactionId is required"),
      body("returnDate").optional().isISO8601().toDate(),
    ],
    validateRequest,
    controller.returnBook
  );

  return router;
};
