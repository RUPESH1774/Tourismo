const auth = require("./middleware");

module.exports = (req, res, next) => {
  auth(req, res, () => {
    if (req.user?.role !== "admin") {
      return res.status(403).json({ message: "Admin access is required." });
    }

    next();
  });
};
