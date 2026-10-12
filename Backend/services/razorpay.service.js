// // services/razorpay.service.js

// const Razorpay = require("razorpay");
// const crypto = require("crypto");
// require("dotenv").config();

// class RazorpayService {
//   constructor() {
//     if (!process.env.RAZORPAY_KEY_ID) {
//       console.error("❌ RAZORPAY_KEY_ID is missing");
//     }

//     if (!process.env.RAZORPAY_KEY_SECRET) {
//       console.error("❌ RAZORPAY_KEY_SECRET is missing");
//     }

//     this.razorpay = new Razorpay({
//       key_id: process.env.RAZORPAY_KEY_ID,
//       key_secret: process.env.RAZORPAY_KEY_SECRET,
//     });
//   }

//   // =========================================================
//   // CREATE RAZORPAY ORDER
//   // =========================================================

//   async createOrder(
//     amount,
//     currency = "INR",
//     receipt = null,
//     notes = {}
//   ) {
//     try {
//       const numericAmount = Number(amount);

//       if (!numericAmount || numericAmount <= 0) {
//         return {
//           success: false,
//           message: "Invalid payment amount",
//         };
//       }

//       const options = {
//         amount: Math.round(numericAmount * 100),
//         currency,
//         receipt: receipt || `order_${Date.now()}`,
//         notes: notes || {},
//       };

//       console.log("📦 Creating Razorpay order:", {
//         amount: options.amount,
//         currency: options.currency,
//         receipt: options.receipt,
//       });

//       const order = await this.razorpay.orders.create(options);

//       console.log(" Razorpay order created:", order.id);

//       return {
//         success: true,
//         order: {
//           id: order.id,
//           entity: order.entity,
//           amount: order.amount,
//           amount_paid: order.amount_paid,
//           amount_due: order.amount_due,
//           currency: order.currency,
//           receipt: order.receipt,
//           status: order.status,
//           attempts: order.attempts,
//           created_at: order.created_at,
//           notes: order.notes,
//         },
//       };
//     } catch (error) {
//       console.error(
//         "❌ Razorpay order creation error:",
//         error
//       );

//       return {
//         success: false,
//         message:
//           error?.error?.description ||
//           error?.description ||
//           error.message ||
//           "Failed to create Razorpay order",
//         error: error,
//       };
//     }
//   }

//   // =========================================================
//   // VERIFY PAYMENT SIGNATURE
//   // =========================================================

//   verifyPayment(
//     razorpayOrderId,
//     razorpayPaymentId,
//     razorpaySignature
//   ) {
//     try {
//       if (
//         !razorpayOrderId ||
//         !razorpayPaymentId ||
//         !razorpaySignature
//       ) {
//         return {
//           success: false,
//           message: "Missing Razorpay payment verification parameters",
//         };
//       }

//       const secret = process.env.RAZORPAY_KEY_SECRET;

//       if (!secret) {
//         return {
//           success: false,
//           message: "RAZORPAY_KEY_SECRET is not configured",
//         };
//       }

//       const body =
//         `${razorpayOrderId}|${razorpayPaymentId}`;

//       const expectedSignature = crypto
//         .createHmac("sha256", secret)
//         .update(body)
//         .digest("hex");

//       const isAuthentic =
//         expectedSignature === razorpaySignature;

//       console.log(
//         isAuthentic
//           ? "✅ Razorpay signature verified"
//           : "❌ Razorpay signature verification failed"
//       );

//       return {
//         success: isAuthentic,
//         message: isAuthentic
//           ? "Payment verified successfully"
//           : "Payment verification failed",
//       };
//     } catch (error) {
//       console.error(
//         "❌ Payment verification error:",
//         error
//       );

//       return {
//         success: false,
//         message:
//           error.message ||
//           "Payment verification failed",
//         error,
//       };
//     }
//   }

//   // =========================================================
//   // GET PAYMENT DETAILS
//   // =========================================================

//   async getPaymentDetails(paymentId) {
//     try {
//       if (!paymentId) {
//         return {
//           success: false,
//           message: "Payment ID is required",
//         };
//       }

//       const payment =
//         await this.razorpay.payments.fetch(paymentId);

//       return {
//         success: true,
//         payment: {
//           id: payment.id,
//           entity: payment.entity,
//           amount: payment.amount / 100,
//           currency: payment.currency,
//           status: payment.status,
//           order_id: payment.order_id,

//           method: payment.method,
//           bank: payment.bank || null,
//           wallet: payment.wallet || null,
//           vpa: payment.vpa || null,

//           email: payment.email || null,
//           contact: payment.contact || null,

//           description: payment.description || null,

//           fee: payment.fee
//             ? payment.fee / 100
//             : 0,

//           tax: payment.tax
//             ? payment.tax / 100
//             : 0,

//           captured: payment.captured,

//           created_at: payment.created_at,

//           notes: payment.notes || {},
//         },
//       };
//     } catch (error) {
//       console.error(
//         "❌ Get payment details error:",
//         error
//       );

//       return {
//         success: false,
//         message:
//           error?.error?.description ||
//           error.message ||
//           "Failed to get payment details",
//         error,
//       };
//     }
//   }

//   // =========================================================
//   // CAPTURE PAYMENT
//   // =========================================================

//   async capturePayment(
//     paymentId,
//     amount,
//     currency = "INR"
//   ) {
//     try {
//       if (!paymentId) {
//         return {
//           success: false,
//           message: "Payment ID is required",
//         };
//       }

//       const numericAmount = Number(amount);

//       if (!numericAmount || numericAmount <= 0) {
//         return {
//           success: false,
//           message: "Invalid payment amount",
//         };
//       }

//       const capture =
//         await this.razorpay.payments.capture(
//           paymentId,
//           Math.round(numericAmount * 100),
//           currency
//         );

//       return {
//         success: true,
//         payment: {
//           id: capture.id,
//           order_id: capture.order_id,
//           amount: capture.amount / 100,
//           currency: capture.currency,
//           status: capture.status,
//           method: capture.method,
//           captured: capture.captured,
//           created_at: capture.created_at,
//         },
//       };
//     } catch (error) {
//       console.error(
//         "❌ Capture payment error:",
//         error
//       );

//       return {
//         success: false,
//         message:
//           error?.error?.description ||
//           error.message ||
//           "Failed to capture payment",
//         error,
//       };
//     }
//   }

//   // =========================================================
//   // REFUND PAYMENT
//   // =========================================================

//   async refundPayment(
//     paymentId,
//     amount = null,
//     notes = {}
//   ) {
//     try {
//       if (!paymentId) {
//         return {
//           success: false,
//           message: "Payment ID is required",
//         };
//       }

//       const options = {
//         notes: notes || {},
//       };

//       if (amount !== null && amount !== undefined) {
//         const numericAmount = Number(amount);

//         if (!numericAmount || numericAmount <= 0) {
//           return {
//             success: false,
//             message: "Invalid refund amount",
//           };
//         }

//         options.amount =
//           Math.round(numericAmount * 100);
//       }

//       const refund =
//         await this.razorpay.payments.refund(
//           paymentId,
//           options
//         );

//       return {
//         success: true,
//         refund: {
//           id: refund.id,
//           payment_id: refund.payment_id,
//           amount: refund.amount / 100,
//           currency: refund.currency,
//           status: refund.status,
//           created_at: refund.created_at,
//           notes: refund.notes || {},
//         },
//       };
//     } catch (error) {
//       console.error(
//         "❌ Refund payment error:",
//         error
//       );

//       return {
//         success: false,
//         message:
//           error?.error?.description ||
//           error.message ||
//           "Failed to refund payment",
//         error,
//       };
//     }
//   }

//   // =========================================================
//   // GET ORDER DETAILS
//   // =========================================================

//   async getOrderDetails(orderId) {
//     try {
//       if (!orderId) {
//         return {
//           success: false,
//           message: "Order ID is required",
//         };
//       }

//       const order =
//         await this.razorpay.orders.fetch(orderId);

//       return {
//         success: true,
//         order: {
//           id: order.id,
//           amount: order.amount / 100,
//           amount_paid: order.amount_paid / 100,
//           amount_due: order.amount_due / 100,
//           currency: order.currency,
//           status: order.status,
//           receipt: order.receipt,
//           attempts: order.attempts,
//           created_at: order.created_at,
//           notes: order.notes || {},
//         },
//       };
//     } catch (error) {
//       console.error(
//         "❌ Get order details error:",
//         error
//       );

//       return {
//         success: false,
//         message:
//           error?.error?.description ||
//           error.message ||
//           "Failed to get order details",
//         error,
//       };
//     }
//   }

//   // =========================================================
//   // GET ALL PAYMENTS OF AN ORDER
//   // =========================================================

//   async getOrderPayments(orderId) {
//     try {
//       if (!orderId) {
//         return {
//           success: false,
//           message: "Order ID is required",
//         };
//       }

//       const payments =
//         await this.razorpay.orders.fetchPayments(
//           orderId
//         );

//       return {
//         success: true,

//         payments: (payments.items || []).map(
//           (payment) => ({
//             id: payment.id,
//             order_id: payment.order_id,
//             amount: payment.amount / 100,
//             currency: payment.currency,
//             status: payment.status,
//             method: payment.method,
//             bank: payment.bank || null,
//             wallet: payment.wallet || null,
//             vpa: payment.vpa || null,
//             email: payment.email || null,
//             contact: payment.contact || null,
//             captured: payment.captured,
//             created_at: payment.created_at,
//           })
//         ),

//         total: payments.count || 0,
//       };
//     } catch (error) {
//       console.error(
//         "❌ Get order payments error:",
//         error
//       );

//       return {
//         success: false,
//         message:
//           error?.error?.description ||
//           error.message ||
//           "Failed to get order payments",
//         error,
//       };
//     }
//   }

//   // =========================================================
//   // CREATE PLAN
//   // =========================================================

//   async createPlan(options) {
//     try {
//       if (!options) {
//         return {
//           success: false,
//           message: "Plan options are required",
//         };
//       }

//       const plan =
//         await this.razorpay.plans.create(options);

//       return {
//         success: true,

//         plan: {
//           id: plan.id,
//           amount: plan.amount / 100,
//           currency: plan.currency,
//           interval: plan.interval,
//           interval_count: plan.interval_count,
//           name: plan.item?.name || null,
//           description: plan.item?.description || null,
//           created_at: plan.created_at,
//         },
//       };
//     } catch (error) {
//       console.error(
//         "❌ Create plan error:",
//         error
//       );

//       return {
//         success: false,
//         message:
//           error?.error?.description ||
//           error.message ||
//           "Failed to create plan",
//         error,
//       };
//     }
//   }

//   // =========================================================
//   // CREATE SUBSCRIPTION
//   // =========================================================

//   async createSubscription(options) {
//     try {
//       if (!options) {
//         return {
//           success: false,
//           message: "Subscription options are required",
//         };
//       }

//       const subscription =
//         await this.razorpay.subscriptions.create(
//           options
//         );

//       return {
//         success: true,

//         subscription: {
//           id: subscription.id,
//           plan_id: subscription.plan_id,
//           customer_id:
//             subscription.customer_id || null,
//           status: subscription.status,

//           current_start:
//             subscription.current_start,

//           current_end:
//             subscription.current_end,

//           ended_at:
//             subscription.ended_at || null,

//           quantity:
//             subscription.quantity,

//           notes:
//             subscription.notes || {},

//           created_at:
//             subscription.created_at,
//         },
//       };
//     } catch (error) {
//       console.error(
//         "❌ Create subscription error:",
//         error
//       );

//       return {
//         success: false,
//         message:
//           error?.error?.description ||
//           error.message ||
//           "Failed to create subscription",
//         error,
//       };
//     }
//   }

//   // =========================================================
//   // CANCEL SUBSCRIPTION
//   // =========================================================

//   async cancelSubscription(
//     subscriptionId,
//     cancelAtCycleEnd = false
//   ) {
//     try {
//       if (!subscriptionId) {
//         return {
//           success: false,
//           message: "Subscription ID is required",
//         };
//       }

//       const subscription =
//         await this.razorpay.subscriptions.cancel(
//           subscriptionId,
//           {
//             cancel_at_cycle_end:
//               cancelAtCycleEnd,
//           }
//         );

//       return {
//         success: true,

//         subscription: {
//           id: subscription.id,
//           status: subscription.status,
//           cancelled_at:
//             subscription.cancelled_at || null,
//         },
//       };
//     } catch (error) {
//       console.error(
//         "❌ Cancel subscription error:",
//         error
//       );

//       return {
//         success: false,
//         message:
//           error?.error?.description ||
//           error.message ||
//           "Failed to cancel subscription",
//         error,
//       };
//     }
//   }

//   // =========================================================
//   // CREATE CUSTOMER
//   // =========================================================

//   async createCustomer(
//     name,
//     email,
//     contact,
//     notes = {}
//   ) {
//     try {
//       if (!name || !email || !contact) {
//         return {
//           success: false,
//           message:
//             "Name, email and contact are required",
//         };
//       }

//       const customer =
//         await this.razorpay.customers.create({
//           name,
//           email,
//           contact,
//           notes: notes || {},
//         });

//       return {
//         success: true,

//         customer: {
//           id: customer.id,
//           name: customer.name,
//           email: customer.email,
//           contact: customer.contact,
//           created_at: customer.created_at,
//           notes: customer.notes || {},
//         },
//       };
//     } catch (error) {
//       console.error(
//         "❌ Create customer error:",
//         error
//       );

//       return {
//         success: false,
//         message:
//           error?.error?.description ||
//           error.message ||
//           "Failed to create customer",
//         error,
//       };
//     }
//   }

//   // =========================================================
//   // GET CUSTOMER DETAILS
//   // =========================================================

//   async getCustomerDetails(customerId) {
//     try {
//       if (!customerId) {
//         return {
//           success: false,
//           message: "Customer ID is required",
//         };
//       }

//       const customer =
//         await this.razorpay.customers.fetch(
//           customerId
//         );

//       return {
//         success: true,

//         customer: {
//           id: customer.id,
//           name: customer.name,
//           email: customer.email,
//           contact: customer.contact,
//           created_at: customer.created_at,
//           notes: customer.notes || {},
//         },
//       };
//     } catch (error) {
//       console.error(
//         "❌ Get customer details error:",
//         error
//       );

//       return {
//         success: false,
//         message:
//           error?.error?.description ||
//           error.message ||
//           "Failed to get customer details",
//         error,
//       };
//     }
//   }

//   // =========================================================
//   // CREATE PAYMENT LINK
//   // =========================================================

//   async createPaymentLink(options) {
//     try {
//       if (!options || !options.amount) {
//         return {
//           success: false,
//           message: "Payment link amount is required",
//         };
//       }

//       const paymentLink =
//         await this.razorpay.paymentLink.create({
//           amount: Math.round(
//             Number(options.amount) * 100
//           ),

//           currency:
//             options.currency || "INR",

//           accept_partial:
//             options.acceptPartial || false,

//           first_min_partial_amount:
//             options.firstMinPartialAmount
//               ? Math.round(
//                   Number(
//                     options.firstMinPartialAmount
//                   ) * 100
//                 )
//               : undefined,

//           description:
//             options.description ||
//             "Payment for order",

//           customer:
//             options.customer || {},

//           notify:
//             options.notify || {
//               sms: false,
//               email: true,
//             },

//           reminder_enable:
//             options.reminderEnable !== undefined
//               ? options.reminderEnable
//               : true,

//           notes:
//             options.notes || {},

//           callback_url:
//             options.callbackUrl || undefined,

//           callback_method:
//             options.callbackMethod || "get",
//         });

//       return {
//         success: true,

//         paymentLink: {
//           id: paymentLink.id,
//           short_url: paymentLink.short_url,
//           amount: paymentLink.amount / 100,
//           currency: paymentLink.currency,
//           status: paymentLink.status,
//           created_at:
//             paymentLink.created_at,
//           expired_at:
//             paymentLink.expired_at || null,
//           notes:
//             paymentLink.notes || {},
//         },
//       };
//     } catch (error) {
//       console.error(
//         "❌ Create payment link error:",
//         error
//       );

//       return {
//         success: false,
//         message:
//           error?.error?.description ||
//           error.message ||
//           "Failed to create payment link",
//         error,
//       };
//     }
//   }

//   // =========================================================
//   // GET PAYMENT LINK DETAILS
//   // =========================================================

//   async getPaymentLinkDetails(paymentLinkId) {
//     try {
//       if (!paymentLinkId) {
//         return {
//           success: false,
//           message: "Payment Link ID is required",
//         };
//       }

//       const paymentLink =
//         await this.razorpay.paymentLink.fetch(
//           paymentLinkId
//         );

//       return {
//         success: true,

//         paymentLink: {
//           id: paymentLink.id,
//           short_url: paymentLink.short_url,
//           amount: paymentLink.amount / 100,
//           currency: paymentLink.currency,
//           status: paymentLink.status,
//           created_at:
//             paymentLink.created_at,
//           expired_at:
//             paymentLink.expired_at || null,
//           notes:
//             paymentLink.notes || {},
//         },
//       };
//     } catch (error) {
//       console.error(
//         "❌ Get payment link details error:",
//         error
//       );

//       return {
//         success: false,
//         message:
//           error?.error?.description ||
//           error.message ||
//           "Failed to get payment link details",
//         error,
//       };
//     }
//   }
// }

// // =========================================================
// // EXPORT SINGLETON
// // =========================================================

// module.exports = new RazorpayService();




const Razorpay = require("razorpay");
const crypto = require("crypto");
require("dotenv").config();

class RazorpayService {
  constructor() {
    if (!process.env.RAZORPAY_KEY_ID) {
      console.error("❌ RAZORPAY_KEY_ID is missing");
    }

    if (!process.env.RAZORPAY_KEY_SECRET) {
      console.error("❌ RAZORPAY_KEY_SECRET is missing");
    }

    this.razorpay = new Razorpay({
      key_id: process.env.RAZORPAY_KEY_ID,
      key_secret: process.env.RAZORPAY_KEY_SECRET,
    });
  }

  // =========================================================
  // CREATE RAZORPAY ORDER
  // =========================================================

  async createOrder(amount, currency = "INR", receipt = null, notes = {}) {
    try {
      const numericAmount = Number(amount);

      if (!numericAmount || numericAmount <= 0) {
        return { success: false, message: "Invalid payment amount" };
      }

      const options = {
        amount: Math.round(numericAmount * 100),
        currency,
        receipt: receipt || `order_${Date.now()}`,
        notes: notes || {},
      };

      console.log("📦 Creating Razorpay order:", {
        amount: options.amount,
        currency: options.currency,
        receipt: options.receipt,
      });

      const order = await this.razorpay.orders.create(options);
      console.log("✅ Razorpay order created:", order.id);

      return {
        success: true,
        order: {
          id: order.id,
          entity: order.entity,
          amount: order.amount,
          amount_paid: order.amount_paid,
          amount_due: order.amount_due,
          currency: order.currency,
          receipt: order.receipt,
          status: order.status,
          attempts: order.attempts,
          created_at: order.created_at,
          notes: order.notes,
        },
      };
    } catch (error) {
      console.error("❌ Razorpay order creation error:", error);
      return {
        success: false,
        message:
          error?.error?.description ||
          error?.description ||
          error.message ||
          "Failed to create Razorpay order",
        error,
      };
    }
  }

  // =========================================================
  // VERIFY PAYMENT SIGNATURE
  // =========================================================

  verifyPayment(razorpayOrderId, razorpayPaymentId, razorpaySignature) {
    try {
      if (!razorpayOrderId || !razorpayPaymentId || !razorpaySignature) {
        return {
          success: false,
          message: "Missing Razorpay payment verification parameters",
        };
      }

      const secret = process.env.RAZORPAY_KEY_SECRET;
      if (!secret) {
        return { success: false, message: "RAZORPAY_KEY_SECRET is not configured" };
      }

      const body = `${razorpayOrderId}|${razorpayPaymentId}`;
      const expectedSignature = crypto
        .createHmac("sha256", secret)
        .update(body)
        .digest("hex");

      const isAuthentic = expectedSignature === razorpaySignature;

      console.log(
        isAuthentic
          ? "✅ Razorpay signature verified"
          : "❌ Razorpay signature verification failed"
      );

      return {
        success: isAuthentic,
        message: isAuthentic
          ? "Payment verified successfully"
          : "Payment verification failed",
      };
    } catch (error) {
      console.error("❌ Payment verification error:", error);
      return {
        success: false,
        message: error.message || "Payment verification failed",
        error,
      };
    }
  }

  // =========================================================
  // GET PAYMENT DETAILS
  // =========================================================

  async getPaymentDetails(paymentId) {
    try {
      if (!paymentId) {
        return { success: false, message: "Payment ID is required" };
      }

      const payment = await this.razorpay.payments.fetch(paymentId);

      return {
        success: true,
        payment: {
          id: payment.id,
          entity: payment.entity,
          amount: payment.amount / 100,
          currency: payment.currency,
          status: payment.status,
          order_id: payment.order_id,
          method: payment.method,
          bank: payment.bank || null,
          wallet: payment.wallet || null,
          vpa: payment.vpa || null,
          email: payment.email || null,
          contact: payment.contact || null,
          description: payment.description || null,
          fee: payment.fee ? payment.fee / 100 : 0,
          tax: payment.tax ? payment.tax / 100 : 0,
          captured: payment.captured,
          created_at: payment.created_at,
          notes: payment.notes || {},
        },
      };
    } catch (error) {
      console.error("❌ Get payment details error:", error);
      return {
        success: false,
        message:
          error?.error?.description ||
          error.message ||
          "Failed to get payment details",
        error,
      };
    }
  }

  // =========================================================
  // CAPTURE PAYMENT
  // =========================================================

  async capturePayment(paymentId, amount, currency = "INR") {
    try {
      if (!paymentId) {
        return { success: false, message: "Payment ID is required" };
      }

      const numericAmount = Number(amount);
      if (!numericAmount || numericAmount <= 0) {
        return { success: false, message: "Invalid payment amount" };
      }

      const capture = await this.razorpay.payments.capture(
        paymentId,
        Math.round(numericAmount * 100),
        currency
      );

      return {
        success: true,
        payment: {
          id: capture.id,
          order_id: capture.order_id,
          amount: capture.amount / 100,
          currency: capture.currency,
          status: capture.status,
          method: capture.method,
          captured: capture.captured,
          created_at: capture.created_at,
        },
      };
    } catch (error) {
      console.error("❌ Capture payment error:", error);
      return {
        success: false,
        message:
          error?.error?.description ||
          error.message ||
          "Failed to capture payment",
        error,
      };
    }
  }

  // =========================================================
  // REFUND PAYMENT
  // =========================================================

  async refundPayment(paymentId, amount = null, notes = {}) {
    try {
      if (!paymentId) {
        return { success: false, message: "Payment ID is required" };
      }

      const options = { notes: notes || {} };

      if (amount !== null && amount !== undefined) {
        const numericAmount = Number(amount);
        if (!numericAmount || numericAmount <= 0) {
          return { success: false, message: "Invalid refund amount" };
        }
        options.amount = Math.round(numericAmount * 100);
      }

      const refund = await this.razorpay.payments.refund(paymentId, options);

      return {
        success: true,
        refund: {
          id: refund.id,
          payment_id: refund.payment_id,
          amount: refund.amount / 100,
          currency: refund.currency,
          status: refund.status,
          created_at: refund.created_at,
          notes: refund.notes || {},
        },
      };
    } catch (error) {
      console.error("❌ Refund payment error:", error);
      return {
        success: false,
        message:
          error?.error?.description ||
          error.message ||
          "Failed to refund payment",
        error,
      };
    }
  }

  // =========================================================
  // GET ORDER DETAILS
  // =========================================================

  async getOrderDetails(orderId) {
    try {
      if (!orderId) {
        return { success: false, message: "Order ID is required" };
      }

      const order = await this.razorpay.orders.fetch(orderId);

      return {
        success: true,
        order: {
          id: order.id,
          amount: order.amount / 100,
          amount_paid: order.amount_paid / 100,
          amount_due: order.amount_due / 100,
          currency: order.currency,
          status: order.status,
          receipt: order.receipt,
          attempts: order.attempts,
          created_at: order.created_at,
          notes: order.notes || {},
        },
      };
    } catch (error) {
      console.error("❌ Get order details error:", error);
      return {
        success: false,
        message:
          error?.error?.description ||
          error.message ||
          "Failed to get order details",
        error,
      };
    }
  }

  // =========================================================
  // GET ALL PAYMENTS OF AN ORDER
  // =========================================================

  async getOrderPayments(orderId) {
    try {
      if (!orderId) {
        return { success: false, message: "Order ID is required" };
      }

      const payments = await this.razorpay.orders.fetchPayments(orderId);

      return {
        success: true,
        payments: (payments.items || []).map((payment) => ({
          id: payment.id,
          order_id: payment.order_id,
          amount: payment.amount / 100,
          currency: payment.currency,
          status: payment.status,
          method: payment.method,
          bank: payment.bank || null,
          wallet: payment.wallet || null,
          vpa: payment.vpa || null,
          email: payment.email || null,
          contact: payment.contact || null,
          captured: payment.captured,
          created_at: payment.created_at,
        })),
        total: payments.count || 0,
      };
    } catch (error) {
      console.error("❌ Get order payments error:", error);
      return {
        success: false,
        message:
          error?.error?.description ||
          error.message ||
          "Failed to get order payments",
        error,
      };
    }
  }

  // =========================================================
  // CREATE PLAN
  // =========================================================

  async createPlan(options) {
    try {
      if (!options) {
        return { success: false, message: "Plan options are required" };
      }

      const plan = await this.razorpay.plans.create(options);

      return {
        success: true,
        plan: {
          id: plan.id,
          amount: plan.amount / 100,
          currency: plan.currency,
          interval: plan.interval,
          interval_count: plan.interval_count,
          name: plan.item?.name || null,
          description: plan.item?.description || null,
          created_at: plan.created_at,
        },
      };
    } catch (error) {
      console.error("❌ Create plan error:", error);
      return {
        success: false,
        message:
          error?.error?.description ||
          error.message ||
          "Failed to create plan",
        error,
      };
    }
  }

  // =========================================================
  // CREATE SUBSCRIPTION
  // =========================================================

  async createSubscription(options) {
    try {
      if (!options) {
        return { success: false, message: "Subscription options are required" };
      }

      const subscription = await this.razorpay.subscriptions.create(options);

      return {
        success: true,
        subscription: {
          id: subscription.id,
          plan_id: subscription.plan_id,
          customer_id: subscription.customer_id || null,
          status: subscription.status,
          current_start: subscription.current_start,
          current_end: subscription.current_end,
          ended_at: subscription.ended_at || null,
          charge_at: subscription.charge_at || null,   // ← ADDED
          start_at: subscription.start_at || null,     // ← ADDED
          end_at: subscription.end_at || null,         // ← ADDED
          quantity: subscription.quantity,
          total_count: subscription.total_count,
          paid_count: subscription.paid_count,
          remaining_count: subscription.remaining_count,
          short_url: subscription.short_url || null,
          notes: subscription.notes || {},
          created_at: subscription.created_at,
        },
      };
    } catch (error) {
      console.error("❌ Create subscription error:", error);
      return {
        success: false,
        message:
          error?.error?.description ||
          error.message ||
          "Failed to create subscription",
        error,
      };
    }
  }

  // =========================================================
  // FETCH SUBSCRIPTION
  // =========================================================

  async fetchSubscription(subscriptionId) {
    try {
      if (!subscriptionId) {
        return { success: false, message: "Subscription ID is required" };
      }

      const subscription = await this.razorpay.subscriptions.fetch(
        subscriptionId
      );

      return {
        success: true,
        subscription: {
          id: subscription.id,
          plan_id: subscription.plan_id,
          customer_id: subscription.customer_id || null,
          status: subscription.status,
          current_start: subscription.current_start,
          current_end: subscription.current_end,
          ended_at: subscription.ended_at || null,
          charge_at: subscription.charge_at || null,
          start_at: subscription.start_at || null,
          end_at: subscription.end_at || null,
          quantity: subscription.quantity,
          total_count: subscription.total_count,
          paid_count: subscription.paid_count,
          remaining_count: subscription.remaining_count,
          short_url: subscription.short_url || null,
          notes: subscription.notes || {},
          created_at: subscription.created_at,
        },
      };
    } catch (error) {
      console.error("❌ Fetch subscription error:", error);
      return {
        success: false,
        message:
          error?.error?.description ||
          error.message ||
          "Failed to fetch subscription",
        error,
      };
    }
  }

  // =========================================================
  // CANCEL SUBSCRIPTION
  // =========================================================

  async cancelSubscription(subscriptionId, cancelAtCycleEnd = false) {
    try {
      if (!subscriptionId) {
        return { success: false, message: "Subscription ID is required" };
      }

      const subscription = await this.razorpay.subscriptions.cancel(
        subscriptionId,
        { cancel_at_cycle_end: cancelAtCycleEnd ? 1 : 0 }
      );

      return {
        success: true,
        subscription: {
          id: subscription.id,
          status: subscription.status,
          cancelled_at: subscription.cancelled_at || null,
        },
      };
    } catch (error) {
      console.error("❌ Cancel subscription error:", error);
      return {
        success: false,
        message:
          error?.error?.description ||
          error.message ||
          "Failed to cancel subscription",
        error,
      };
    }
  }

  // =========================================================
  // PAUSE SUBSCRIPTION
  // =========================================================

  async pauseSubscription(subscriptionId) {
    try {
      if (!subscriptionId) {
        return { success: false, message: "Subscription ID is required" };
      }

      const subscription = await this.razorpay.subscriptions.pause(
        subscriptionId,
        { pause_at: "now" }
      );

      return {
        success: true,
        subscription: {
          id: subscription.id,
          status: subscription.status,
          paused_at: subscription.paused_at || null,
        },
      };
    } catch (error) {
      console.error("❌ Pause subscription error:", error);
      return {
        success: false,
        message:
          error?.error?.description ||
          error.message ||
          "Failed to pause subscription",
        error,
      };
    }
  }

  // =========================================================
  // RESUME SUBSCRIPTION
  // =========================================================

  async resumeSubscription(subscriptionId) {
    try {
      if (!subscriptionId) {
        return { success: false, message: "Subscription ID is required" };
      }

      const subscription = await this.razorpay.subscriptions.resume(
        subscriptionId,
        { resume_at: "now" }
      );

      return {
        success: true,
        subscription: {
          id: subscription.id,
          status: subscription.status,
          charge_at: subscription.charge_at || null,
        },
      };
    } catch (error) {
      console.error("❌ Resume subscription error:", error);
      return {
        success: false,
        message:
          error?.error?.description ||
          error.message ||
          "Failed to resume subscription",
        error,
      };
    }
  }

  // =========================================================
  // VERIFY WEBHOOK SIGNATURE
  // =========================================================

  verifyWebhookSignature(rawBody, signature, secret) {
    try {
      if (!rawBody || !signature) {
        return { success: false, message: "Missing body or signature" };
      }

      const webhookSecret = secret || process.env.RAZORPAY_WEBHOOK_SECRET;
      if (!webhookSecret) {
        return {
          success: false,
          message: "RAZORPAY_WEBHOOK_SECRET is not configured",
        };
      }

      const expectedSignature = crypto
        .createHmac("sha256", webhookSecret)
        .update(rawBody)
        .digest("hex");

      const isAuthentic = expectedSignature === signature;

      console.log(
        isAuthentic
          ? "✅ Webhook signature verified"
          : "❌ Webhook signature verification failed"
      );

      return { success: isAuthentic };
    } catch (error) {
      console.error("❌ Webhook verification error:", error);
      return { success: false, message: error.message, error };
    }
  }

  // =========================================================
  // CREATE CUSTOMER
  // =========================================================

  async createCustomer(name, email, contact, notes = {}) {
    try {
      if (!name || !email || !contact) {
        return {
          success: false,
          message: "Name, email and contact are required",
        };
      }

      const customer = await this.razorpay.customers.create({
        name,
        email,
        contact,
        notes: notes || {},
      });

      return {
        success: true,
        customer: {
          id: customer.id,
          name: customer.name,
          email: customer.email,
          contact: customer.contact,
          created_at: customer.created_at,
          notes: customer.notes || {},
        },
      };
    } catch (error) {
      console.error("❌ Create customer error:", error);
      return {
        success: false,
        message:
          error?.error?.description ||
          error.message ||
          "Failed to create customer",
        error,
      };
    }
  }

  // =========================================================
  // GET CUSTOMER DETAILS
  // =========================================================

  async getCustomerDetails(customerId) {
    try {
      if (!customerId) {
        return { success: false, message: "Customer ID is required" };
      }

      const customer = await this.razorpay.customers.fetch(customerId);

      return {
        success: true,
        customer: {
          id: customer.id,
          name: customer.name,
          email: customer.email,
          contact: customer.contact,
          created_at: customer.created_at,
          notes: customer.notes || {},
        },
      };
    } catch (error) {
      console.error("❌ Get customer details error:", error);
      return {
        success: false,
        message:
          error?.error?.description ||
          error.message ||
          "Failed to get customer details",
        error,
      };
    }
  }

  // =========================================================
  // CREATE PAYMENT LINK
  // =========================================================

  async createPaymentLink(options) {
    try {
      if (!options || !options.amount) {
        return { success: false, message: "Payment link amount is required" };
      }

      const paymentLink = await this.razorpay.paymentLink.create({
        amount: Math.round(Number(options.amount) * 100),
        currency: options.currency || "INR",
        accept_partial: options.acceptPartial || false,
        first_min_partial_amount: options.firstMinPartialAmount
          ? Math.round(Number(options.firstMinPartialAmount) * 100)
          : undefined,
        description: options.description || "Payment for order",
        customer: options.customer || {},
        notify: options.notify || { sms: false, email: true },
        reminder_enable:
          options.reminderEnable !== undefined ? options.reminderEnable : true,
        notes: options.notes || {},
        callback_url: options.callbackUrl || undefined,
        callback_method: options.callbackMethod || "get",
      });

      return {
        success: true,
        paymentLink: {
          id: paymentLink.id,
          short_url: paymentLink.short_url,
          amount: paymentLink.amount / 100,
          currency: paymentLink.currency,
          status: paymentLink.status,
          created_at: paymentLink.created_at,
          expired_at: paymentLink.expired_at || null,
          notes: paymentLink.notes || {},
        },
      };
    } catch (error) {
      console.error("❌ Create payment link error:", error);
      return {
        success: false,
        message:
          error?.error?.description ||
          error.message ||
          "Failed to create payment link",
        error,
      };
    }
  }

  // =========================================================
  // GET PAYMENT LINK DETAILS
  // =========================================================

  async getPaymentLinkDetails(paymentLinkId) {
    try {
      if (!paymentLinkId) {
        return { success: false, message: "Payment Link ID is required" };
      }

      const paymentLink = await this.razorpay.paymentLink.fetch(paymentLinkId);

      return {
        success: true,
        paymentLink: {
          id: paymentLink.id,
          short_url: paymentLink.short_url,
          amount: paymentLink.amount / 100,
          currency: paymentLink.currency,
          status: paymentLink.status,
          created_at: paymentLink.created_at,
          expired_at: paymentLink.expired_at || null,
          notes: paymentLink.notes || {},
        },
      };
    } catch (error) {
      console.error("❌ Get payment link details error:", error);
      return {
        success: false,
        message:
          error?.error?.description ||
          error.message ||
          "Failed to get payment link details",
        error,
      };
    }
  }
}

// =========================================================
// EXPORT SINGLETON
// =========================================================

module.exports = new RazorpayService();