const allmem = require("../../Models/User/addmembers");
const mongoose = require("mongoose");

const IDENTITY_RULES = {
  pan: {
    regex: /^[A-Z]{5}[0-9]{4}[A-Z]$/,
    error: "Invalid PAN number (expected format: ABCDE1234F)",
  },
  adhar: {
    regex: /^[2-9][0-9]{11}$/,
    error: "Invalid Aadhaar Card number (must be 12 digits and not start with 0 or 1)",
  },
  passport: {
    regex: /^[A-Z][0-9]{7}$/,
    error: "Invalid Passport number (expected 1 uppercase letter followed by 7 digits)",
  },
  driving: {
    regex: /^[A-Z]{2}[0-9]{13}$/,
    error: "Invalid Driving License number (expected 2-letter state code followed by 13 digits)",
  },
};

exports.addmembers = async (req, res) => {
  try {
    const userid = req.user?.id;
    const {
      name,
      email,
      phonenumber,
      identity,
      identityNumber,
      Age,
      tripid,
    } = req.body;
    const cleanName = typeof name === "string" ? name.trim() : "";
    const cleanEmail =
      typeof email === "string" ? email.trim().toLowerCase() : "";
    const cleanPhone =
      typeof phonenumber === "string" ? phonenumber.trim() : "";
    const age = Number(Age);

    if (!userid) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    if (!tripid) {
      return res.status(400).json({ message: "Select a trip firstly" });
    }

    if (
      !cleanName ||
      !cleanEmail ||
      !cleanPhone ||
      Age === undefined ||
      Age === null ||
      String(Age).trim() === ""
    ) {
      return res.status(400).json({ message: "All member fields are required" });
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      return res.status(400).json({ message: "Enter a valid email address" });
    }

    if (!/^[6-9][0-9]{9}$/.test(cleanPhone)) {
      return res.status(400).json({
        message: "Phone number must be 10 digits and start with 6, 7, 8, or 9",
      });
    }

    if (!Number.isInteger(age) || age < 0 || age > 120) {
      return res.status(400).json({
        message: "Age must be a whole number between 0 and 120",
      });
    }

    const rule = IDENTITY_RULES[identity];
    if (!rule) {
      return res.status(400).json({
        message: "Select a valid identity proof",
      });
    }

    const cleanedIdNumber = String(identityNumber || "")
      .replace(/[\s-]+/g, "")
      .toUpperCase();

    if (!cleanedIdNumber || !rule.regex.test(cleanedIdNumber)) {
      return res.status(400).json({ message: rule.error });
    }

    const newMember = await allmem.create({
      name: cleanName,
      email: cleanEmail,
      phonenumber: cleanPhone,
      identity,
      identityNumber: cleanedIdNumber,
      Age: age,
      userid,
      tripid,
    });

    return res.status(201).json({
      message: "Member added successfully",
      addmembers: newMember,
    });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

exports.getallmember = async (req, res) => {
  try {
    if (!req.user?.id) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    const userid = req.user.id;
    const { tripid } = req.query;

    const filter = { userid };
    if (tripid) filter.tripid = tripid;

    const getmember = await allmem.find(filter);

    return res.status(200).json({
      message: "All Members fetched successfully",
      getmember,
    });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

exports.deletemember = async (req, res) => {
  try {
    if (!req.user?.id) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    const userid = req.user.id;
    const { id } = req.params;

    if (!id) {
      return res.status(400).json({ message: "Member id is required" });
    }

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: "Invalid member id" });
    }

    const removemember = await allmem.findOneAndDelete({
      _id: id,
      userid,
    });

    if (!removemember) {
      return res.status(404).json({ message: "Member not found" });
    }

    return res.status(200).json({
      message: "Member removed successfully",
      removemember,
    });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};