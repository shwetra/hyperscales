// controllers/billing.controller.js

const BillingService = require('../services/billing.service');
const logger = require('../services/logger.service');

class BillingController {
  
  // ============================================
  // INVOICE CONTROLLERS
  // ============================================

  // ✅ Create Invoice
  static async createInvoice(req, res) {
    try {
      const data = req.body;
      const result = await BillingService.createInvoice(data);
      
      return res.status(200).json({
        success: true,
        message: 'Invoice created successfully',
        data: result,
      });
    } catch (error) {
      logger('❌ Create invoice error', null, error);
      return res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }

  // ✅ Get Single Invoice
  static async getInvoice(req, res) {
    try {
      const { invoiceId } = req.params;
      const result = await BillingService.getInvoice(invoiceId);
      
      return res.status(200).json({
        success: true,
        data: result,
      });
    } catch (error) {
      logger('❌ Get invoice error', null, error);
      return res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }


static async getInvoices(req, res) {
  try {
    const result = await BillingService.getInvoices(req.body);

    return res.status(200).json({
      success: true,
      data: result,
    });

  } catch (error) {
    logger("Get invoices error", null, error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
}


  // ✅ Update Invoice
  static async updateInvoice(req, res) {
    try {
      const { invoiceId } = req.params;
      const data = req.body;
      
      logger('📝 Updating invoice', { invoiceId, data });
      
      const result = await BillingService.updateInvoice(invoiceId, data);
      
      if (result && result.result === 'success') {
        return res.status(200).json({
          success: true,
          message: 'Invoice updated successfully',
          data: result,
        });
      } else {
        return res.status(400).json({
          success: false,
          message: result?.message || 'Failed to update invoice',
        });
      }
    } catch (error) {
      logger('❌ Update invoice error', null, error);
      return res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }

  // ✅ Add Invoice Payment
  static async addInvoicePayment(req, res) {
    try {
      const data = req.body;
      const result = await BillingService.addInvoicePayment(data);
      
      return res.status(200).json({
        success: true,
        message: 'Payment added successfully',
        data: result,
      });
    } catch (error) {
      logger('❌ Add invoice payment error', null, error);
      return res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }

  // ✅ Capture Payment
  static async capturePayment(req, res) {
    try {
      const { invoiceId } = req.params;
      const { amount } = req.body;
      const result = await BillingService.capturePayment(invoiceId, amount);
      
      return res.status(200).json({
        success: true,
        message: 'Payment captured successfully',
        data: result,
      });
    } catch (error) {
      logger('❌ Capture payment error', null, error);
      return res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }

  // ✅ Apply Credit to Invoice
  static async applyCredit(req, res) {
    try {
      const { invoiceId } = req.params;
      const { amount } = req.body;
      const result = await BillingService.applyCredit(invoiceId, amount);
      
      return res.status(200).json({
        success: true,
        message: 'Credit applied successfully',
        data: result,
      });
    } catch (error) {
      logger('❌ Apply credit error', null, error);
      return res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }

  // ✅ Generate Invoices
  static async generateInvoices(req, res) {
    try {
      const result = await BillingService.generateInvoices();
      
      return res.status(200).json({
        success: true,
        message: 'Invoices generated successfully',
        data: result,
      });
    } catch (error) {
      logger('❌ Generate invoices error', null, error);
      return res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }

  // ✅ Get Invoice PDF
  static async getInvoicePdf(req, res) {
    try {
      const { invoiceId } = req.params;
      const result = await BillingService.getInvoicePdf(invoiceId);
      
      if (result && result.pdf) {
        res.setHeader('Content-Type', 'application/pdf');
        res.setHeader('Content-Disposition', `attachment; filename=invoice-${invoiceId}.pdf`);
        return res.send(Buffer.from(result.pdf, 'base64'));
      }
      
      return res.status(200).json({
        success: true,
        data: result,
      });
    } catch (error) {
      logger('❌ Get invoice PDF error', null, error);
      return res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }

  // ✅ Send Invoice
  static async sendInvoice(req, res) {
    try {
      const { invoiceId } = req.params;
      const { template } = req.body;
      const result = await BillingService.sendInvoice(invoiceId, template);
      
      return res.status(200).json({
        success: true,
        message: 'Invoice sent successfully',
        data: result,
      });
    } catch (error) {
      logger('❌ Send invoice error', null, error);
      return res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }

  // ✅ Get Invoice Totals
  static async getInvoiceTotals(req, res) {
    try {
      const { clientId } = req.query;
      const result = await BillingService.getInvoiceTotals(clientId);
      
      return res.status(200).json({
        success: true,
        data: result,
      });
    } catch (error) {
      logger('❌ Get invoice totals error', null, error);
      return res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }

  // ✅ Delete/Cancel Invoice
  static async deleteInvoice(req, res) {
    try {
      const { invoiceId } = req.params;
      
      // WHMCS doesn't have direct delete, so we cancel it
      const result = await BillingService.updateInvoice(invoiceId, { status: 'Cancelled' });
      
      return res.status(200).json({
        success: true,
        message: 'Invoice cancelled successfully',
        data: result,
      });
    } catch (error) {
      logger('❌ Delete invoice error', null, error);
      return res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }

  // ============================================
  // CREDIT CONTROLLERS
  // ============================================

  static async addCredit(req, res) {
    try {
      const { clientId } = req.params;
      const { amount, description } = req.body;
      const result = await BillingService.addCredit(clientId, amount, description);
      
      return res.status(200).json({
        success: true,
        message: 'Credit added successfully',
        data: result,
      });
    } catch (error) {
      logger('❌ Add credit error', null, error);
      return res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }

  static async getCredits(req, res) {
    try {
      const { clientId } = req.params;
      const result = await BillingService.getClientCredits(clientId);
      
      return res.status(200).json({
        success: true,
        data: result,
      });
    } catch (error) {
      logger('❌ Get credits error', null, error);
      return res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }

  // ============================================
  // QUOTE CONTROLLERS
  // ============================================

  static async createQuote(req, res) {
    try {
      const data = req.body;
      const result = await BillingService.createQuote(data);
      
      return res.status(200).json({
        success: true,
        message: 'Quote created successfully',
        data: result,
      });
    } catch (error) {
      logger('❌ Create quote error', null, error);
      return res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }

  static async getQuote(req, res) {
    try {
      const { quoteId } = req.params;
      const result = await BillingService.getQuote(quoteId);
      
      return res.status(200).json({
        success: true,
        data: result,
      });
    } catch (error) {
      logger('❌ Get quote error', null, error);
      return res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }

  static async updateQuote(req, res) {
    try {
      const { quoteId } = req.params;
      const data = req.body;
      const result = await BillingService.updateQuote(quoteId, data);
      
      return res.status(200).json({
        success: true,
        message: 'Quote updated successfully',
        data: result,
      });
    } catch (error) {
      logger('❌ Update quote error', null, error);
      return res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }

  static async sendQuote(req, res) {
    try {
      const { quoteId } = req.params;
      const result = await BillingService.sendQuote(quoteId);
      
      return res.status(200).json({
        success: true,
        message: 'Quote sent successfully',
        data: result,
      });
    } catch (error) {
      logger('❌ Send quote error', null, error);
      return res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }

  static async acceptQuote(req, res) {
    try {
      const { quoteId } = req.params;
      const result = await BillingService.acceptQuote(quoteId);
      
      return res.status(200).json({
        success: true,
        message: 'Quote accepted successfully',
        data: result,
      });
    } catch (error) {
      logger('❌ Accept quote error', null, error);
      return res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }

  static async deleteQuote(req, res) {
    try {
      const { quoteId } = req.params;
      const result = await BillingService.deleteQuote(quoteId);
      
      return res.status(200).json({
        success: true,
        message: 'Quote deleted successfully',
        data: result,
      });
    } catch (error) {
      logger('❌ Delete quote error', null, error);
      return res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }

  // ============================================
  // PAYMENT METHOD CONTROLLERS
  // ============================================

  static async addPayMethod(req, res) {
    try {
      const data = req.body;
      const result = await BillingService.addPayMethod(data);
      
      return res.status(200).json({
        success: true,
        message: 'Payment method added successfully',
        data: result,
      });
    } catch (error) {
      logger('❌ Add payment method error', null, error);
      return res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }

  static async getPayMethods(req, res) {
    try {
      const { clientId } = req.params;
      const result = await BillingService.getPayMethods(clientId);
      
      return res.status(200).json({
        success: true,
        data: result,
      });
    } catch (error) {
      logger('❌ Get payment methods error', null, error);
      return res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }

  static async updatePayMethod(req, res) {
    try {
      const { methodId } = req.params;
      const data = req.body;
      const result = await BillingService.updatePayMethod(methodId, data);
      
      return res.status(200).json({
        success: true,
        message: 'Payment method updated successfully',
        data: result,
      });
    } catch (error) {
      logger('❌ Update payment method error', null, error);
      return res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }

  static async deletePayMethod(req, res) {
    try {
      const { methodId } = req.params;
      const result = await BillingService.deletePayMethod(methodId);
      
      return res.status(200).json({
        success: true,
        message: 'Payment method deleted successfully',
        data: result,
      });
    } catch (error) {
      logger('❌ Delete payment method error', null, error);
      return res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }

  // ============================================
  // TRANSACTION CONTROLLERS
  // ============================================

  static async addTransaction(req, res) {
    try {
      const data = req.body;
      const result = await BillingService.addTransaction(data);
      
      return res.status(200).json({
        success: true,
        message: 'Transaction added successfully',
        data: result,
      });
    } catch (error) {
      logger('❌ Add transaction error', null, error);
      return res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }

  static async getTransactions(req, res) {
    try {
      const { clientId } = req.query;
      const result = await BillingService.getTransactions(clientId);
      
      return res.status(200).json({
        success: true,
        data: result,
      });
    } catch (error) {
      logger('❌ Get transactions error', null, error);
      return res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }

  static async updateTransaction(req, res) {
    try {
      const { transactionId } = req.params;
      const data = req.body;
      const result = await BillingService.updateTransaction(transactionId, data);
      
      return res.status(200).json({
        success: true,
        message: 'Transaction updated successfully',
        data: result,
      });
    } catch (error) {
      logger('❌ Update transaction error', null, error);
      return res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }

  // ============================================
  // BILLABLE ITEMS CONTROLLERS
  // ============================================

  static async addBillableItem(req, res) {
    try {
      const data = req.body;
      const result = await BillingService.addBillableItem(data);
      
      return res.status(200).json({
        success: true,
        message: 'Billable item added successfully',
        data: result,
      });
    } catch (error) {
      logger('❌ Add billable item error', null, error);
      return res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }

  static async getBillableItems(req, res) {
    try {
      const { clientId } = req.query;
      const result = await BillingService.getBillableItems(clientId);
      
      return res.status(200).json({
        success: true,
        data: result,
      });
    } catch (error) {
      logger('❌ Get billable items error', null, error);
      return res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }
}

module.exports = BillingController;