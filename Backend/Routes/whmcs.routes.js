
const express = require("express");
const router = express.Router();
const WhmcsController = require("../controller/whmcs.controller");

// ============================================
// PRODUCT ROUTES
// ============================================
router.get("/products", WhmcsController.getProducts);
router.get("/product-groups", WhmcsController.getProductGroups);
router.get("/product/:pid", WhmcsController.getProductDetails);
router.get("/detailsaal", WhmcsController.getAllClientsData);
router.post("/detailsadd", WhmcsController.syncClients);



// ============================================
// CLIENT ROUTES
// ============================================
router.get("/clients", WhmcsController.getClients);
router.get("/client/:clientId", WhmcsController.getClientDetails);
router.post("/client", WhmcsController.addClient);
router.put("/client/:clientId", WhmcsController.updateClient);
router.put("/client/:clientId/password", WhmcsController.updateClientPassword);
router.post("/client/login", WhmcsController.validateLogin);
router.get("/client/:clientId/products", WhmcsController.getClientProducts);

// ============================================
// ORDER ROUTES
// ============================================
router.post("/order", WhmcsController.addOrder);
router.post("/order/accept", WhmcsController.acceptOrder);
router.get("/order/:orderId", WhmcsController.getOrderStatus);
router.get("/orders", WhmcsController.getOrders);
router.get("/client/:clientId/orders", WhmcsController.getClientOrders);

// ============================================
// PAYMENT & TRANSACTION ROUTES
// ============================================
router.post("/create-order", WhmcsController.createOrderWithPayment);
router.post("/verify-payment", WhmcsController.verifyPaymentAndAcceptOrder);
router.get("/transaction/:orderId", WhmcsController.getTransaction);
router.get("/client/:clientId/transactions", WhmcsController.getClientTransactions);
router.get("/transactions/summary", WhmcsController.getTransactionSummary);


// ============================================
// INVOICE ROUTES
// ============================================
router.get("/invoice/:invoiceId", WhmcsController.getInvoice);
router.post("/invoice/payment", WhmcsController.addInvoicePayment);
router.get("/client/:clientId/invoices", WhmcsController.getInvoices);

// ============================================
// DOMAIN ROUTES
// ============================================
router.get("/domains", WhmcsController.getDomains);
router.get("/client/:clientId/domains", WhmcsController.getClientDomains);

// ============================================
// TICKET ROUTES
// ============================================
router.get("/client/:clientId/tickets", WhmcsController.getTickets);
router.post("/ticket", WhmcsController.openTicket);
router.post("/ticket/reply", WhmcsController.addTicketReply);

// ============================================
// USER PERMISSION ROUTES
// ============================================
router.get("/user/:userId/permissions", WhmcsController.getUserPermissions);
router.put("/user/permissions", WhmcsController.updateUserPermissions);





// AutoPay
router.post("/create-autopay", WhmcsController.createAutoPaySubscription);
router.post("/autopay/cancel", WhmcsController.cancelAutoPay);
router.post("/verify-autopay", WhmcsController.verifyAutoPay);

module.exports = router;