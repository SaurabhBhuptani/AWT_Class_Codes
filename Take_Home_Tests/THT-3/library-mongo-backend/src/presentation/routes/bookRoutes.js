const { body, param, query } = require("express-validator");
const authenticate = require("../middleware/auth");
const requireRole = require("../middleware/role");
const validateRequest = require("../middleware/validate");
const createBookController = require("../controllers/bookController");

module.exports = (container) => {
  const router = require("express").Router();
  const controller = createBookController(container.useCases);

  router.get(
    "/",
    authenticate,
    requireRole("librarian"),
    [
      query("search").optional().trim(),
      query("category").optional().trim(),
      query("availability").optional().isIn(["available", "out"]).withMessage("availability must be available or out"),
      query("page").optional().isInt({ min: 1 }).toInt(),
      query("limit").optional().isInt({ min: 1, max: 100 }).toInt(),
      query("sortBy").optional().trim(),
      query("order").optional().isIn(["asc", "desc"]),
    ],
    validateRequest,
    controller.list
  );

  router.get("/:id", authenticate, requireRole("librarian"), [param("id").isMongoId().withMessage("Invalid book id")], validateRequest, controller.getById);

  router.post(
    "/",
    authenticate,
    requireRole("librarian"),
    [
      body("title").trim().isLength({ min: 2 }).withMessage("Title is required"),
      body("author").trim().isLength({ min: 2 }).withMessage("Author is required"),
      body("isbn").trim().isLength({ min: 3 }).withMessage("ISBN is required"),
      body("totalCopies").isInt({ min: 1 }).withMessage("totalCopies must be at least 1").toInt(),
      body("availableCopies").optional().isInt({ min: 0 }).withMessage("availableCopies must be numeric").toInt(),
      body("category").optional().trim(),
      body("tags").optional().isArray().withMessage("tags must be an array"),
    ],
    validateRequest,
    controller.create
  );

  router.put(
    "/:id",
    authenticate,
    requireRole("librarian"),
    [param("id").isMongoId().withMessage("Invalid book id")],
    validateRequest,
    controller.update
  );

  router.delete(
    "/:id",
    authenticate,
    requireRole("librarian"),
    [param("id").isMongoId().withMessage("Invalid book id")],
    validateRequest,
    controller.remove
  );

  return router;
};
