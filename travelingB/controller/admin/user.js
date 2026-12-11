const member = require("../../Models/User/register");
const AddMembers = require("../../Models/User/addmembers");

exports.getallusers = async (req, res) => {
  try {
    const { userid } = req.query;

    console.log("userid:", userid);

    const user = await member.findById(userid);

    console.log("user:", user);
    if (userid) {
      const user = await member
        .findById(userid)
        .populate("tripid")
        .populate("members")
        .select("-password");

      return res.status(200).json({
        message: "User found",
        user,
      });
    }

    const alluserss = await member
      .find({ role: "user" })
      .populate("tripid")
      .populate("members")
      .select("-password");
    const totalUsers = await member.countDocuments({ role: "user" });

    return res.status(200).json({
      message: "All users fetched successfully",
      alluserss,
      totalUsers,
    });
  } catch (error) {
    return res.status(500).json({
      message: error.message,
    });
  }
};
