const express = require("express");

const router = express.Router();

const {
  register,
  login,
  profile,
  updateProfile,
  logout,
} = require("../controllers/auth.controller");

const auth = require("../middleware/auth");

router.post("/register", register);

router.post("/login", login);

router.get("/profile", auth, profile);

router.put("/profile", auth, updateProfile);

router.post("/logout", auth, logout);

module.exports = router;