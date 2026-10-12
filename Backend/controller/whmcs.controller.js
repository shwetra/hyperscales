
const WhmcsService = require("../services/whmcs.service");
const Transaction = require('../Models/TransactionModel');
const RazorpayService = require("../services/razorpay.service");
const logger = require("../services/logger.service");
const User = require("../Models/User");
const { findOrCreatePlan } = require("../helpers//plan.helper");

class WhmcsController {
 
  static async addClient(req, res) {
    try {
      logger('📝 Add client request', { body: req.body });
      const data = await WhmcsService.addClient(req.body);
      
      if (data.result === 'success') {
        logger('✅ Client created', { clientid: data.clientid });
        res.status(200).json({
          success: true,
          clientid: data.clientid,
          message: 'Client created successfully',
          data: data,
        });
      } else {
        logger('❌ Client creation failed', { message: data.message });
        res.status(400).json({
          success: false,
          message: data.message || 'Failed to create client',
        });
      }
    } catch (error) {
      logger('❌ Add client error', null, error);
      res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }

  static async validateLogin(req, res) {
    try {
      const { email, password } = req.body;
      logger('🔐 Login attempt', { email });
      
      const data = await WhmcsService.validateLogin(email, password);
      
      if (data.result === 'success') {
        logger('✅ Login successful', { userId: data.userid, clientId: data.clientid });
        res.status(200).json({
          success: true,
          userId: data.userid,
          clientId: data.clientid,
          message: 'Login successful',
          data: data,
        });
      } else {
        logger('❌ Login failed', { email, message: data.message });
        res.status(401).json({
          success: false,
          message: data.message || 'Invalid credentials',
        });
      }
    } catch (error) {
      logger('❌ Login error', null, error);
      res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }

  static async getClientDetails(req, res) {
    try {
      const { clientId } = req.params;
      logger('📋 Get client details', { clientId });
      
      const data = await WhmcsService.getClientDetails(clientId);
      
      if (data.result === 'success') {
        res.status(200).json({
          success: true,
          data: data,
        });
      } else {
        res.status(404).json({
          success: false,
          message: data.message || 'Client not found',
        });
      }
    } catch (error) {
      logger('❌ Get client details error', null, error);
      res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }



static async updateClient(req, res) {
    try {
      const { clientId } = req.params;
      logger('📝 Update client', { clientId, data: req.body });
      
       
      const data = await WhmcsService.updateClient(clientId, req.body);
      
      if (data.result === 'success') {
        logger('✅ Client updated', { clientId });
        res.status(200).json({
          success: true,
          message: 'Client updated successfully',
          data: data,
        });
      } else {
        res.status(400).json({
          success: false,
          message: data.message || 'Failed to update client',
        });
      }
    } catch (error) {
      logger('❌ Update client error', null, error);
      res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }



  static async updateClientPassword(req, res) {
    try {
      const { clientId } = req.params;
      const { newPassword } = req.body;
      logger('🔑 Update password', { clientId });
      
      const data = await WhmcsService.updateClientPassword(clientId, newPassword);
      
      if (data.result === 'success') {
        logger('✅ Password updated', { clientId });
        res.status(200).json({
          success: true,
          message: 'Password updated successfully',
          data: data,
        });
      } else {
        res.status(400).json({
          success: false,
          message: data.message || 'Failed to update password',
        });
      }
    } catch (error) {
      logger('❌ Update password error', null, error);
      res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }

  static async getClientProducts(req, res) {
    try {
      const { clientId } = req.params;
      logger('📦 Get client products', { clientId });
      
      const data = await WhmcsService.getClientProducts(clientId);
      
      if (data.result === 'success') {
        res.status(200).json({
          success: true,
          data: data,
        });
      } else {
        res.status(404).json({
          success: false,
          message: data.message || 'No products found',
        });
      }
    } catch (error) {
      logger('❌ Get client products error', null, error);
      res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }

  // ============================================
  // PRODUCT METHODS
  // ============================================

  static async getProducts(req, res) {
    try {
      logger('📦 Get products');
      const data = await WhmcsService.getProducts();
      
      if (data.result === 'success') {
        res.status(200).json({
          success: true,
          data: data,
        });
      } else {
        res.status(404).json({
          success: false,
          message: data.message || 'No products found',
        });
      }
    } catch (error) {
      logger('❌ Get products error', null, error);
      res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }

  static async getProductDetails(req, res) {
    try {
      const { pid } = req.params;
      logger('📦 Get product details', { pid });
      
      const data = await WhmcsService.getProductDetails(pid);
      
      if (data.result === 'success') {
        res.status(200).json({
          success: true,
          data: data,
        });
      } else {
        res.status(404).json({
          success: false,
          message: data.message || 'Product not found',
        });
      }
    } catch (error) {
      logger('❌ Get product details error', null, error);
      res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }

  static async getProductGroups(req, res) {
    try {
      logger('📦 Get product groups');
      const data = await WhmcsService.getProductGroups();
      
      if (data.result === 'success') {
        res.status(200).json({
          success: true,
          data: data,
        });
      } else {
        res.status(404).json({
          success: false,
          message: data.message || 'No product groups found',
        });
      }
    } catch (error) {
      logger('❌ Get product groups error', null, error);
      res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }


static async addOrder(req, res) {
  try {
    logger('📦 Add order request', { body: req.body });
    
    // Just pass the request body directly to WHMCS
    const data = await WhmcsService.addOrder(req.body);
    
    if (data.result === 'success') {
      logger('✅ Order created', { 
        orderid: data.orderid, 
        invoiceid: data.invoiceid 
      });
      
      res.status(200).json({
        success: true,
        orderid: data.orderid,
        invoiceid: data.invoiceid,
        message: `Order #${data.orderid} created successfully`,
        data: data,
      });
    } else {
      logger('❌ Order creation failed', { message: data.message });
      res.status(400).json({
        success: false,
        message: data.message || 'Failed to create order',
      });
    }
  } catch (error) {
    logger('❌ Add order error', null, error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
}




  static async acceptOrder(req, res) {
    try {
      const { orderid, paymentmethod = 'razorpay', sendemail = true } = req.body;
      logger('✅ Accept order request', { orderid, paymentmethod });
      
      const data = await WhmcsService.acceptOrder(orderid, paymentmethod, sendemail);
      
      if (data.result === 'success') {
        logger('✅ Order accepted', { orderid: data.orderid });
        res.status(200).json({
          success: true,
          orderid: data.orderid,
          invoiceid: data.invoiceid,
          message: `Order #${data.orderid} accepted successfully`,
          data: data,
        });
      } else {
        logger('❌ Order acceptance failed', { orderid, message: data.message });
        res.status(400).json({
          success: false,
          message: data.message || 'Failed to accept order',
        });
      }
    } catch (error) {
      logger('❌ Accept order error', null, error);
      res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }

  static async getOrderStatus(req, res) {
    try {
      const { orderId } = req.params;
      logger('📋 Get order status', { orderId });
      
      const data = await WhmcsService.getOrderStatus(orderId);
      
      if (data.result === 'success') {
        res.status(200).json({
          success: true,
          data: data,
        });
      } else {
        res.status(404).json({
          success: false,
          message: data.message || 'Order not found',
        });
      }
    } catch (error) {
      logger('❌ Get order status error', null, error);
      res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }

  static async getOrders(req, res) {
    try {
      logger('📋 Get orders');
      const data = await WhmcsService.getOrders();
      
      if (data.result === 'success') {
        res.status(200).json({
          success: true,
          data: data,
        });
      } else {
        res.status(404).json({
          success: false,
          message: data.message || 'No orders found',
        });
      }
    } catch (error) {
      logger('❌ Get orders error', null, error);
      res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }

  static async getClientOrders(req, res) {
    try {
      const { clientId } = req.params;
      logger('📋 Get client orders', { clientId });
      
      const data = await WhmcsService.getClientOrders(clientId);
      
      if (data.result === 'success') {
        res.status(200).json({
          success: true,
          data: data,
        });
      } else {
        res.status(404).json({
          success: false,
          message: data.message || 'No orders found for this client',
        });
      }
    } catch (error) {
      logger('❌ Get client orders error', null, error);
      res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }

  // ============================================
  // INVOICE METHODS (For Payment)
  // ============================================

  static async getInvoice(req, res) {
    try {
      const { invoiceId } = req.params;
      logger('📋 Get invoice', { invoiceId });
      
      const data = await WhmcsService.getInvoice(invoiceId);
      
      if (data.result === 'success') {
        res.status(200).json({
          success: true,
          data: data,
        });
      } else {
        res.status(404).json({
          success: false,
          message: data.message || 'Invoice not found',
        });
      }
    } catch (error) {
      logger('❌ Get invoice error', null, error);
      res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }

  static async addInvoicePayment(req, res) {
    try {
      logger('💳 Add invoice payment', { body: req.body });
      const data = await WhmcsService.addInvoicePayment(req.body);
      
      if (data.result === 'success') {
        logger('✅ Payment added', { invoiceid: req.body.invoiceid });
        res.status(200).json({
          success: true,
          message: 'Payment added successfully',
          data: data,
        });
      } else {
        logger('❌ Payment addition failed', { message: data.message });
        res.status(400).json({
          success: false,
          message: data.message || 'Failed to add payment',
        });
      }
    } catch (error) {
      logger('❌ Add invoice payment error', null, error);
      res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }

  static async getInvoices(req, res) {
    try {
      const { clientId } = req.params;
      logger('📋 Get invoices', { clientId });
      
      const data = await WhmcsService.getInvoices(clientId);
      
      if (data.result === 'success') {
        res.status(200).json({
          success: true,
          data: data,
        });
      } else {
        res.status(404).json({
          success: false,
          message: data.message || 'No invoices found',
        });
      }
    } catch (error) {
      logger('❌ Get invoices error', null, error);
      res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }

  // ============================================
  // DOMAIN METHODS
  // ============================================

  static async getDomains(req, res) {
    try {
      logger('🌐 Get domains');
      const data = await WhmcsService.getDomains();
      
      if (data.result === 'success') {
        res.status(200).json({
          success: true,
          data: data,
        });
      } else {
        res.status(404).json({
          success: false,
          message: data.message || 'No domains found',
        });
      }
    } catch (error) {
      logger('❌ Get domains error', null, error);
      res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }

  static async getClientDomains(req, res) {
    try {
      const { clientId } = req.params;
      logger('🌐 Get client domains', { clientId });
      
      const data = await WhmcsService.getClientDomains(clientId);
      
      if (data.result === 'success') {
        res.status(200).json({
          success: true,
          data: data,
        });
      } else {
        res.status(404).json({
          success: false,
          message: data.message || 'No domains found for this client',
        });
      }
    } catch (error) {
      logger('❌ Get client domains error', null, error);
      res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }

  // ============================================
  // TICKET METHODS
  // ============================================

  static async getTickets(req, res) {
    try {
      const { clientId } = req.params;
      logger('🎫 Get tickets', { clientId });
      
      const data = await WhmcsService.getTickets(clientId);
      
      if (data.result === 'success') {
        res.status(200).json({
          success: true,
          data: data,
        });
      } else {
        res.status(404).json({
          success: false,
          message: data.message || 'No tickets found',
        });
      }
    } catch (error) {
      logger('❌ Get tickets error', null, error);
      res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }

  static async openTicket(req, res) {
    try {
      logger('🎫 Open ticket', { body: req.body });
      const data = await WhmcsService.openTicket(req.body);
      
      if (data.result === 'success') {
        logger('✅ Ticket created', { ticketid: data.ticketid });
        res.status(200).json({
          success: true,
          ticketid: data.ticketid,
          message: 'Ticket created successfully',
          data: data,
        });
      } else {
        logger('❌ Ticket creation failed', { message: data.message });
        res.status(400).json({
          success: false,
          message: data.message || 'Failed to create ticket',
        });
      }
    } catch (error) {
      logger('❌ Open ticket error', null, error);
      res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }

  static async addTicketReply(req, res) {
    try {
      logger('🎫 Add ticket reply', { body: req.body });
      const data = await WhmcsService.addTicketReply(req.body);
      
      if (data.result === 'success') {
        logger('✅ Reply added', { ticketid: req.body.ticketid });
        res.status(200).json({
          success: true,
          message: 'Reply added successfully',
          data: data,
        });
      } else {
        logger('❌ Reply addition failed', { message: data.message });
        res.status(400).json({
          success: false,
          message: data.message || 'Failed to add reply',
        });
      }
    } catch (error) {
      logger('❌ Add ticket reply error', null, error);
      res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }

  // ============================================
  // USER PERMISSION METHODS
  // ============================================

  static async getUserPermissions(req, res) {
    try {
      const { userId } = req.params;
      logger('🔑 Get user permissions', { userId });
      
      const data = await WhmcsService.getUserPermissions(userId);
      
      if (data.result === 'success') {
        res.status(200).json({
          success: true,
          data: data,
        });
      } else {
        res.status(404).json({
          success: false,
          message: data.message || 'User not found',
        });
      }
    } catch (error) {
      logger('❌ Get user permissions error', null, error);
      res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }

  static async updateUserPermissions(req, res) {
    try {
      logger('🔑 Update user permissions', { body: req.body });
      const data = await WhmcsService.updateUserPermissions(req.body);
      
      if (data.result === 'success') {
        logger('✅ Permissions updated', { userid: req.body.userid });
        res.status(200).json({
          success: true,
          message: 'Permissions updated successfully',
          data: data,
        });
      } else {
        res.status(400).json({
          success: false,
          message: data.message || 'Failed to update permissions',
        });
      }
    } catch (error) {
      logger('❌ Update user permissions error', null, error);
      res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }

  // ============================================
  // CLIENTS (List All)
  // ============================================
  static async getClients(req, res) {
    try {
      const { limitstart = 0, limitnum = 25 } = req.query;
      logger('📋 Get clients', { limitstart, limitnum });
      
      const data = await WhmcsService.getClients(limitstart, limitnum);
      
      if (data.result === 'success') {
        res.status(200).json({
          success: true,
          data: data,
        });
      } else {
        res.status(404).json({
          success: false,
          message: data.message || 'No clients found',
        });
      }
    } catch (error) {
      logger('❌ Get clients error', null, error);
      res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }
  // ============================================
  // RAZORPAY PAYMENT & ORDER FLOW
  // ============================================



  // Get Transaction by Order ID
  static async getTransaction(req, res) {
    try {
      const { orderId } = req.params;

      if (!orderId) {
        return res.status(400).json({
          success: false,
          message: 'Order ID is required',
        });
      }

      logger('📋 Get transaction', { orderId });
      const transaction = await Transaction.findOne({
        where: { whmcs_order_id: orderId },
      });

      if (!transaction) {
        logger('❌ Transaction not found', { orderId });
        return res.status(404).json({
          success: false,
          message: 'Transaction not found',
        });
      }

      res.status(200).json({
        success: true,
        data: transaction,
      });
    } catch (error) {
      logger('❌ Get transaction error', null, error);
      res.status(500).json({
        success: false,
        message: error.message || 'Failed to get transaction',
      });
    }
  }

  // Get Client Transactions
  static async getClientTransactions(req, res) {
    try {
      const { clientId } = req.params;
      const { page = 1, limit = 10 } = req.query;

      if (!clientId) {
        return res.status(400).json({
          success: false,
          message: 'Client ID is required',
        });
      }

      logger('📋 Get client transactions', { clientId, page, limit });

      const offset = (page - 1) * limit;

      const { count, rows } = await Transaction.findAndCountAll({
        where: { client_id: clientId },
        order: [['created_at', 'DESC']],
        limit: parseInt(limit),
        offset: parseInt(offset),
      });

      res.status(200).json({
        success: true,
        data: {
          transactions: rows,
          total: count,
          page: parseInt(page),
          totalPages: Math.ceil(count / limit),
        },
      });
    } catch (error) {
      logger('❌ Get client transactions error', null, error);
      res.status(500).json({
        success: false,
        message: error.message || 'Failed to get client transactions',
      });
    }
  }

  // Get Transaction Summary
  static async getTransactionSummary(req, res) {
    try {
      const { startDate, endDate } = req.query;
      logger('📊 Get transaction summary', { startDate, endDate });

      const [result] = await Transaction.sequelize.query(`
        SELECT 
          COUNT(*) as total_transactions,
          SUM(total_amount) as total_amount,
          SUM(CASE WHEN payment_status = 'captured' THEN total_amount ELSE 0 END) as captured_amount,
          SUM(CASE WHEN payment_status = 'failed' THEN total_amount ELSE 0 END) as failed_amount,
          COUNT(CASE WHEN payment_status = 'captured' THEN 1 END) as successful_payments,
          COUNT(CASE WHEN payment_status = 'failed' THEN 1 END) as failed_payments,
          COUNT(CASE WHEN order_status = 'active' THEN 1 END) as active_orders,
          COUNT(CASE WHEN order_status = 'pending' THEN 1 END) as pending_orders
        FROM transactions
        WHERE created_at BETWEEN :startDate AND :endDate
      `, {
        replacements: {
          startDate: startDate || new Date(Date.now() - 30 * 24 * 60 * 60 * 1000),
          endDate: endDate || new Date(),
        },
        type: Transaction.sequelize.QueryTypes.SELECT,
      });

      res.status(200).json({
        success: true,
        data: result,
      });
    } catch (error) {
      logger('❌ Get transaction summary error', null, error);
      res.status(500).json({
        success: false,
        message: error.message || 'Failed to get summary',
      });
    }
  }







static async verifyPaymentAndAcceptOrder(req, res) {
  try {
    const {
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
    } = req.body;

    // =====================================================
    // STEP 1: VALIDATE RAZORPAY DATA
    // =====================================================

    logger("🔐 Payment verification started", {
      razorpay_order_id,
      razorpay_payment_id,
    });

    if (
      !razorpay_order_id ||
      !razorpay_payment_id ||
      !razorpay_signature
    ) {
      return res.status(400).json({
        success: false,
        message:
          "razorpay_order_id, razorpay_payment_id and razorpay_signature are required",
      });
    }

    // =====================================================
    // STEP 2: FIND TRANSACTION
    // =====================================================

    logger("📦 Finding transaction...", {
      razorpay_order_id,
    });

    const transaction =
      await Transaction.findOne({
        where: {
          razorpay_order_id:
            razorpay_order_id,
        },
      });

    if (!transaction) {
      logger("❌ Transaction not found", {
        razorpay_order_id,
      });

      return res.status(404).json({
        success: false,
        message:
          "Transaction not found for this Razorpay order",
      });
    }

    logger("✅ Transaction found", {
      transactionId: transaction.id,
      whmcsOrderId:
        transaction.whmcs_order_id,
      whmcsInvoiceId:
        transaction.whmcs_invoice_id,
      expectedAmount:
        transaction.total_amount,
      razorpayAmount:
        transaction.razorpay_amount,
      paymentStatus:
        transaction.payment_status,
      orderStatus:
        transaction.order_status,
    });

    // =====================================================
    // STEP 3: PREVENT DUPLICATE PROCESSING
    // =====================================================

    if (
      transaction.payment_status ===
        "captured" &&
      transaction.order_status ===
        "active"
    ) {
      logger(
        "⚠️ Payment already processed",
        {
          transactionId:
            transaction.id,
          razorpay_order_id,
        }
      );

      return res.status(200).json({
        success: true,
        message:
          "Payment already processed",
        data: {
          transactionId:
            transaction.id,

          orderId:
            transaction.whmcs_order_id,

          invoiceId:
            transaction.whmcs_invoice_id,

          paymentId:
            transaction.razorpay_payment_id ||
            razorpay_payment_id,
        },
      });
    }

    // =====================================================
    // STEP 4: VERIFY RAZORPAY SIGNATURE
    // =====================================================

    logger(
      "🔐 Verifying Razorpay signature..."
    );

    const verification =
      RazorpayService.verifyPayment(
        razorpay_order_id,
        razorpay_payment_id,
        razorpay_signature
      );

    if (
      !verification ||
      !verification.success
    ) {
      logger(
        "❌ Razorpay signature verification failed",
        {
          razorpay_order_id,
          razorpay_payment_id,
        }
      );

      return res.status(400).json({
        success: false,
        message:
          "Payment verification failed",
      });
    }

    logger(
      "✅ Razorpay signature verified"
    );

    // =====================================================
    // STEP 5: FETCH PAYMENT FROM RAZORPAY
    // =====================================================

    logger(
      "💳 Fetching payment from Razorpay..."
    );

    const paymentDetails =
      await RazorpayService.getPaymentDetails(
        razorpay_payment_id
      );

    if (
      !paymentDetails ||
      !paymentDetails.success ||
      !paymentDetails.payment
    ) {
      logger(
        "❌ Unable to fetch Razorpay payment",
        {
          razorpay_payment_id,
        }
      );

      return res.status(400).json({
        success: false,
        message:
          "Unable to fetch payment details from Razorpay",
      });
    }

    const payment =
      paymentDetails.payment;

    logger(
      "💳 Razorpay payment details",
      {
        paymentId: payment.id,
        orderId: payment.order_id,
        amount: payment.amount,
        status: payment.status,
        currency: payment.currency,
        method: payment.method,
      }
    );

    // =====================================================
    // STEP 6: VERIFY RAZORPAY ORDER ID
    // =====================================================

    if (
      payment.order_id !==
      razorpay_order_id
    ) {
      logger(
        "❌ Razorpay order ID mismatch",
        {
          expected:
            razorpay_order_id,
          received:
            payment.order_id,
        }
      );

      return res.status(400).json({
        success: false,
        message:
          "Razorpay order ID mismatch",
      });
    }

    // =====================================================
    // STEP 7: HANDLE PAYMENT STATUS WITH AUTO-CAPTURE
    // =====================================================

    let capturedAmount = payment.amount;
    let paymentStatus = payment.status;
    let isAutoCaptured = false;

    // If payment is authorized, attempt auto-capture
    if (payment.status === "authorized") {
      logger("🔄 Payment is authorized - attempting auto-capture...", {
        paymentId: payment.id,
        amount: payment.amount,
        expectedAmount: transaction.razorpay_amount || transaction.total_amount,
        status: payment.status
      });

      try {
        // Calculate expected amount in rupees (use razorpay_amount if available)
        const expectedAmount = Number(transaction.razorpay_amount || transaction.total_amount);
        
        // payment.amount is already in rupees (from your service)
        const actualAmount = Number(payment.amount);
        
        let captureAmount = actualAmount;
        
        // Check if amounts match (with tolerance)
        const tolerance = 0.01; // 1 paisa tolerance
        if (Math.abs(actualAmount - expectedAmount) > tolerance) {
          logger("⚠️ Amount mismatch in authorized payment", {
            expectedAmount,
            actualAmount,
            diff: actualAmount - expectedAmount
          });
          
          // Use expected amount if mismatch
          captureAmount = expectedAmount;
        }
        
        // Auto-capture the payment using your service
        const captureResult = await RazorpayService.capturePayment(
          razorpay_payment_id,
          captureAmount,
          payment.currency
        );
        
        if (!captureResult.success) {
          throw new Error(captureResult.message || "Capture failed");
        }
        
        logger("✅ Payment captured successfully", {
          paymentId: captureResult.payment.id,
          status: captureResult.payment.status,
          capturedAmount: captureResult.payment.amount
        });
        
        // Update payment object with captured status
        paymentStatus = "captured";
        capturedAmount = captureResult.payment.amount;
        payment.status = "captured";
        payment.amount = captureResult.payment.amount;
        isAutoCaptured = true;
        
      } catch (captureError) {
        logger("❌ Auto-capture failed", {
          error: captureError.message,
          stack: captureError.stack
        });
        
        // Try alternative capture with actual amount if amount mismatch
        if (captureError.message?.includes('amount') || 
            captureError.message?.includes('mismatch') ||
            captureError.error?.code === 'BAD_REQUEST_ERROR') {
          try {
            logger("🔄 Retrying capture with original payment amount...");
            
            const retryCapture = await RazorpayService.capturePayment(
              razorpay_payment_id,
              Number(payment.amount), // Use original amount
              payment.currency
            );
            
            if (retryCapture.success) {
              logger("✅ Retry capture successful", {
                paymentId: retryCapture.payment.id,
                status: retryCapture.payment.status
              });
              
              paymentStatus = "captured";
              capturedAmount = retryCapture.payment.amount;
              payment.status = "captured";
              payment.amount = retryCapture.payment.amount;
              isAutoCaptured = true;
            } else {
              throw new Error(retryCapture.message || "Retry capture failed");
            }
            
          } catch (retryError) {
            logger("❌ Retry capture also failed", {
              error: retryError.message
            });
            
            return res.status(400).json({
              success: false,
              message: `Payment authorized but capture failed. Please contact support. Error: ${retryError.message}`,
              data: {
                transactionId: transaction.id,
                orderId: transaction.whmcs_order_id,
                invoiceId: transaction.whmcs_invoice_id,
                paymentId: razorpay_payment_id,
                status: payment.status,
                expectedAmount: transaction.razorpay_amount || transaction.total_amount,
                actualAmount: payment.amount
              }
            });
          }
        } else {
          return res.status(400).json({
            success: false,
            message: `Payment authorized but capture failed. Error: ${captureError.message}`,
            data: {
              transactionId: transaction.id,
              orderId: transaction.whmcs_order_id,
              invoiceId: transaction.whmcs_invoice_id,
              paymentId: razorpay_payment_id,
              status: payment.status
            }
          });
        }
      }
    }

    // =====================================================
    // STEP 7.5: VERIFY PAYMENT STATUS AFTER AUTO-CAPTURE
    // =====================================================

    if (paymentStatus !== "captured") {
      logger("❌ Payment is not captured", {
        status: paymentStatus,
        isAutoCaptured
      });

      return res.status(400).json({
        success: false,
        message: `Payment is not captured. Current status: ${paymentStatus}`,
        data: {
          transactionId: transaction.id,
          orderId: transaction.whmcs_order_id,
          invoiceId: transaction.whmcs_invoice_id,
          paymentId: razorpay_payment_id,
          status: paymentStatus
        }
      });
    }

    // =====================================================
    // STEP 8: VERIFY PAYMENT AMOUNT
    // =====================================================

    // Use the correct expected amount (razorpay_amount if available, otherwise total_amount)
    const expectedAmount = Number(transaction.razorpay_amount || transaction.total_amount);
    const paidAmount = Number(capturedAmount);

    logger("💰 Comparing payment amounts", {
      expectedAmount,
      paidAmount,
      capturedAmount,
      transactionTotal: transaction.total_amount,
      razorpayOrderAmount: transaction.razorpay_amount,
      isAutoCaptured
    });

    // Allow small tolerance (1 paisa) for rounding
    const tolerance = 0.01;
    const diff = Math.abs(expectedAmount - paidAmount);

    if (diff > tolerance) {
      logger("❌ Payment amount mismatch", {
        expectedAmount,
        paidAmount,
        diff,
        tolerance
      });

      return res.status(400).json({
        success: false,
        message: `Payment amount does not match transaction amount. Expected: ${expectedAmount}, Paid: ${paidAmount}`,
        data: {
          transactionId: transaction.id,
          expectedAmount,
          paidAmount,
          diff
        }
      });
    }

    logger("✅ Payment amount verified");

    // =====================================================
    // STEP 9: UPDATE TRANSACTION PAYMENT
    // =====================================================

    await Transaction.update(
      {
        razorpay_payment_id:
          razorpay_payment_id,

        razorpay_signature:
          razorpay_signature,

        payment_status:
          "captured",

        payment_date:
          new Date(),

        // If auto-captured, log the event in notes
        notes: transaction.notes ? 
          `${transaction.notes} | Auto-captured at ${new Date().toISOString()}` : 
          `Auto-captured at ${new Date().toISOString()}`,
      },
      {
        where: {
          id: transaction.id,
        },
      }
    );

    logger(
      "✅ Transaction payment updated",
      {
        transactionId:
          transaction.id,
        isAutoCaptured
      }
    );

    // =====================================================
    // STEP 10: ADD PAYMENT TO WHMCS INVOICE
    // =====================================================

    logger(
      "💳 Adding payment to WHMCS invoice...",
      {
        invoiceId:
          transaction.whmcs_invoice_id,
        amount:
          transaction.total_amount,
      }
    );

    const paymentResult =
      await WhmcsService.addInvoicePayment({
        invoiceid:
          transaction.whmcs_invoice_id,

        amount:
          transaction.total_amount,

        gateway:
          "razorpay",

        transid:
          razorpay_payment_id,

        date:
          new Date()
            .toISOString()
            .split("T")[0],
      });

    if (
      !paymentResult ||
      paymentResult.result !== "success"
    ) {
      logger(
        "❌ WHMCS invoice payment failed",
        {
          invoiceId:
            transaction.whmcs_invoice_id,

          message:
            paymentResult?.message,
        }
      );

      /*
       * Razorpay payment is already successful.
       * Transaction remains captured.
       *
       * Do NOT mark it failed.
       */

      return res.status(500).json({
        success: false,

        message:
          "Payment successful, but WHMCS invoice payment failed",

        data: {
          transactionId:
            transaction.id,

          orderId:
            transaction.whmcs_order_id,

          invoiceId:
            transaction.whmcs_invoice_id,

          paymentId:
            razorpay_payment_id,

          isAutoCaptured,
        },
      });
    }

    logger(
      "✅ WHMCS invoice payment added",
      {
        invoiceId:
          transaction.whmcs_invoice_id,
      }
    );

    // =====================================================
    // STEP 11: ACCEPT WHMCS ORDER
    // =====================================================

    logger(
      "📦 Accepting WHMCS order...",
      {
        orderId:
          transaction.whmcs_order_id,
      }
    );

    const acceptResult =
      await WhmcsService.acceptOrder(
        transaction.whmcs_order_id,
        "razorpay",
        true
      );

    if (
      !acceptResult ||
      acceptResult.result !==
        "success"
    ) {
      logger(
        "❌ WHMCS order acceptance failed",
        {
          orderId:
            transaction.whmcs_order_id,

          message:
            acceptResult?.message,
        }
      );

      /*
       * Payment is already captured.
       * Invoice payment is already recorded.
       *
       * Therefore DO NOT change payment_status
       * to failed.
       */

      return res.status(500).json({
        success: false,

        message:
          acceptResult?.message ||
          "Payment successful and invoice paid, but WHMCS order acceptance failed",

        data: {
          transactionId:
            transaction.id,

          orderId:
            transaction.whmcs_order_id,

          invoiceId:
            transaction.whmcs_invoice_id,

          paymentId:
            razorpay_payment_id,

          isAutoCaptured,
        },
      });
    }

    logger(
      "✅ WHMCS order accepted",
      {
        orderId:
          transaction.whmcs_order_id,
      }
    );

    // =====================================================
    // STEP 12: UPDATE TRANSACTION STATUS
    // =====================================================

    await Transaction.update(
      {
        order_status:
          "active",

        accepted_date:
          new Date(),
      },
      {
        where: {
          id: transaction.id,
        },
      }
    );

    logger(
      "✅ Transaction activated",
      {
        transactionId:
          transaction.id,
        isAutoCaptured
      }
    );

    // =====================================================
    // FINAL RESPONSE
    // =====================================================

    return res.status(200).json({
      success: true,

      message: isAutoCaptured 
        ? "Payment verified, auto-captured, and order activated successfully" 
        : "Payment verified and order activated successfully",

      data: {
        transactionId:
          transaction.id,

        orderId:
          transaction.whmcs_order_id,

        invoiceId:
          transaction.whmcs_invoice_id,

        razorpayOrderId:
          razorpay_order_id,

        paymentId:
          razorpay_payment_id,

        amount:
          transaction.total_amount,

        currency:
          transaction.currency,

        paymentStatus:
          "captured",

        orderStatus:
          "active",

        isAutoCaptured,
      },
    });

  } catch (error) {
    logger(
      "❌ Verify payment and accept order error",
      null,
      error
    );

    console.error("Verify payment error:",
      error
    );

    return res.status(500).json({
      success: false,
      message:
        error.message ||
        "Payment verification failed",

      stack:
        process.env.NODE_ENV === "development"
          ? error.stack
          : undefined,
    });
  }
}




static async createOrderWithPayment(req, res) {
    try {
        const orderData = req.body;

        logger("📥 Create order with payment request", {
            clientid: orderData.clientid,
            pid: orderData.pid,
            billingcycle: orderData.billingcycle,
            amount: orderData.amount,
            productName: orderData.productName,
            productType: orderData.productType,
        });

        // =====================================================
        // STEP 1: DIRECTLY SEND FRONTEND PAYLOAD TO WHMCS
        // =====================================================

        logger("📦 Sending order payload directly to WHMCS", {
            clientid: orderData.clientid,
            pid: orderData.pid,
            billingcycle: orderData.billingcycle,
            qty: orderData.qty,
            domain: orderData.domain,
            configoptions: orderData.configoptions,
            customfields: orderData.customfields,
            priceoverride: orderData.priceoverride,
        });

        let whmcsOrder;

        try {
            // IMPORTANT:
            // Do NOT create orderParams.
            // Do NOT decode configoptions.
            // Do NOT serialize again.
            // Do NOT fetch product defaults.
            //
            // Send exactly what frontend sent.

            whmcsOrder = await WhmcsService.addOrder(orderData);

            if (!whmcsOrder || whmcsOrder.result !== "success") {
                throw new Error(
                    whmcsOrder?.message ||
                    whmcsOrder?.error ||
                    "WHMCS returned unsuccessful response"
                );
            }

        } catch (err) {
            logger("❌ WHMCS Order Creation Failed", null, err);

            if (err.response) {
                console.error("Status:", err.response.status);
                console.error("Data:", err.response.data);

                return res.status(500).json({
                    success: false,
                    message: "WHMCS Order Creation Failed",
                    status: err.response.status,
                    error:
                        typeof err.response.data === "string"
                            ? err.response.data
                            : JSON.stringify(
                                err.response.data,
                                null,
                                2
                            ),
                });
            }

            return res.status(500).json({
                success: false,
                message: err.message,
            });
        }

        logger("✅ WHMCS Order Created", {
            orderId: whmcsOrder.orderid,
            invoiceId: whmcsOrder.invoiceid,
        });

        // =====================================================
        // STEP 2: CREATE RAZORPAY ORDER
        // =====================================================

        logger("💳 Creating Razorpay order...", {
            amount: orderData.amount,
            currency: orderData.currency || "INR",
            whmcsOrderId: whmcsOrder.orderid,
            whmcsInvoiceId: whmcsOrder.invoiceid,
        });

        const razorpayOrder = await RazorpayService.createOrder(
            Number(orderData.amount),
            orderData.currency || "INR",
            `order_${whmcsOrder.orderid}`,
            {
                orderId: String(whmcsOrder.orderid),
                invoiceId: String(whmcsOrder.invoiceid),
                clientId: String(orderData.clientid),
                productName:
                    orderData.productName || "Hosting Service",
            }
        );

        if (!razorpayOrder || !razorpayOrder.success) {
            logger("❌ Razorpay order creation failed", {
                message: razorpayOrder?.message,
            });

            throw new Error(
                razorpayOrder?.message ||
                "Failed to create Razorpay order"
            );
        }

        logger("✅ Razorpay Order Created", {
            razorpayOrderId: razorpayOrder.order.id,
            amount: razorpayOrder.order.amount,
            currency: razorpayOrder.order.currency,
        });

        // =====================================================
        // STEP 3: CREATE TRANSACTION
        // =====================================================

        logger("📦 Creating Transaction...");

        const transaction = await Transaction.create({
            whmcs_order_id: whmcsOrder.orderid,
            whmcs_invoice_id: whmcsOrder.invoiceid,

            razorpay_order_id: razorpayOrder.order.id,

            client_id: orderData.clientid,

            product_id: Array.isArray(orderData.pid)
                ? orderData.pid[0]
                : orderData.pid,

            product_name:
                orderData.productName || "Hosting Service",

            product_type:
                orderData.productType || "hosting",

            billing_cycle: Array.isArray(orderData.billingcycle)
                ? orderData.billingcycle[0]
                : orderData.billingcycle,

            quantity: Array.isArray(orderData.qty)
                ? orderData.qty[0]
                : orderData.qty,

            // Save exactly what frontend sent
            config_options: orderData.configoptions || null,
            custom_fields: orderData.customfields || null,

            amount: Number(orderData.amount),
            currency: orderData.currency || "INR",

            payment_status: "created",
            order_status: "pending",
            payment_gateway: "razorpay",

            first_name: orderData.firstname,
            last_name: orderData.lastname,
            email: orderData.email,
            phone: orderData.phonenumber,

            company: orderData.companyname || "",

            address_1: orderData.address1 || "",
            address_2: orderData.address2 || "",

            city: orderData.city || "",
            state: orderData.state || "",
            zip_code: orderData.postcode || "",
            country: orderData.country || "IN",

            base_price: Number(orderData.basePrice || 0),
            config_total: Number(orderData.configTotal || 0),
            subtotal: Number(orderData.subtotal || 0),

            cgst_amount: Number(orderData.cgstAmount || 0),
            sgst_amount: Number(orderData.sgstAmount || 0),
            gst_rate: Number(orderData.gstRate || 0),

            total_amount: Number(orderData.amount),

            promo_code: orderData.promocode || null,
            affiliate_id: orderData.affid || null,

            notes: orderData.notes || "",

            order_date: new Date(),

            ip_address:
                req.headers["x-forwarded-for"] ||
                req.socket.remoteAddress ||
                req.ip,

            user_agent:
                req.headers["user-agent"],

            domain_name: Array.isArray(orderData.domain)
                ? orderData.domain[0]
                : orderData.domain,

            hostname: Array.isArray(orderData.hostname)
                ? orderData.hostname[0]
                : orderData.hostname,

            root_password: Array.isArray(orderData.rootpw)
                ? orderData.rootpw[0]
                : orderData.rootpw,

            ns1_prefix: Array.isArray(orderData.ns1prefix)
                ? orderData.ns1prefix[0]
                : orderData.ns1prefix,

            ns2_prefix: Array.isArray(orderData.ns2prefix)
                ? orderData.ns2prefix[0]
                : orderData.ns2prefix,
        });

        logger("✅ Transaction Created", {
            transactionId: transaction.id,
            whmcsOrderId: whmcsOrder.orderid,
            razorpayOrderId: razorpayOrder.order.id,
        });

        // =====================================================
        // SUCCESS RESPONSE
        // =====================================================

        return res.status(200).json({
            success: true,
            message: "Order created successfully.",

            data: {
                order: {
                    transactionId: transaction.id,

                    whmcs: {
                        orderId: whmcsOrder.orderid,
                        invoiceId: whmcsOrder.invoiceid,
                    },

                    razorpay: {
                        orderId: razorpayOrder.order.id,
                        amount: razorpayOrder.order.amount,
                        currency: razorpayOrder.order.currency,
                        key: process.env.RAZORPAY_KEY_ID,
                    },
                },
            },
        });

    } catch (error) {

        logger(
            "❌ Create order with payment error",
            null,
            error
        );

        console.error(
            "❌ Create order with payment error:",
            error
        );

        if (error.response) {
            let errorMessage = error.message;
            let errorDetails = error.response.data;

            if (typeof error.response.data === "string") {

                const match =
                    error.response.data.match(
                        /TypeError:([\s\S]*?)Stack trace:/i
                    );

                if (match) {
                    errorMessage = match[1]
                        .replace(/<br\s*\/?>/gi, "\n")
                        .replace(/<[^>]*>/g, "")
                        .trim();
                }

            } else if (error.response.data?.message) {
                errorMessage =
                    error.response.data.message;
            }

            return res.status(
                error.response.status || 500
            ).json({
                success: false,
                message: errorMessage,
                details: errorDetails,
            });
        }

        return res.status(500).json({
            success: false,
            message:
                error.message ||
                "Internal Server Error",

            stack:
                process.env.NODE_ENV === "development"
                    ? error.stack
                    : undefined,
        });
    }
}























static async getAllClientsData(req, res) {
  try {
    // ✅ Pass NO UserModel - Only fetch, no sync
    const result = await WhmcsService.getAllClientsWithFullDetails();

    if (!result.success) {
      return res.status(400).json({
        success: false,
        message: result.message,
      });
    }

    return res.status(200).json({
      success: true,
      total: result.total,
      count: result.clients.length,
      clients: result.clients,
    });
  } catch (error) {
    console.error('Get all clients error:', error);
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
}


// controllers/whmcs.controller.js

// static async syncClients(req, res) {
//   try {
   
//     const result = await WhmcsService.getAllClientsWithFullDetails(User);

//     if (!result.success) {
//       return res.status(400).json({
//         success: false,
//         message: result.message,
//       });
//     }

//     return res.status(200).json({
//       success: true,
//       message: 'Sync completed successfully',
//       data: {
//         total: result.total,
//         summary: result.syncSummary,
//         errorDetails: result.errorDetails,
//       },
//     });
//   } catch (error) {
//     console.error('Sync error:', error);
//     return res.status(500).json({
//       success: false,
//       message: error.message,
//     });
//   }
// }






 static async syncClients(req, res) {
    try {
      console.log('🔄 Starting sync...');
      const User = require('../models/User');
      const result = await WhmcsService.getAllClientsWithFullDetails(User);
      
      if (!result.success) {
        return res.status(400).json({
          success: false,
          message: result.message,
        });
      }

      return res.status(200).json({
        success: true,
        message: 'Sync completed successfully',
        data: {
          total: result.total,
          summary: result.syncSummary,
          errorDetails: result.errorDetails,
        },
      });
    } catch (error) {
      console.error('Sync error:', error);
      return res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }










  // =========================================================
// AUTOPAY: CREATE SUBSCRIPTION
// =========================================================
static async createAutoPaySubscription(req, res) {
  try {
    const orderData = req.body;

    logger("📥 Create AutoPay request", {
      clientid: orderData.clientid,
      pid: orderData.pid,
      billingcycle: orderData.billingcycle,
      amount: orderData.amount,
    });

    // =====================================================
    // STEP 1: WHMCS ORDER
    // =====================================================
    let whmcsOrder;
    try {
      whmcsOrder = await WhmcsService.addOrder(orderData);
      if (!whmcsOrder || whmcsOrder.result !== "success") {
        throw new Error(whmcsOrder?.message || "WHMCS order failed");
      }
    } catch (err) {
      logger("❌ WHMCS Order Creation Failed (AutoPay)", null, err);
      return res.status(500).json({
        success: false,
        message: err.message || "WHMCS order creation failed",
      });
    }

    logger("✅ WHMCS Order Created (AutoPay)", {
      orderId: whmcsOrder.orderid,
      invoiceId: whmcsOrder.invoiceid,
    });

    // =====================================================
    // STEP 2: RESOLVE PLAN (find or create)
    // =====================================================
    const productId = Array.isArray(orderData.pid)
      ? orderData.pid[0]
      : orderData.pid;

    const billingCycle = Array.isArray(orderData.billingcycle)
      ? orderData.billingcycle[0]
      : orderData.billingcycle;

    let razorpayPlanId;
    try {
      razorpayPlanId = await findOrCreatePlan(
        productId,
        billingCycle,
        orderData.amount,
        orderData.productName
      );
    } catch (planErr) {
      logger("❌ Plan resolution failed", null, planErr);
      return res.status(500).json({
        success: false,
        message: planErr.message || "Failed to resolve AutoPay plan",
      });
    }

    // =====================================================
    // STEP 3: CREATE RAZORPAY SUBSCRIPTION
    // =====================================================
    // total_count: number of charges before auto-complete
    const AUTOPAY_TOTAL_COUNT = {
      monthly: 12,
      quarterly: 4,
      semiannually: 2,
      annually: 5,
      biennially: 3,
      triennially: 2,
    };
    const cycleKey = String(billingCycle).toLowerCase();
    const totalCount = AUTOPAY_TOTAL_COUNT[cycleKey] || 12;

    logger("💳 Creating Razorpay subscription...", {
      planId: razorpayPlanId,
      totalCount,
    });

    const subResult = await RazorpayService.createSubscription({
      plan_id: razorpayPlanId,
      total_count: totalCount,
      quantity: Number(orderData.qty || 1),
      customer_notify: 1,
      notes: {
        whmcs_order_id: String(whmcsOrder.orderid),
        whmcs_invoice_id: String(whmcsOrder.invoiceid),
        client_id: String(orderData.clientid),
      },
    });

    if (!subResult || !subResult.success) {
      logger("❌ Razorpay subscription failed", {
        message: subResult?.message,
      });
      return res.status(500).json({
        success: false,
        message:
          subResult?.message || "Failed to create Razorpay subscription",
      });
    }

    const subscription = subResult.subscription;

    logger("✅ Razorpay Subscription Created", {
      subscriptionId: subscription.id,
      status: subscription.status,
    });

    // =====================================================
    // STEP 4: SAVE TRANSACTION
    // =====================================================
    const transaction = await Transaction.create({
      whmcs_order_id: whmcsOrder.orderid,
      whmcs_invoice_id: whmcsOrder.invoiceid,

      razorpay_order_id: null, // subscription, not order

      client_id: orderData.clientid,
      product_id: productId,
      product_name: orderData.productName || "Hosting Service",
      product_type: orderData.productType || "hosting",
      billing_cycle: billingCycle,
      quantity: Number(orderData.qty || 1),

      config_options: orderData.configoptions || null,
      custom_fields: orderData.customfields || null,

      amount: Number(orderData.amount),
      currency: orderData.currency || "INR",

      payment_status: "created",
      order_status: "pending",
      payment_gateway: "razorpay",

      first_name: orderData.firstname,
      last_name: orderData.lastname,
      email: orderData.email,
      phone: orderData.phonenumber,
      company: orderData.companyname || "",
      address_1: orderData.address1 || "",
      address_2: orderData.address2 || "",
      city: orderData.city || "",
      state: orderData.state || "",
      zip_code: orderData.postcode || "",
      country: orderData.country || "IN",

      base_price: Number(orderData.basePrice || 0),
      config_total: Number(orderData.configTotal || 0),
      subtotal: Number(orderData.subtotal || 0),
      cgst_amount: Number(orderData.cgstAmount || 0),
      sgst_amount: Number(orderData.sgstAmount || 0),
      gst_rate: Number(orderData.gstRate || 0),
      total_amount: Number(orderData.amount),

      promo_code: orderData.promocode || null,
      affiliate_id: orderData.affid || null,
      notes: orderData.notes || "",
      order_date: new Date(),

      ip_address:
        req.headers["x-forwarded-for"] ||
        req.socket.remoteAddress ||
        req.ip,
      user_agent: req.headers["user-agent"],

      domain_name: Array.isArray(orderData.domain)
        ? orderData.domain[0]
        : orderData.domain,
      hostname: Array.isArray(orderData.hostname)
        ? orderData.hostname[0]
        : orderData.hostname,
      root_password: Array.isArray(orderData.rootpw)
        ? orderData.rootpw[0]
        : orderData.rootpw,
      ns1_prefix: Array.isArray(orderData.ns1prefix)
        ? orderData.ns1prefix[0]
        : orderData.ns1prefix,
      ns2_prefix: Array.isArray(orderData.ns2prefix)
        ? orderData.ns2prefix[0]
        : orderData.ns2prefix,

      // ---- AutoPay fields ----
      razorpay_subscription_id: subscription.id,
      razorpay_plan_id: razorpayPlanId,
      subscription_status: subscription.status,
      subscription_quantity: Number(orderData.qty || 1),
      auto_pay_enabled: false, // flipped by webhook
    });

    logger("✅ AutoPay Transaction Created", {
      transactionId: transaction.id,
      subscriptionId: subscription.id,
    });

    // =====================================================
    // RESPONSE
    // =====================================================
    return res.status(200).json({
      success: true,
      message: "AutoPay subscription created. Complete the mandate.",
      data: {
        transactionId: transaction.id,
        whmcs: {
          orderId: whmcsOrder.orderid,
          invoiceId: whmcsOrder.invoiceid,
        },
        razorpay: {
          subscriptionId: subscription.id,
          shortUrl: subscription.short_url || null,
          status: subscription.status,
          amount: Number(orderData.amount),
          currency: orderData.currency || "INR",
          key: process.env.RAZORPAY_KEY_ID,
        },
      },
    });
  } catch (error) {
    logger("❌ createAutoPaySubscription error", null, error);
    return res.status(500).json({
      success: false,
      message: error.message || "AutoPay subscription creation failed",
      stack:
        process.env.NODE_ENV === "development"
          ? error.stack
          : undefined,
    });
  }
}

// =========================================================
// AUTOPAY: CANCEL
// =========================================================
static async cancelAutoPay(req, res) {
  try {
    const { subscriptionId, whmcsOrderId, cancelAtCycleEnd = false } = req.body;

    let subId = subscriptionId;

    // If frontend only has order ID, look up subscription
    if (!subId && whmcsOrderId) {
      const tx = await Transaction.findOne({
        where: { whmcs_order_id: whmcsOrderId },
        order: [["created_at", "ASC"]],
      });
      if (tx) subId = tx.razorpay_subscription_id;
    }

    if (!subId) {
      return res.status(400).json({
        success: false,
        message: "subscriptionId or whmcsOrderId is required",
      });
    }

    logger("🛑 Cancel AutoPay", { subscriptionId: subId, cancelAtCycleEnd });

    const result = await RazorpayService.cancelSubscription(
      subId,
      cancelAtCycleEnd
    );

    if (!result.success) {
      return res.status(400).json({
        success: false,
        message: result.message || "Failed to cancel subscription",
      });
    }

    await Transaction.update(
      {
        subscription_status: result.subscription.status,
        auto_pay_enabled: false,
      },
      { where: { razorpay_subscription_id: subId } }
    );

    logger("✅ AutoPay cancelled", {
      subscriptionId: subId,
      status: result.subscription.status,
    });

    return res.status(200).json({
      success: true,
      message: "AutoPay cancelled successfully",
      data: {
        subscriptionId: subId,
        status: result.subscription.status,
        cancelledAt: result.subscription.cancelled_at || null,
      },
    });
  } catch (error) {
    logger("❌ cancelAutoPay error", null, error);
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
}




// =========================================================
// AUTOPAY: VERIFY (syncs subscription status after mandate)
// =========================================================
static async verifyAutoPay(req, res) {
  try {
    const {
      razorpay_subscription_id,
      razorpay_payment_id,
      razorpay_signature,
    } = req.body;

    if (!razorpay_subscription_id) {
      return res.status(400).json({
        success: false,
        message: "razorpay_subscription_id is required",
      });
    }

    logger("🔐 AutoPay verify request", {
      subscriptionId: razorpay_subscription_id,
    });

    // 1. Fetch live status from Razorpay
    const live = await RazorpayService.fetchSubscription(
      razorpay_subscription_id
    );

    if (!live.success) {
      logger("❌ Failed to fetch subscription from Razorpay", {
        subscriptionId: razorpay_subscription_id,
        message: live.message,
      });
      return res.status(400).json({
        success: false,
        message: live.message || "Failed to fetch subscription from Razorpay",
      });
    }

    const sub = live.subscription;

    // 2. Update local transaction
    const [updatedCount] = await Transaction.update(
      {
        subscription_status: sub.status,
        auto_pay_enabled:
          sub.status === "active" || sub.status === "authenticated",
        subscription_start_at: sub.start_at
          ? new Date(sub.start_at * 1000)
          : null,
        subscription_end_at: sub.end_at
          ? new Date(sub.end_at * 1000)
          : null,
        next_payment_at: sub.charge_at
          ? new Date(sub.charge_at * 1000)
          : null,
        razorpay_customer_id: sub.customer_id || null,
      },
      {
        where: { razorpay_subscription_id: razorpay_subscription_id },
      }
    );

    logger("✅ AutoPay verified and synced", {
      subscriptionId: razorpay_subscription_id,
      status: sub.status,
      rowsUpdated: updatedCount,
    });

    return res.status(200).json({
      success: true,
      message: "AutoPay verified",
      data: {
        subscriptionId: sub.id,
        status: sub.status,
        autoPayEnabled:
          sub.status === "active" || sub.status === "authenticated",
        nextPaymentAt: sub.charge_at
          ? new Date(sub.charge_at * 1000)
          : null,
        startAt: sub.start_at ? new Date(sub.start_at * 1000) : null,
        endAt: sub.end_at ? new Date(sub.end_at * 1000) : null,
      },
    });
  } catch (error) {
    logger("❌ verifyAutoPay error", null, error);
    return res.status(500).json({
      success: false,
      message: error.message || "AutoPay verification failed",
    });
  }
}



}

module.exports = WhmcsController;
