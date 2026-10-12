const express = require("express");
const router = express.Router();
const categoryController = require("../controller/categoryController");

// Public routes
router.get("/", categoryController.getAll);
router.get("/:id", categoryController.getById);

// Admin routes (add authentication middleware)
router.post("/", categoryController.create);
router.put("/:id", categoryController.update);
router.delete("/:id", categoryController.delete);

module.exports = router;