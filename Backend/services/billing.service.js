// services/billing.service.js

const WhmcsService = require('./whmcs.service');

class BillingService {
  
  // ============================================
  // INVOICE MANAGEMENT
  // ============================================

  // ✅ Create Invoice
  static async createInvoice(data) {
    return await WhmcsService.apiRequest("CreateInvoice", {
      clientid: data.client_id,
      date: data.date || new Date().toISOString().split('T')[0],
      duedate: data.due_date || new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      datepaid: data.date_paid || '',
      subtotal: data.subtotal || 0,
      tax: data.tax || 0,
      taxrate: data.tax_rate || 0,
      total: data.total || 0,
      notes: data.notes || '',
      paymentmethod: data.payment_method || 'razorpay',
      sendinvoice: data.send_invoice ? 'true' : 'false',
      taxexempt: data.tax_exempt ? 'true' : 'false',
      currency: data.currency || 1,
      // Items
      itemdescription: data.items?.map(i => i.description).join('||') || '',
      itemamount: data.items?.map(i => i.amount).join('||') || '',
      itemtaxed: data.items?.map(i => i.taxed ? '1' : '0').join('||') || '',
    });
  }

  // ✅ Get Invoice
  static async getInvoice(invoiceId) {
    return await WhmcsService.apiRequest("GetInvoice", {
      invoiceid: invoiceId,
    });
  }

static async getInvoices(params = {}) {
  logger("📥 BillingService.getInvoices - Input", {
    params,
  });

  const page = Math.max(
    parseInt(params.page) || 1,
    1
  );

  const limit = Math.max(
    parseInt(params.limit) || 25,
    1
  );

  const limitstart = (page - 1) * limit;

  const requestParams = {
    limitstart,
    limitnum: limit,
  };

  if (params.status) {
    requestParams.status = params.status;
  }

  if (params.clientId) {
    requestParams.userid = params.clientId;
  }

  if (params.orderby) {
    requestParams.orderby = params.orderby;
  }

  if (params.order) {
    requestParams.order = params.order;
  }

  logger("📡 WHMCS GetInvoices params", {
    requestParams,
  });

  const result = await WhmcsService.apiRequest(
    "GetInvoices",
    requestParams
  );

  return {
    ...result,

    startnumber: limitstart,

    pagination: {
      page,
      limit,
      totalItems: parseInt(
        result.totalresults || 0
      ),
      totalPages: Math.ceil(
        parseInt(result.totalresults || 0) / limit
      ),
    },
  };
}


  // ✅ Update Invoice
  static async updateInvoice(invoiceId, data) {
    return await WhmcsService.apiRequest("UpdateInvoice", {
      invoiceid: invoiceId,
      date: data.date,
      duedate: data.due_date,
      notes: data.notes,
      paymentmethod: data.payment_method,
      status: data.status,
      taxrate: data.tax_rate,
      // Items
      itemdescription: data.items?.map(i => i.description).join('||') || '',
      itemamount: data.items?.map(i => i.amount).join('||') || '',
      itemtaxed: data.items?.map(i => i.taxed ? '1' : '0').join('||') || '',
    });
  }

  // ✅ Add Invoice Payment
  static async addInvoicePayment(data) {
    return await WhmcsService.apiRequest("AddInvoicePayment", {
      invoiceid: data.invoice_id,
      amount: data.amount,
      gateway: data.gateway || 'razorpay',
      transid: data.transaction_id || '',
      date: data.date || new Date().toISOString().split('T')[0],
      fees: data.fees || 0,
    });
  }

  // ✅ Capture Payment
  static async capturePayment(invoiceId, amount = null) {
    // First get the invoice
    const invoice = await this.getInvoice(invoiceId);
    
    if (!invoice || invoice.result !== 'success') {
      throw new Error('Invoice not found');
    }

    const captureAmount = amount || invoice.total || 0;
    
    // Create payment
    return await this.addInvoicePayment({
      invoice_id: invoiceId,
      amount: captureAmount,
      gateway: 'razorpay',
      transaction_id: `CAP-${Date.now()}`,
    });
  }

  // ✅ Apply Credit to Invoice
  static async applyCredit(invoiceId, amount) {
    return await WhmcsService.apiRequest("ApplyCredit", {
      invoiceid: invoiceId,
      amount: amount,
    });
  }

  // ✅ Gen Invoices (Generate Recurring Invoices)
  static async generateInvoices() {
    return await WhmcsService.apiRequest("GenInvoices", {});
  }

  // ============================================
  // CREDIT MANAGEMENT
  // ============================================

  // ✅ Add Credit to Client
  static async addCredit(clientId, amount, description = '') {
    return await WhmcsService.apiRequest("AddCredit", {
      clientid: clientId,
      amount: amount,
      description: description,
    });
  }

  // ✅ Get Client Credits
  static async getClientCredits(clientId) {
    return await WhmcsService.apiRequest("GetCredits", {
      clientid: clientId,
    });
  }

  // ============================================
  // QUOTE MANAGEMENT
  // ============================================

  // ✅ Create Quote
  static async createQuote(data) {
    return await WhmcsService.apiRequest("CreateQuote", {
      clientid: data.client_id,
      subject: data.subject || 'Quote',
      date: data.date || new Date().toISOString().split('T')[0],
      validuntil: data.valid_until || new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      stage: data.stage || 'Draft',
      currency: data.currency || 1,
      // Items
      itemdescription: data.items?.map(i => i.description).join('||') || '',
      itemamount: data.items?.map(i => i.amount).join('||') || '',
      itemtaxed: data.items?.map(i => i.taxed ? '1' : '0').join('||') || '',
    });
  }

  // ✅ Get Quote
  static async getQuote(quoteId) {
    return await WhmcsService.apiRequest("GetQuote", {
      quoteid: quoteId,
    });
  }

  // ✅ Update Quote
  static async updateQuote(quoteId, data) {
    return await WhmcsService.apiRequest("UpdateQuote", {
      quoteid: quoteId,
      subject: data.subject,
      date: data.date,
      validuntil: data.valid_until,
      stage: data.stage,
      // Items
      itemdescription: data.items?.map(i => i.description).join('||') || '',
      itemamount: data.items?.map(i => i.amount).join('||') || '',
      itemtaxed: data.items?.map(i => i.taxed ? '1' : '0').join('||') || '',
    });
  }

  // ✅ Send Quote
  static async sendQuote(quoteId) {
    return await WhmcsService.apiRequest("SendQuote", {
      quoteid: quoteId,
    });
  }

  // ✅ Accept Quote
  static async acceptQuote(quoteId) {
    return await WhmcsService.apiRequest("AcceptQuote", {
      quoteid: quoteId,
    });
  }

  // ✅ Delete Quote
  static async deleteQuote(quoteId) {
    return await WhmcsService.apiRequest("DeleteQuote", {
      quoteid: quoteId,
    });
  }

  // ============================================
  // PAYMENT METHODS
  // ============================================

  // ✅ Add Payment Method
  static async addPayMethod(data) {
    return await WhmcsService.apiRequest("AddPayMethod", {
      clientid: data.client_id,
      type: data.type || 'CreditCard',
      gateway: data.gateway || 'razorpay',
      cardnumber: data.card_number,
      cardtype: data.card_type,
      expiry: data.expiry,
      start: data.start || '',
      issuenumber: data.issue_number || '',
    });
  }

  // ✅ Get Payment Methods
  static async getPayMethods(clientId) {
    return await WhmcsService.apiRequest("GetPayMethods", {
      clientid: clientId,
    });
  }

  // ✅ Update Payment Method
  static async updatePayMethod(methodId, data) {
    return await WhmcsService.apiRequest("UpdatePayMethod", {
      paymethodid: methodId,
      cardnumber: data.card_number,
      cardtype: data.card_type,
      expiry: data.expiry,
      start: data.start || '',
    });
  }

  // ✅ Delete Payment Method
  static async deletePayMethod(methodId) {
    return await WhmcsService.apiRequest("DeletePayMethod", {
      paymethodid: methodId,
    });
  }

  // ============================================
  // TRANSACTION MANAGEMENT
  // ============================================

  // ✅ Add Transaction
  static async addTransaction(data) {
    return await WhmcsService.apiRequest("AddTransaction", {
      clientid: data.client_id,
      date: data.date || new Date().toISOString().split('T')[0],
      description: data.description || '',
      amountin: data.amount_in || 0,
      amountout: data.amount_out || 0,
      fees: data.fees || 0,
      currency: data.currency || 1,
      rate: data.rate || 1,
      transid: data.transaction_id || '',
      gateway: data.gateway || 'razorpay',
    });
  }

  // ✅ Get Transactions
  static async getTransactions(clientId = null) {
    const params = {};
    if (clientId) params.clientid = clientId;
    
    return await WhmcsService.apiRequest("GetTransactions", params);
  }

  // ✅ Update Transaction
  static async updateTransaction(transactionId, data) {
    return await WhmcsService.apiRequest("UpdateTransaction", {
      transid: transactionId,
      date: data.date,
      description: data.description,
      amountin: data.amount_in,
      amountout: data.amount_out,
      fees: data.fees,
      gateway: data.gateway,
    });
  }

  // ============================================
  // BILLABLE ITEMS
  // ============================================

  // ✅ Add Billable Item
  static async addBillableItem(data) {
    return await WhmcsService.apiRequest("AddBillableItem", {
      clientid: data.client_id,
      description: data.description,
      amount: data.amount,
      hours: data.hours || 0,
      invoiceaction: data.invoice_action || 'noinvoice',
    });
  }

  // ✅ Get Billable Items
  static async getBillableItems(clientId = null) {
    const params = {};
    if (clientId) params.clientid = clientId;
    
    return await WhmcsService.apiRequest("GetBillableItems", params);
  }

  // ============================================
  // BILLING UTILITIES
  // ============================================

  // ✅ Get Invoice PDF
  static async getInvoicePdf(invoiceId) {
    return await WhmcsService.apiRequest("GetInvoicePdf", {
      invoiceid: invoiceId,
    });
  }

  // ✅ Send Invoice
  static async sendInvoice(invoiceId, template = 'Invoice') {
    return await WhmcsService.apiRequest("SendInvoice", {
      invoiceid: invoiceId,
      template: template,
    });
  }

  // ✅ Get Invoice Status
  static async getInvoiceStatus(invoiceId) {
    const invoice = await this.getInvoice(invoiceId);
    return invoice?.status || 'unknown';
  }

  // ✅ Get Invoice Totals
  static async getInvoiceTotals(clientId = null) {
    const params = { gettotals: true };
    if (clientId) params.clientid = clientId;
    
    return await WhmcsService.apiRequest("GetInvoices", params);
  }
}

module.exports = BillingService;