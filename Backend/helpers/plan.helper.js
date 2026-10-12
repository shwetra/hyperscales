// helpers/plan.helper.js

const AutopayPlan = require("../Models/AutopayPlan.model");
const RazorpayService = require("../services/razorpay.service");
const logger = require("../services/logger.service");

// Map WHMCS billing cycle → Razorpay plan period + interval
const CYCLE_TO_PERIOD = {
  monthly:      { period: "monthly", interval: 1 },
  quarterly:    { period: "monthly", interval: 3 },
  semiannually: { period: "monthly", interval: 6 },
  annually:     { period: "yearly",  interval: 1 },
  biennially:   { period: "yearly",  interval: 2 },
  triennially:  { period: "yearly",  interval: 3 },
};

async function findOrCreatePlan(productId, billingCycle, amount, productName) {
  const cycleKey = String(billingCycle).toLowerCase();
  const numericAmount = Number(amount);

  if (!CYCLE_TO_PERIOD[cycleKey]) {
    throw new Error(`Unsupported billing cycle: ${billingCycle}`);
  }

  // =====================================================
  // 1. Look up existing active plan
  // =====================================================
  let planRow = await AutopayPlan.findOne({
    where: {
      whmcs_product_id: String(productId),
      billing_cycle: String(billingCycle),
      is_active: true,
    },
  });

  // =====================================================
  // 2. Found + amount matches → reuse
  // =====================================================
  if (planRow && Number(planRow.amount) === numericAmount) {
    logger("✅ Reusing existing AutoPay plan", {
      planId: planRow.razorpay_plan_id,
      productId,
      billingCycle,
      amount: numericAmount,
    });
    return planRow.razorpay_plan_id;
  }

  // =====================================================
  // 3. Found but amount changed → deactivate old
  // =====================================================
  if (planRow && Number(planRow.amount) !== numericAmount) {
    logger("💰 Price changed — deactivating old plan", {
      productId,
      billingCycle,
      oldAmount: Number(planRow.amount),
      newAmount: numericAmount,
    });
    await planRow.update({ is_active: false });
  }

  // =====================================================
  // 4. Create new Razorpay plan
  // =====================================================
  const mapped = CYCLE_TO_PERIOD[cycleKey];

  logger("🆕 Creating new Razorpay plan", {
    productId,
    billingCycle,
    amount: numericAmount,
    period: mapped.period,
    interval: mapped.interval,
  });

 const planRes = await RazorpayService.createPlan({
  period: mapped.period,
  interval: mapped.interval,
  item: {
    name: `${productName || "Product"} - ${billingCycle}`,
    amount: Math.round(numericAmount * 100),   // ← must be integer
    currency: "INR",
    description: `${productName || "Product"} AutoPay (${billingCycle})`,
  },
});

  if (!planRes.success) {
    logger("❌ Razorpay plan creation failed", {
      message: planRes.message,
    });
    throw new Error(planRes.message || "Failed to create Razorpay plan");
  }

  // =====================================================
  // 5. Save to DB (handle race condition)
  // =====================================================
  try {
    await AutopayPlan.create({
      whmcs_product_id: String(productId),
      billing_cycle: String(billingCycle),
      razorpay_plan_id: planRes.plan.id,
      amount: Math.round(numericAmount * 100),
      is_active: true,
    });

    logger("✅ Plan created and saved", {
      planId: planRes.plan.id,
      productId,
      billingCycle,
    });

    return planRes.plan.id;
  } catch (err) {
    // Race condition: another request created it just now
    if (err.name === "SequelizeUniqueConstraintError") {
      logger("⚠️ Plan created concurrently — fetching existing", {
        productId,
        billingCycle,
      });

      const concurrent = await AutopayPlan.findOne({
        where: {
          whmcs_product_id: String(productId),
          billing_cycle: String(billingCycle),
          is_active: true,
        },
      });

      if (concurrent) {
        return concurrent.razorpay_plan_id;
      }
    }
    throw err;
  }
}

module.exports = { findOrCreatePlan, CYCLE_TO_PERIOD };






