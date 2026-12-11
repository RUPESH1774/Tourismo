const dotenv = require("dotenv");
const path = require("path");
dotenv.config({ path: path.join(__dirname, ".env") });
// console.log("JWT SECRET:", process.env.JWT_SECRET); // MUST be before anything else


console.log("Environment Check:", {
  keyIdExists: !!process.env.RAZORPAY_KEY_ID,
  keySecretExists: !!process.env.RAZORPAY_KEY_SECRET,
  keyIdPrefix: process.env.RAZORPAY_KEY_ID?.substring(0, 8),
});
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
const app = express();
app.use(express.json());
app.use(cors());
connectDB();
const createAdmin = require("./controller/admin/CreateAdmin");
createAdmin();
const userRoutes = require("./routes/userRoute");
app.use("/api/user", userRoutes);

const adminRoutes = require('./routes/admin');
app.use('/api/admin', adminRoutes)

const PORT = process.env.PORT || 7000;
app.listen(PORT, () => {
  console.log(`Server Running on ${PORT}`);
});
