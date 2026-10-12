// src/services/transaction.service.js
const Transaction = require('../Models/TransactionModel');

class TransactionService {
  // ============================================
  // CREATE TRANSACTION
  // ============================================
  static async createTransaction(data) {
    try {
      const transaction = await Transaction.create({
        whmcs_order_id: data.whmcsOrderId,
        whmcs_invoice_id: data.whmcsInvoiceId,
        product_id: data.productId,
        product_name: data.productName,
        product_type: data.productType || 'other',
        billing_cycle: data.billingCycle || 'Monthly',
        quantity: data.quantity || 1,
        config_options: data.configOptions || {},
        custom_fields: data.customFields || {},
        razorpay_order_id: data.razorpayOrderId,
        amount: data.amount,
        currency: data.currency || 'INR',
        payment_status: 'created',
        client_id: data.clientId,
        first_name: data.firstName,
        last_name: data.lastName,
        email: data.email,
        phone: data.phone,
        company: data.company,
        address_1: data.address1,
        address_2: data.address2,
        city: data.city,
        state: data.state,
        zip_code: data.zipCode,
        country: data.country || 'IN',
        base_price: data.basePrice || 0,
        config_total: data.configTotal || 0,
        subtotal: data.subtotal || 0,
        cgst_amount: data.cgstAmount || 0,
        sgst_amount: data.sgstAmount || 0,
        gst_rate: data.gstRate || 9.00,
        total_amount: data.totalAmount,
        order_status: 'pending',
        payment_gateway: data.paymentGateway || 'razorpay',
        order_date: new Date(),
        promo_code: data.promoCode,
        promo_discount: data.promoDiscount || 0,
        affiliate_id: data.affiliateId,
        notes: data.notes,
        ip_address: data.ipAddress,
        user_agent: data.userAgent,
        domain_name: data.domain,
        hostname: data.hostname,
        root_password: data.rootPassword,
        ns1_prefix: data.ns1Prefix,
        ns2_prefix: data.ns2Prefix,
      });

      return transaction;
    } catch (error) {
      console.error('Create transaction error:', error);
      throw error;
    }
  }

  // ============================================
  // UPDATE PAYMENT STATUS
  // ============================================
  static async updatePaymentStatus(razorpayOrderId, status, paymentData = {}) {
    try {
      const transaction = await Transaction.findByRazorpayOrderId(razorpayOrderId);
      
      if (!transaction) {
        throw new Error('Transaction not found');
      }

      await transaction.updatePaymentStatus(status, paymentData);
      return transaction;
    } catch (error) {
      console.error('Update payment status error:', error);
      throw error;
    }
  }

  // ============================================
  // ACCEPT ORDER
  // ============================================
  static async acceptOrder(whmcsOrderId) {
    try {
      const transaction = await Transaction.findByWhmcsOrderId(whmcsOrderId);
      
      if (!transaction) {
        throw new Error('Transaction not found');
      }

      await transaction.acceptOrder();
      return transaction;
    } catch (error) {
      console.error('Accept order error:', error);
      throw error;
    }
  }

  // ============================================
  // GET TRANSACTION DETAILS
  // ============================================
  static async getTransactionByOrderId(orderId) {
    try {
      return await Transaction.findByWhmcsOrderId(orderId);
    } catch (error) {
      console.error('Get transaction error:', error);
      throw error;
    }
  }

  static async getTransactionByPaymentId(paymentId) {
    try {
      return await Transaction.findByRazorpayPaymentId(paymentId);
    } catch (error) {
      console.error('Get transaction error:', error);
      throw error;
    }
  }

  static async getClientTransactions(clientId, page = 1, limit = 10) {
    try {
      const offset = (page - 1) * limit;
      return await Transaction.findByClientId(clientId, limit, offset);
    } catch (error) {
      console.error('Get client transactions error:', error);
      throw error;
    }
  }

  // ============================================
  // ADD REFUND
  // ============================================
  static async addRefund(whmcsOrderId, refundData) {
    try {
      const transaction = await Transaction.findByWhmcsOrderId(whmcsOrderId);
      
      if (!transaction) {
        throw new Error('Transaction not found');
      }

      await transaction.addRefund(refundData);
      return transaction;
    } catch (error) {
      console.error('Add refund error:', error);
      throw error;
    }
  }

  // ============================================
  // ADD ERROR LOG
  // ============================================
  static async addErrorLog(whmcsOrderId, error) {
    try {
      const transaction = await Transaction.findByWhmcsOrderId(whmcsOrderId);
      
      if (!transaction) {
        throw new Error('Transaction not found');
      }

      await transaction.addError(error);
      return transaction;
    } catch (error) {
      console.error('Add error log error:', error);
      throw error;
    }
  }

  // ============================================
  // GET SUMMARY
  // ============================================
  static async getSummary(startDate, endDate) {
    try {
      return await Transaction.getSummary(startDate, endDate);
    } catch (error) {
      console.error('Get summary error:', error);
      throw error;
    }
  }
}

module.exports = TransactionService;