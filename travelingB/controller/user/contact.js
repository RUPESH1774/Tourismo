const contactdetails = require("../../Models/User/contac");

exports.contact = async (req, res) => {
  try {
    const { name, email, number, message } = req.body;
      console.log('all data',req.body);
    if (!name || !email || !number || !message) {
      return res.status(400).json({ message: "All fields are required" });
    }
    const contact = await contactdetails.create({
      name,
      email,
      number,
      message,
    });
    return res
      .status(200)
      .json({ message: "Contact details submitted successfully", contact });
  } catch (error) {
    return res.status(500).json({ message: "Internal server error" });
  }
};
