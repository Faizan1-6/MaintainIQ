const User = require("../models/User");
const generateToken = require("../utils/generateToken");

// Register
exports.register = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    const exists = await User.findOne({ email });

    if (exists) {
      return res.status(400).json({
        success: false,
        message: "User already exists",
      });
    }

    const user = await User.create({
      name,
      email,
      password,
      role,
    });

    res.status(201).json({
      success: true,
      token: generateToken(user._id),
      user,
    });

  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

// Login
exports.login = async (req, res) => {

  try {

    const { email, password } = req.body;

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Invalid Email",
      });
    }

    const isMatch = await user.matchPassword(password);

    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: "Invalid Password",
      });
    }

    res.json({
      success: true,
      token: generateToken(user._id),
      user,
    });

  } catch (err) {

    res.status(500).json({
      success: false,
      message: err.message,
    });

  }

};

// Profile
exports.profile = async (req, res) => {

  const user = await User.findById(req.user._id).select("-password");

  res.json({
    success: true,
    user,
  });

};

// Update Profile
exports.updateProfile = async (req, res) => {

  const user = await User.findById(req.user._id);

  if (!user) {

    return res.status(404).json({
      success: false,
      message: "User Not Found",
    });

  }

  user.name = req.body.name || user.name;
  user.phone = req.body.phone || user.phone;
  user.department = req.body.department || user.department;

  await user.save();

  res.json({
    success: true,
    user,
  });

};

// Logout
exports.logout = async (req, res) => {

  res.json({
    success: true,
    message: "Logout Successfully",
  });

};