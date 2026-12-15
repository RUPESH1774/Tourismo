// const Razorpay = require("razorpay");

// const getRazorpayClient = () => {
//   const keyId = process.env.RAZORPAY_KEY_ID?.trim();
//   const keySecret = process.env.RAZORPAY_KEY_SECRET?.trim();

//   if (!keyId || !keySecret) {
//     const missing = [
//       !keyId && "RAZORPAY_KEY_ID",
//       !keySecret && "RAZORPAY_KEY_SECRET",
//     ].filter(Boolean);

//     throw Object.assign(
//       new Error(`Payment service is not configured. Set ${missing.join(" and ")} in the backend environment.`),
//       { statusCode: 503 },
//     );
//   }

//   if (!/^rzp_(test|live)_[A-Za-z0-9]+$/.test(keyId)) {
//     throw Object.assign(
//       new Error(
//         "RAZORPAY_KEY_ID has an invalid format. Copy the complete key ID from the Razorpay Dashboard without extra characters.",
//       ),
//       { statusCode: 503 },
//     );
//   }
//   console.log("Razorpay Configuration:", {
//     keyIdExists: Boolean(keyId),
//     secretExists: Boolean(keySecret),
//     keyMode: keyId?.startsWith("rzp_test_")
//       ? "TEST"
//       : keyId?.startsWith("rzp_live_")
//         ? "LIVE"
//         : "INVALID",
//     keyIdLength: keyId?.length,
//     secretLength: keySecret?.length,
//   });
//   return {
//     client: new Razorpay({
//       key_id: keyId,
//       key_secret: keySecret,
//     }),
//     keyId,
//     keySecret,
//   };

// };

// module.exports = getRazorpayClient;


const Razorpay = require("razorpay");

const getRazorpayClient = () => {
  const keyId = process.env.RAZORPAY_KEY_ID?.trim();
  const keySecret = process.env.RAZORPAY_KEY_SECRET?.trim();

  if (!keyId || !keySecret) {
    throw Object.assign(
      new Error("Razorpay credentials are missing."),
      { statusCode: 503 }
    );
  }

  if (!/^rzp_(test|live)_[A-Za-z0-9]+$/.test(keyId)) {
    throw Object.assign(
      new Error("Invalid Razorpay Key ID."),
      { statusCode: 503 }
    );
  }

  const mode = keyId.startsWith("rzp_test_")
    ? "TEST"
    : "LIVE";

  console.log("Razorpay Configuration:", {
    keyIdExists: true,
    secretExists: true,
    keyMode: mode,
  });

  const client = new Razorpay({
    key_id: keyId,
    key_secret: keySecret,
  });

  return { client, keyId };
};

module.exports = getRazorpayClient;
