const { param } = require("express-validator");
const authenticate = require("../middleware/auth");
const requireRole = require("../middleware/role");
const validateRequest = require("../middleware/validate");
const createReportController = require("../controllers/reportController");

module.exports = (container) => {
  const router = require("express").Router();
  const controller = createReportController(container.useCases);

  router.get("/overdue", authenticate, requireRole("librarian"), controller.overdue);
  router.get("/popular-books", authenticate, requireRole("librarian"), controller.popularBooks);
  router.get("/user-history/:userId", authenticate, requireRole("librarian"), [param("userId").isMongoId()], validateRequest, controller.userHistory);
  router.get("/inventory", authenticate, requireRole("librarian"), controller.inventory);

  return router;
};
