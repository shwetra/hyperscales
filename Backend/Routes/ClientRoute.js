const express = require("express");
const router = express.Router();
const ClientController = require("../controller/ClientController");
const { uploadSingle } = require("../middleware/upload");
router.get("/active", ClientController.getActiveClients);
router.get("/", ClientController.getAllClients);
router.get("/:id", ClientController.getClientById);
router.post("/", uploadSingle, ClientController.createClient);
router.put("/:id", uploadSingle, ClientController.updateClient);
router.delete("/:id", ClientController.deleteClient);
router.patch("/:id/toggle-status", ClientController.toggleStatus);
router.patch("/:id/order", ClientController.updateDisplayOrder);
router.patch("/bulk-order", ClientController.bulkUpdateDisplayOrder);

module.exports = router;