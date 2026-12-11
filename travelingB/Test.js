
require("dotenv").config();

const Razorpay = require("razorpay");

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID.trim(),
  key_secret: process.env.RAZORPAY_KEY_SECRET.trim(),
});

async function testConnection() {
  try {
    const result = await razorpay.orders.create({
      amount: 50000,
      currency: "INR",
      receipt: "test_receipt_001",
    });

    console.log("Razorpay connection successful!");
    console.log("Order ID:", result.id);
    console.log("Amount:", result.amount);
  } catch (error) {
    console.log("Razorpay connection failed!");

    console.log("Status:", error.statusCode);
    console.log("Code:", error.error?.code);
    console.log("Description:", error.error?.description);
    console.log("Message:", error.message);
  }
}

testConnection();
