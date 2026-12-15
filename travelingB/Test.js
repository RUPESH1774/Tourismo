
require("dotenv").config();
const Razorpay = require("razorpay");

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID.trim(),
  key_secret: process.env.RAZORPAY_KEY_SECRET.trim(),
});

async function test() {
  try {
    const result = await razorpay.orders.create({
      amount: 50000,
      currency: "INR",
      receipt: `test_${Date.now()}`,
    });

    console.log("SUCCESS:", result.id);
  } catch (error) {
    console.log("STATUS:", error.statusCode);
    console.log("DETAILS:", error.error);
  }
}

test();
