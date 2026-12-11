// const bcrypt = require("bcrypt");
// const User = require("../../Models/User/register");

// const createAdmin = async () => {
//   try {
//     let admin = await User.findOne({ email: "admin@gmail.com" });

//     if (!admin) {
//       const hash = await bcrypt.hash("Admin123", 10);

//       admin = await User.create({
//         name: "Admin",
//         email: "admin@gmail.com",
//         phonenumber: "9999999999",
//         gender: "male",
//         dob: "2000-01-01",
//         address: "Pune",
//         pincode: 411001,
//         password: hash,
//         role: "admin",
//       });

//       console.log("✅ Admin created");
//     } else {
//       console.log("✅ Admin already exists");
//     }

//     console.log("Admin ID:", admin._id);

//     return admin;
//   } catch (error) {
//     console.log("❌ Error creating admin:", error.message);
//   }
// };

// module.exports = createAdmin;

const bcrypt = require("bcrypt");
const User = require("../../Models/User/register");

const createAdmin = async () => {
  try {
    let admin = await User.findOne({ email: "admin@gmail.com" });

    if (!admin) {
      const hash = await bcrypt.hash("Admin123", 10);

      admin = await User.create({
        name: "Admin",
        email: "admin@gmail.com",
        phonenumber: "9999999999",
        gender: "male",
        dob: "2000-01-01",
        address: "Pune",
        pincode: 411001,
        password: hash,
        role: "admin",
      });

      console.log("✅ Admin created");
    } else {
      console.log("✅ Admin already exists");
    }

    console.log("Admin ID:", admin._id);
    return admin;
  } catch (error) {
    console.log(error.message);
  }
};

module.exports = createAdmin;
