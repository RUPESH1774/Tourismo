const UserModel = require("../Models/User/register");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");
const User = require("../Models/User/login");
const ForgotModel = require("../Models/User/forgot");

exports.register = async (req, res) => {
  try {
    const {
      name,
      email,
      password,
      address,
      phonenumber,
      gender,
      dob,
      pincode,
    } = req.body;

    if (
      !name ||
      !email ||
      !password ||
      !address ||
      !phonenumber ||
      !gender ||
      !dob ||
      !pincode
    ) {
      return res.status(400).json({
        message: "All fields are required",
      });
    }

    const existing = await UserModel.findOne({ email });

    if (existing) {
      return res.status(400).json({ message: "User already exists" });
    }

    const hash = await bcrypt.hash(password, 10);

    const user = await UserModel.create({
      name,
      email,
      address,
      phonenumber,
      gender,
      dob,
      pincode,
      password: hash,
      role: "user",
    });
    // console.log("REQ BODY:", req.body);
    return res.status(201).json({
      message: "User registered",
      user,
    });
  } catch (error) {
    return res.status(500).json({
      message: error.message,
    });
  }
};

exports.getProfile = async (req, res) => {
  try {
    const userid = req.user.id;
    const users = await UserModel.findById(userid).select("-password");
    if (!users) {
      return res.status(404).json({ message: "user not found" });
    }
    return res.status(200).json({ users, message: "user found Successfully" });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await UserModel.findOne({ email });

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(400).json({
        message: "Invalid password",
      });
    }

    const token = jwt.sign(
      {
        id: user._id,
        role: user.role,
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "7d",
      },
    );

    return res.status(200).json({
      message: "Login successful",
      role: user.role,
      token,

      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        phonenumber: user.phonenumber,
        gender: user.gender,
        dob: user.dob,
        address: user.address,
        pincode: user.pincode,
        createdAt: user.createdAt,
      },
    });
  } catch (error) {
    return res.status(500).json({
      message: error.message,
    });
  }
};

exports.forgot = async (req, res) => {
  try {
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({ message: "Email is required" });
    }

    const user = await UserModel.findOne({ email });

    if (!user) {
      return res.status(404).json({ message: "Email not registered" });
    }

    const otp = Math.floor(100000 + Math.random() * 900000).toString();

    let record = await ForgotModel.findOne({ email });

    if (record) {
      record.otp = otp;
      record.updatedAt = new Date();
      await record.save();
    } else {
      await ForgotModel.create({ email, otp });
    }

    return res.status(200).json({
      message: "OTP generated successfully",
      email,
      otp,
    });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};
