// routes/billing.routes.js

const express = require('express');
const router = express.Router();
const AuthMiddleware = require('../middleware/auth.middleware'); 
const BillingController = require('../controller/billing.controller');


router.use(AuthMiddleware.verifyToken);
router.use(AuthMiddleware.checkApiAccess); 

// ============================================
// INVOICE ROUTES
// ============================================

router.post('/invoice', BillingController.createInvoice);
router.get('/invoice/:invoiceId', BillingController.getInvoice);
router.post('/invoices', BillingController.getInvoices);
router.put('/invoice/:invoiceId', BillingController.updateInvoice);
router.post('/invoice/:invoiceId/payment', BillingController.addInvoicePayment);
router.post('/invoice/:invoiceId/capture', BillingController.capturePayment);
router.post('/invoice/:invoiceId/credit', BillingController.applyCredit);
router.post('/invoices/generate', BillingController.generateInvoices);
router.get('/invoice/:invoiceId/pdf', BillingController.getInvoicePdf);
router.post('/invoice/:invoiceId/send', BillingController.sendInvoice);
router.get('/invoice/totals', BillingController.getInvoiceTotals);

// ============================================
// CREDIT ROUTES
// ============================================

router.post('/client/:clientId/credit', BillingController.addCredit);
router.get('/client/:clientId/credits', BillingController.getCredits);

// ============================================
// QUOTE ROUTES
// ============================================

router.post('/quote', BillingController.createQuote);
router.get('/quote/:quoteId', BillingController.getQuote);
router.put('/quote/:quoteId', BillingController.updateQuote);
router.post('/quote/:quoteId/send', BillingController.sendQuote);
router.post('/quote/:quoteId/accept', BillingController.acceptQuote);
router.delete('/quote/:quoteId', BillingController.deleteQuote);

// ============================================
// PAYMENT METHOD ROUTES
// ============================================

router.post('/payment-method', BillingController.addPayMethod);
router.get('/client/:clientId/payment-methods', BillingController.getPayMethods);
router.put('/payment-method/:methodId', BillingController.updatePayMethod);
router.delete('/payment-method/:methodId', BillingController.deletePayMethod);

// ============================================
// TRANSACTION ROUTES
// ============================================

router.post('/transaction', BillingController.addTransaction);
router.get('/transactions', BillingController.getTransactions);
router.put('/transaction/:transactionId', BillingController.updateTransaction);

// ============================================
// BILLABLE ITEMS ROUTES
// ============================================

router.post('/billable-item', BillingController.addBillableItem);
router.get('/billable-items', BillingController.getBillableItems);

module.exports = router;