const { body, param, query } = require("express-validator");
const authenticate = require("../middleware/auth");
const requireRole = require("../middleware/role");
const validateRequest = require("../middleware/validate");
const createUserController = require("../controllers/userController");

module.exports = (container) => {
  const router = require("express").Router();
  const controller = createUserController(container.useCases);

  router.get("/", authenticate, requireRole("librarian"), validateRequest, controller.list);
  router.get("/me", authenticate, controller.me);
  router.get("/:id", authenticate, requireRole("librarian"), [param("id").isMongoId()], validateRequest, controller.getById);

  router.put(
    "/:id",
    authenticate,
    requireRole("librarian"),
    [
      param("id").isMongoId(),
      body("name").optional().trim().isLength({ min: 2 }),
      body("email").optional().trim().isEmail().normalizeEmail(),
      body("role").optional().isIn(["student", "librarian"]),
      body("studentId").optional().trim(),
    ],
    validateRequest,
    controller.update
  );

  router.delete("/:id", authenticate, requireRole("librarian"), [param("id").isMongoId()], validateRequest, controller.remove);

  return router;
};
