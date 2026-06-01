const express = require("express");
const admin = require("../middleware/adminMiddleware");

const {
  registerUser,
  loginUser,
} = require("../controllers/authController");

const protect = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/register", registerUser);

router.post("/login", loginUser);

router.get("/profile", protect, (req, res) => {
  res.json({
    message: "Protected profile route",
    user: req.user,
  });
});

router.get(
  "/admin",
  protect,
  admin,
  (req, res) => {
    res.json({
      message: "Welcome Admin",
    });
  }
);

module.exports = router;