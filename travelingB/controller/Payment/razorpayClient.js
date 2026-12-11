const Razorpay = require("razorpay");

const getRazorpayClient = () => {
  const keyId = process.env.RAZORPAY_KEY_ID?.trim();
  const keySecret = process.env.RAZORPAY_KEY_SECRET?.trim();

  if (!keyId || !keySecret) {
    const missing = [
      !keyId && "RAZORPAY_KEY_ID",
      !keySecret && "RAZORPAY_KEY_SECRET",
    ].filter(Boolean);

    throw Object.assign(
      new Error(`Payment service is not configured. Set ${missing.join(" and ")} in the backend environment.`),
      { statusCode: 503 },
    );
  }

  if (!/^rzp_(test|live)_[A-Za-z0-9]+$/.test(keyId)) {
    throw Object.assign(
      new Error(
        "RAZORPAY_KEY_ID has an invalid format. Copy the complete key ID from the Razorpay Dashboard without extra characters.",
      ),
      { statusCode: 503 },
    );
  }

  return {
    client: new Razorpay({
      key_id: keyId,
      key_secret: keySecret,
    }),
    keyId,
    keySecret,
  };
};

module.exports = getRazorpayClient;
