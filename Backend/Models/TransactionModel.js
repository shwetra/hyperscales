// // src/models/Transaction.model.js
// const { DataTypes, Op } = require("sequelize");
// const db = require("../Config/db");
// const sequelize = db.sequelize;

// const Transaction = sequelize.define(
//   "Transaction",
//   {
//     // ============================================
//     // ORDER INFORMATION
//     // ============================================
//     whmcs_order_id: {
//       type: DataTypes.STRING,
//       allowNull: false,
//       unique: true,
//       validate: {
//         notEmpty: true,
//       },
//     },
//     whmcs_invoice_id: {
//       type: DataTypes.STRING,
//       allowNull: false,
//     },
//     product_id: {
//       type: DataTypes.STRING,
//       allowNull: false,
//     },
//     product_name: {
//       type: DataTypes.STRING,
//       allowNull: false,
//     },
//     product_type: {
//       type: DataTypes.ENUM('vps', 'cloud', 'dedicated', 'hosting', 'ssl', 'domain', 'other'),
//       allowNull: false,
//       defaultValue: 'other',
//     },
//     billing_cycle: {
//       type: DataTypes.ENUM('Monthly', 'Quarterly', 'Semiannually', 'Annually', 'Biennially', 'Triennially'),
//       allowNull: false,
//       defaultValue: 'Monthly',
//     },
//     quantity: {
//       type: DataTypes.INTEGER,
//       allowNull: false,
//       defaultValue: 1,
//     },
//     config_options: {
//       type: DataTypes.JSON,
//       allowNull: true,
//       defaultValue: {},
//     },
//     custom_fields: {
//       type: DataTypes.JSON,
//       allowNull: true,
//       defaultValue: {},
//     },
    
//     // ============================================
//     // RAZORPAY INFORMATION
//     // ============================================
//     razorpay_order_id: {
//       type: DataTypes.STRING,
//       allowNull: true, // Changed to true for credit-only payments
//       unique: true,
//     },
//     razorpay_payment_id: {
//       type: DataTypes.STRING,
//       allowNull: true,
//     },
//     razorpay_signature: {
//       type: DataTypes.STRING,
//       allowNull: true,
//     },
//     amount: {
//       type: DataTypes.DECIMAL(10, 2),
//       allowNull: false,
//       validate: {
//         min: 0,
//       },
//     },
//     currency: {
//       type: DataTypes.STRING,
//       allowNull: false,
//       defaultValue: 'INR',
//     },
//     payment_status: {
//       type: DataTypes.ENUM('created', 'pending', 'captured', 'failed', 'refunded', 'partially_refunded', 'disputed'),
//       allowNull: false,
//       defaultValue: 'created',
//     },
//     payment_method: {
//       type: DataTypes.STRING,
//       allowNull: true,
//     },
//     bank_name: {
//       type: DataTypes.STRING,
//       allowNull: true,
//     },
//     wallet_type: {
//       type: DataTypes.STRING,
//       allowNull: true,
//     },
//     vpa: {
//       type: DataTypes.STRING,
//       allowNull: true,
//     },
//     customer_email: {
//       type: DataTypes.STRING,
//       allowNull: true,
//     },
//     customer_phone: {
//       type: DataTypes.STRING,
//       allowNull: true,
//     },
//     payment_description: {
//       type: DataTypes.TEXT,
//       allowNull: true,
//     },
//     razorpay_notes: {
//       type: DataTypes.JSON,
//       allowNull: true,
//       defaultValue: {},
//     },
//     refunds: {
//       type: DataTypes.JSON,
//       allowNull: true,
//       defaultValue: [],
//     },

//     // ============================================
//     // CREDIT INFORMATION (NEW FIELDS)
//     // ============================================
//     credit_used: {
//       type: DataTypes.DECIMAL(10, 2),
//       allowNull: false,
//       defaultValue: 0,
//       validate: {
//         min: 0,
//       },
//     },
//     credit_deducted: {
//       type: DataTypes.DECIMAL(10, 2),
//       allowNull: false,
//       defaultValue: 0,
//       validate: {
//         min: 0,
//       },
//     },
//     razorpay_amount: {
//       type: DataTypes.DECIMAL(10, 2),
//       allowNull: false,
//       defaultValue: 0,
//       validate: {
//         min: 0,
//       },
//     },
//     credit_balance_before: {
//       type: DataTypes.DECIMAL(10, 2),
//       allowNull: true,
//       defaultValue: 0,
//     },
//     credit_balance_after: {
//       type: DataTypes.DECIMAL(10, 2),
//       allowNull: true,
//       defaultValue: 0,
//     },

//     // ============================================
//     // CUSTOMER INFORMATION
//     // ============================================
//     client_id: {
//       type: DataTypes.STRING,
//       allowNull: false,
//     },
//     first_name: {
//       type: DataTypes.STRING,
//       allowNull: false,
//     },
//     last_name: {
//       type: DataTypes.STRING,
//       allowNull: false,
//     },
//     email: {
//       type: DataTypes.STRING,
//       allowNull: false,
//       validate: {
//         isEmail: true,
//       },
//     },
//     phone: {
//       type: DataTypes.STRING,
//       allowNull: false,
//     },
//     company: {
//       type: DataTypes.STRING,
//       allowNull: true,
//     },
//     address_1: {
//       type: DataTypes.STRING,
//       allowNull: false,
//     },
//     address_2: {
//       type: DataTypes.STRING,
//       allowNull: true,
//     },
//     city: {
//       type: DataTypes.STRING,
//       allowNull: false,
//     },
//     state: {
//       type: DataTypes.STRING,
//       allowNull: false,
//     },
//     zip_code: {
//       type: DataTypes.STRING,
//       allowNull: false,
//     },
//     country: {
//       type: DataTypes.STRING,
//       allowNull: false,
//       defaultValue: 'IN',
//     },

//     // ============================================
//     // GST & TAX INFORMATION
//     // ============================================
//     base_price: {
//       type: DataTypes.DECIMAL(10, 2),
//       allowNull: false,
//       defaultValue: 0,
//     },
//     config_total: {
//       type: DataTypes.DECIMAL(10, 2),
//       allowNull: false,
//       defaultValue: 0,
//     },
//     subtotal: {
//       type: DataTypes.DECIMAL(10, 2),
//       allowNull: false,
//       defaultValue: 0,
//     },
//     cgst_amount: {
//       type: DataTypes.DECIMAL(10, 2),
//       allowNull: false,
//       defaultValue: 0,
//     },
//     sgst_amount: {
//       type: DataTypes.DECIMAL(10, 2),
//       allowNull: false,
//       defaultValue: 0,
//     },
//     gst_rate: {
//       type: DataTypes.DECIMAL(5, 2),
//       allowNull: false,
//       defaultValue: 9.00,
//     },
//     total_amount: {
//       type: DataTypes.DECIMAL(10, 2),
//       allowNull: false,
//       validate: {
//         min: 0,
//       },
//     },

//     // ============================================
//     // ORDER STATUS
//     // ============================================
//     order_status: {
//       type: DataTypes.ENUM('pending', 'active', 'suspended', 'cancelled', 'completed', 'fraud'),
//       allowNull: false,
//       defaultValue: 'pending',
//     },
//     payment_gateway: {
//       type: DataTypes.ENUM('razorpay', 'stripe', 'paypal', 'banktransfer', 'mailin', 'credit'),
//       allowNull: false,
//       defaultValue: 'razorpay',
//     },

//     // ============================================
//     // TIMESTAMPS
//     // ============================================
//     order_date: {
//       type: DataTypes.DATE,
//       allowNull: false,
//       defaultValue: DataTypes.NOW,
//     },
//     payment_date: {
//       type: DataTypes.DATE,
//       allowNull: true,
//     },
//     accepted_date: {
//       type: DataTypes.DATE,
//       allowNull: true,
//     },

//     // ============================================
//     // VPS / DEDICATED SERVER SPECIFIC
//     // ============================================
//     hostname: {
//       type: DataTypes.STRING,
//       allowNull: true,
//     },
//     root_password: {
//       type: DataTypes.STRING,
//       allowNull: true,
//     },
//     ns1_prefix: {
//       type: DataTypes.STRING,
//       allowNull: true,
//     },
//     ns2_prefix: {
//       type: DataTypes.STRING,
//       allowNull: true,
//     },

//     // ============================================
//     // DOMAIN SPECIFIC
//     // ============================================
//     domain_name: {
//       type: DataTypes.STRING,
//       allowNull: true,
//     },
//     domain_type: {
//       type: DataTypes.ENUM('register', 'transfer', 'renew'),
//       allowNull: true,
//     },
//     reg_period: {
//       type: DataTypes.INTEGER,
//       allowNull: true,
//     },
//     epp_code: {
//       type: DataTypes.STRING,
//       allowNull: true,
//     },
//     dns_management: {
//       type: DataTypes.BOOLEAN,
//       allowNull: true,
//       defaultValue: false,
//     },
//     email_forwarding: {
//       type: DataTypes.BOOLEAN,
//       allowNull: true,
//       defaultValue: false,
//     },
//     id_protection: {
//       type: DataTypes.BOOLEAN,
//       allowNull: true,
//       defaultValue: false,
//     },

//     // ============================================
//     // PROMOTION INFORMATION
//     // ============================================
//     promo_code: {
//       type: DataTypes.STRING,
//       allowNull: true,
//     },
//     promo_discount: {
//       type: DataTypes.DECIMAL(10, 2),
//       allowNull: true,
//       defaultValue: 0,
//     },
//     affiliate_id: {
//       type: DataTypes.STRING,
//       allowNull: true,
//     },








//     razorpay_subscription_id: {
//   type: DataTypes.STRING,
//   allowNull: true,
//   unique: true,
// },

// razorpay_customer_id: {
//   type: DataTypes.STRING,
//   allowNull: true,
// },

// razorpay_plan_id: {
//   type: DataTypes.STRING,
//   allowNull: true,
// },

// subscription_status: {
//   type: DataTypes.ENUM(
//     'created',
//     'authenticated',
//     'active',
//     'paused',
//     'halted',
//     'cancelled',
//     'completed',
//     'expired'
//   ),
//   allowNull: true,
// },

// subscription_start_at: {
//   type: DataTypes.DATE,
//   allowNull: true,
// },

// subscription_end_at: {
//   type: DataTypes.DATE,
//   allowNull: true,
// },

// next_payment_at: {
//   type: DataTypes.DATE,
//   allowNull: true,
// },

// subscription_quantity: {
//   type: DataTypes.INTEGER,
//   allowNull: true,
//   defaultValue: 1,
// },

//     // ============================================
//     // ADDITIONAL INFORMATION
//     // ============================================
//     notes: {
//       type: DataTypes.TEXT,
//       allowNull: true,
//     },
//     ip_address: {
//       type: DataTypes.STRING,
//       allowNull: true,
//     },
//     user_agent: {
//       type: DataTypes.TEXT,
//       allowNull: true,
//     },
//     metadata: {
//       type: DataTypes.JSON,
//       allowNull: true,
//       defaultValue: {},
//     },

//     // ============================================
//     // ERROR LOGGING
//     // ============================================
//     error_logs: {
//       type: DataTypes.JSON,
//       allowNull: true,
//       defaultValue: [],
//     },
//   },
//   {
//     tableName: "transactions",
//     timestamps: true,
//     createdAt: "created_at",
//     updatedAt: "updated_at",
//     indexes: [
//       {
//         fields: ["whmcs_order_id"],
//         unique: true,
//       },
//       {
//         fields: ["razorpay_order_id"],
//         unique: true,
//         where: {
//           razorpay_order_id: {
//             [Op.ne]: null,
//           },
//         },
//       },
//       {
//         fields: ["razorpay_payment_id"],
//       },
//       {
//         fields: ["client_id"],
//       },
//       {
//         fields: ["email"],
//       },
//       {
//         fields: ["payment_status"],
//       },
//       {
//         fields: ["order_status"],
//       },
//       {
//         fields: ["created_at"],
//       },
//     ],
//   }
// );

// // ============================================
// // MODEL METHODS
// // ============================================

// // Find by WHMCS Order ID
// Transaction.findByWhmcsOrderId = async function (orderId) {
//   return await this.findOne({
//     where: { whmcs_order_id: orderId },
//   });
// };

// // Find by Razorpay Order ID
// Transaction.findByRazorpayOrderId = async function (orderId) {
//   return await this.findOne({
//     where: { razorpay_order_id: orderId },
//   });
// };

// // Find by Razorpay Payment ID
// Transaction.findByRazorpayPaymentId = async function (paymentId) {
//   return await this.findOne({
//     where: { razorpay_payment_id: paymentId },
//   });
// };

// // Find by Client ID
// Transaction.findByClientId = async function (clientId, limit = 10, offset = 0) {
//   return await this.findAndCountAll({
//     where: { client_id: clientId },
//     order: [["created_at", "DESC"]],
//     limit,
//     offset,
//   });
// };

// // Update payment status
// Transaction.prototype.updatePaymentStatus = async function (status, paymentData = {}) {
//   this.payment_status = status;
  
//   if (status === 'captured') {
//     this.payment_date = new Date();
//     if (paymentData.paymentId) {
//       this.razorpay_payment_id = paymentData.paymentId;
//     }
//     if (paymentData.signature) {
//       this.razorpay_signature = paymentData.signature;
//     }
//     if (paymentData.paymentMethod) {
//       this.payment_method = paymentData.paymentMethod;
//     }
//     if (paymentData.bankName) {
//       this.bank_name = paymentData.bankName;
//     }
//   }
  
//   await this.save();
//   return this;
// };

// // Accept order
// Transaction.prototype.acceptOrder = async function () {
//   this.order_status = 'active';
//   this.accepted_date = new Date();
//   await this.save();
//   return this;
// };

// // Add refund
// Transaction.prototype.addRefund = async function (refundData) {
//   const refunds = this.refunds || [];
//   refunds.push({
//     refundId: refundData.refundId,
//     amount: refundData.amount,
//     status: refundData.status || 'pending',
//     createdAt: new Date(),
//     notes: refundData.notes || '',
//   });
  
//   this.refunds = refunds;
  
//   if (refundData.amount >= this.amount) {
//     this.payment_status = 'refunded';
//   } else if (refundData.amount > 0) {
//     this.payment_status = 'partially_refunded';
//   }
  
//   await this.save();
//   return this;
// };

// // Add error log
// Transaction.prototype.addError = async function (error) {
//   const logs = this.error_logs || [];
//   logs.push({
//     timestamp: new Date(),
//     message: error.message || error,
//     stack: error.stack || '',
//     ...(error.response && { response: error.response.data }),
//   });
  
//   this.error_logs = logs;
//   await this.save();
//   return this;
// };

// // Get transaction summary
// Transaction.getSummary = async function (startDate, endDate) {
//   const [result] = await this.sequelize.query(`
//     SELECT 
//       COUNT(*) as total_transactions,
//       SUM(total_amount) as total_amount,
//       SUM(CASE WHEN payment_status = 'captured' THEN total_amount ELSE 0 END) as captured_amount,
//       SUM(CASE WHEN payment_status = 'failed' THEN total_amount ELSE 0 END) as failed_amount,
//       COUNT(CASE WHEN payment_status = 'captured' THEN 1 END) as successful_payments,
//       COUNT(CASE WHEN payment_status = 'failed' THEN 1 END) as failed_payments,
//       COUNT(CASE WHEN order_status = 'active' THEN 1 END) as active_orders,
//       COUNT(CASE WHEN order_status = 'pending' THEN 1 END) as pending_orders,
//       SUM(credit_used) as total_credit_used,
//       COUNT(CASE WHEN payment_gateway = 'credit' THEN 1 END) as credit_payments
//     FROM transactions
//     WHERE created_at BETWEEN :startDate AND :endDate
//   `, {
//     replacements: {
//       startDate: startDate || new Date(Date.now() - 30 * 24 * 60 * 60 * 1000),
//       endDate: endDate || new Date(),
//     },
//     type: this.sequelize.QueryTypes.SELECT,
//   });

//   return result;
// };

// // ============================================
// // EXPORT
// // ============================================
// module.exports = Transaction;





// src/models/Transaction.model.js

const { DataTypes, Op } = require("sequelize");
const db = require("../Config/db");

const sequelize = db.sequelize;

const Transaction = sequelize.define(
  "Transaction",
  {
    // ============================================
    // ORDER INFORMATION
    // ============================================

    whmcs_order_id: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
      validate: {
        notEmpty: true,
      },
    },

    whmcs_invoice_id: {
      type: DataTypes.STRING,
      allowNull: false,
    },

    product_id: {
      type: DataTypes.STRING,
      allowNull: false,
    },

    product_name: {
      type: DataTypes.STRING,
      allowNull: false,
    },

    product_type: {
      type: DataTypes.ENUM(
        "vps",
        "cloud",
        "dedicated",
        "hosting",
        "ssl",
        "domain",
        "other"
      ),
      allowNull: false,
      defaultValue: "other",
    },

    billing_cycle: {
      type: DataTypes.ENUM(
        "Monthly",
        "Quarterly",
        "Semiannually",
        "Annually",
        "Biennially",
        "Triennially"
      ),
      allowNull: false,
      defaultValue: "Monthly",
    },

    quantity: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 1,
    },

    config_options: {
      type: DataTypes.JSON,
      allowNull: true,
      defaultValue: {},
    },

    custom_fields: {
      type: DataTypes.JSON,
      allowNull: true,
      defaultValue: {},
    },

    // ============================================
    // RAZORPAY INFORMATION
    // ============================================

    razorpay_order_id: {
      type: DataTypes.STRING,
      allowNull: true,
      unique: true,
    },

    razorpay_payment_id: {
      type: DataTypes.STRING,
      allowNull: true,
    },

    razorpay_signature: {
      type: DataTypes.STRING,
      allowNull: true,
    },

    amount: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
      validate: {
        min: 0,
      },
    },

    currency: {
      type: DataTypes.STRING,
      allowNull: false,
      defaultValue: "INR",
    },

    payment_status: {
      type: DataTypes.ENUM(
        "created",
        "pending",
        "captured",
        "failed",
        "refunded",
        "partially_refunded",
        "disputed"
      ),
      allowNull: false,
      defaultValue: "created",
    },

    payment_method: {
      type: DataTypes.STRING,
      allowNull: true,
    },

    bank_name: {
      type: DataTypes.STRING,
      allowNull: true,
    },

    wallet_type: {
      type: DataTypes.STRING,
      allowNull: true,
    },

    vpa: {
      type: DataTypes.STRING,
      allowNull: true,
    },

    customer_email: {
      type: DataTypes.STRING,
      allowNull: true,
    },

    customer_phone: {
      type: DataTypes.STRING,
      allowNull: true,
    },

    payment_description: {
      type: DataTypes.TEXT,
      allowNull: true,
    },

    razorpay_notes: {
      type: DataTypes.JSON,
      allowNull: true,
      defaultValue: {},
    },

    refunds: {
      type: DataTypes.JSON,
      allowNull: true,
      defaultValue: [],
    },

    // ============================================
    // CREDIT INFORMATION
    // ============================================

    credit_used: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
      defaultValue: 0,
      validate: {
        min: 0,
      },
    },

    credit_deducted: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
      defaultValue: 0,
      validate: {
        min: 0,
      },
    },

    razorpay_amount: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
      defaultValue: 0,
      validate: {
        min: 0,
      },
    },

    credit_balance_before: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: true,
      defaultValue: 0,
    },

    credit_balance_after: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: true,
      defaultValue: 0,
    },

    // ============================================
    // CUSTOMER INFORMATION
    // ============================================

    client_id: {
      type: DataTypes.STRING,
      allowNull: false,
    },

    first_name: {
      type: DataTypes.STRING,
      allowNull: false,
    },

    last_name: {
      type: DataTypes.STRING,
      allowNull: false,
    },

    email: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        isEmail: true,
      },
    },

    phone: {
      type: DataTypes.STRING,
      allowNull: false,
    },

    company: {
      type: DataTypes.STRING,
      allowNull: true,
    },

    address_1: {
      type: DataTypes.STRING,
      allowNull: false,
    },

    address_2: {
      type: DataTypes.STRING,
      allowNull: true,
    },

    city: {
      type: DataTypes.STRING,
      allowNull: false,
    },

    state: {
      type: DataTypes.STRING,
      allowNull: false,
    },

    zip_code: {
      type: DataTypes.STRING,
      allowNull: false,
    },

    country: {
      type: DataTypes.STRING,
      allowNull: false,
      defaultValue: "IN",
    },

    // ============================================
    // GST & TAX INFORMATION
    // ============================================

    base_price: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
      defaultValue: 0,
    },

    config_total: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
      defaultValue: 0,
    },

    subtotal: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
      defaultValue: 0,
    },

    cgst_amount: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
      defaultValue: 0,
    },

    sgst_amount: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
      defaultValue: 0,
    },

    gst_rate: {
      type: DataTypes.DECIMAL(5, 2),
      allowNull: false,
      defaultValue: 9.0,
    },

    total_amount: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
      validate: {
        min: 0,
      },
    },

    // ============================================
    // ORDER STATUS
    // ============================================

    order_status: {
      type: DataTypes.ENUM(
        "pending",
        "active",
        "suspended",
        "cancelled",
        "completed",
        "fraud"
      ),
      allowNull: false,
      defaultValue: "pending",
    },

    payment_gateway: {
      type: DataTypes.ENUM(
        "razorpay",
        "stripe",
        "paypal",
        "banktransfer",
        "mailin",
        "credit"
      ),
      allowNull: false,
      defaultValue: "razorpay",
    },

    // ============================================
    // TIMESTAMPS
    // ============================================

    order_date: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW,
    },

    payment_date: {
      type: DataTypes.DATE,
      allowNull: true,
    },

    accepted_date: {
      type: DataTypes.DATE,
      allowNull: true,
    },

    // ============================================
    // VPS / DEDICATED SERVER SPECIFIC
    // ============================================

    hostname: {
      type: DataTypes.STRING,
      allowNull: true,
    },

    root_password: {
      type: DataTypes.STRING,
      allowNull: true,
    },

    ns1_prefix: {
      type: DataTypes.STRING,
      allowNull: true,
    },

    ns2_prefix: {
      type: DataTypes.STRING,
      allowNull: true,
    },

    // ============================================
    // DOMAIN SPECIFIC
    // ============================================

    domain_name: {
      type: DataTypes.STRING,
      allowNull: true,
    },

    domain_type: {
      type: DataTypes.ENUM("register", "transfer", "renew"),
      allowNull: true,
    },

    reg_period: {
      type: DataTypes.INTEGER,
      allowNull: true,
    },

    epp_code: {
      type: DataTypes.STRING,
      allowNull: true,
    },

    dns_management: {
      type: DataTypes.BOOLEAN,
      allowNull: true,
      defaultValue: false,
    },

    email_forwarding: {
      type: DataTypes.BOOLEAN,
      allowNull: true,
      defaultValue: false,
    },

    id_protection: {
      type: DataTypes.BOOLEAN,
      allowNull: true,
      defaultValue: false,
    },

    // ============================================
    // PROMOTION INFORMATION
    // ============================================

    promo_code: {
      type: DataTypes.STRING,
      allowNull: true,
    },

    promo_discount: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: true,
      defaultValue: 0,
    },

    affiliate_id: {
      type: DataTypes.STRING,
      allowNull: true,
    },

    // ============================================
    // RAZORPAY AUTOPAY / SUBSCRIPTION
    // ============================================

    razorpay_subscription_id: {
      type: DataTypes.STRING(100),
      allowNull: true,
      unique: true,
    },

    razorpay_customer_id: {
      type: DataTypes.STRING(100),
      allowNull: true,
    },

    razorpay_plan_id: {
      type: DataTypes.STRING(100),
      allowNull: true,
    },

    subscription_status: {
      type: DataTypes.STRING(50),
      allowNull: true,
    },

    subscription_start_at: {
      type: DataTypes.DATE,
      allowNull: true,
    },

    subscription_end_at: {
      type: DataTypes.DATE,
      allowNull: true,
    },

    next_payment_at: {
      type: DataTypes.DATE,
      allowNull: true,
    },

    auto_pay_enabled: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: false,
    },

    subscription_quantity: {
      type: DataTypes.INTEGER,
      allowNull: true,
      defaultValue: 1,
    },

    // ============================================
    // ADDITIONAL INFORMATION
    // ============================================

    notes: {
      type: DataTypes.TEXT,
      allowNull: true,
    },

    ip_address: {
      type: DataTypes.STRING,
      allowNull: true,
    },

    user_agent: {
      type: DataTypes.TEXT,
      allowNull: true,
    },

    metadata: {
      type: DataTypes.JSON,
      allowNull: true,
      defaultValue: {},
    },

    // ============================================
    // ERROR LOGGING
    // ============================================

    error_logs: {
      type: DataTypes.JSON,
      allowNull: true,
      defaultValue: [],
    },
  },

  {
    tableName: "transactions",

    timestamps: true,

    createdAt: "created_at",
    updatedAt: "updated_at",

    indexes: [
      {
        fields: ["whmcs_order_id"],
        unique: true,
      },

      {
        fields: ["razorpay_order_id"],
        unique: true,
        where: {
          razorpay_order_id: {
            [Op.ne]: null,
          },
        },
      },

      {
        fields: ["razorpay_payment_id"],
      },

     

      {
        fields: ["razorpay_customer_id"],
      },

      {
        fields: ["razorpay_plan_id"],
      },

      {
        fields: ["subscription_status"],
      },

      {
        fields: ["next_payment_at"],
      },

      {
        fields: ["auto_pay_enabled"],
      },

      {
        fields: ["client_id"],
      },

      {
        fields: ["email"],
      },

      {
        fields: ["payment_status"],
      },

      {
        fields: ["order_status"],
      },

      {
        fields: ["created_at"],
      },
    ],
  }
);

// ============================================
// MODEL METHODS
// ============================================

// Find by WHMCS Order ID
Transaction.findByWhmcsOrderId = async function (orderId) {
  return await this.findOne({
    where: { whmcs_order_id: orderId },
  });
};

// Find by Razorpay Order ID
Transaction.findByRazorpayOrderId = async function (orderId) {
  return await this.findOne({
    where: { razorpay_order_id: orderId },
  });
};

// Find by Razorpay Payment ID
Transaction.findByRazorpayPaymentId = async function (paymentId) {
  return await this.findOne({
    where: { razorpay_payment_id: paymentId },
  });
};

// Find by Razorpay Subscription ID
Transaction.findByRazorpaySubscriptionId = async function (subscriptionId) {
  return await this.findOne({
    where: {
      razorpay_subscription_id: subscriptionId,
    },
  });
};

// Find all transactions for a subscription
Transaction.findAllBySubscriptionId = async function (subscriptionId) {
  return await this.findAll({
    where: {
      razorpay_subscription_id: subscriptionId,
    },
    order: [["created_at", "DESC"]],
  });
};

// Find by Client ID
Transaction.findByClientId = async function (
  clientId,
  limit = 10,
  offset = 0
) {
  return await this.findAndCountAll({
    where: { client_id: clientId },
    order: [["created_at", "DESC"]],
    limit,
    offset,
  });
};

// Update payment status
Transaction.prototype.updatePaymentStatus = async function (
  status,
  paymentData = {}
) {
  this.payment_status = status;

  if (status === "captured") {
    this.payment_date = new Date();

    if (paymentData.paymentId) {
      this.razorpay_payment_id = paymentData.paymentId;
    }

    if (paymentData.signature) {
      this.razorpay_signature = paymentData.signature;
    }

    if (paymentData.paymentMethod) {
      this.payment_method = paymentData.paymentMethod;
    }

    if (paymentData.bankName) {
      this.bank_name = paymentData.bankName;
    }
  }

  await this.save();

  return this;
};

// Update AutoPay subscription information
Transaction.prototype.updateSubscription = async function (
  subscriptionData = {}
) {
  if (subscriptionData.subscriptionId !== undefined) {
    this.razorpay_subscription_id =
      subscriptionData.subscriptionId;
  }

  if (subscriptionData.customerId !== undefined) {
    this.razorpay_customer_id =
      subscriptionData.customerId;
  }

  if (subscriptionData.planId !== undefined) {
    this.razorpay_plan_id =
      subscriptionData.planId;
  }

  if (subscriptionData.status !== undefined) {
    this.subscription_status =
      subscriptionData.status;
  }

  if (subscriptionData.startAt !== undefined) {
    this.subscription_start_at =
      subscriptionData.startAt;
  }

  if (subscriptionData.endAt !== undefined) {
    this.subscription_end_at =
      subscriptionData.endAt;
  }

  if (subscriptionData.nextPaymentAt !== undefined) {
    this.next_payment_at =
      subscriptionData.nextPaymentAt;
  }

  if (subscriptionData.autoPayEnabled !== undefined) {
    this.auto_pay_enabled =
      subscriptionData.autoPayEnabled;
  }

  if (subscriptionData.quantity !== undefined) {
    this.subscription_quantity =
      subscriptionData.quantity;
  }

  await this.save();

  return this;
};

// Accept order
Transaction.prototype.acceptOrder = async function () {
  this.order_status = "active";
  this.accepted_date = new Date();

  await this.save();

  return this;
};

// Add refund
Transaction.prototype.addRefund = async function (refundData) {
  const refunds = this.refunds || [];

  refunds.push({
    refundId: refundData.refundId,
    amount: refundData.amount,
    status: refundData.status || "pending",
    createdAt: new Date(),
    notes: refundData.notes || "",
  });

  this.refunds = refunds;

  if (refundData.amount >= this.amount) {
    this.payment_status = "refunded";
  } else if (refundData.amount > 0) {
    this.payment_status = "partially_refunded";
  }

  await this.save();

  return this;
};

// Add error log
Transaction.prototype.addError = async function (error) {
  const logs = this.error_logs || [];

  logs.push({
    timestamp: new Date(),
    message: error.message || error,
    stack: error.stack || "",
    ...(error.response && {
      response: error.response.data,
    }),
  });

  this.error_logs = logs;

  await this.save();

  return this;
};

// Get transaction summary
Transaction.getSummary = async function (startDate, endDate) {
  const [result] = await this.sequelize.query(
    `
      SELECT 
        COUNT(*) as total_transactions,
        SUM(total_amount) as total_amount,
        SUM(
          CASE
            WHEN payment_status = 'captured'
            THEN total_amount
            ELSE 0
          END
        ) as captured_amount,
        SUM(
          CASE
            WHEN payment_status = 'failed'
            THEN total_amount
            ELSE 0
          END
        ) as failed_amount,
        COUNT(
          CASE
            WHEN payment_status = 'captured'
            THEN 1
          END
        ) as successful_payments,
        COUNT(
          CASE
            WHEN payment_status = 'failed'
            THEN 1
          END
        ) as failed_payments,
        COUNT(
          CASE
            WHEN order_status = 'active'
            THEN 1
          END
        ) as active_orders,
        COUNT(
          CASE
            WHEN order_status = 'pending'
            THEN 1
          END
        ) as pending_orders,
        SUM(credit_used) as total_credit_used,
        COUNT(
          CASE
            WHEN payment_gateway = 'credit'
            THEN 1
          END
        ) as credit_payments
      FROM transactions
      WHERE created_at BETWEEN :startDate AND :endDate
    `,
    {
      replacements: {
        startDate:
          startDate ||
          new Date(
            Date.now() -
              30 * 24 * 60 * 60 * 1000
          ),

        endDate: endDate || new Date(),
      },

      type: this.sequelize.QueryTypes.SELECT,
    }
  );

  return result;
};

// ============================================
// EXPORT
// ============================================

module.exports = Transaction;