const userModel = require("../models/user.model");
const jwt = require("jsonwebtoken");
const emailService = require("../services/email.service");
const tokenBlackListModel = require("../models/blackList.model");
const tokenBlacklistModel = require("../models/blackList.model");
async function userRegisterController(req, res) {
  const { email, username, password } = req.body;

  const isuserExists = await userModel.findOne({ email: email });
  if (isuserExists) {
    return res.status(401).json({
      message: "user already exist",
      status: "Fails",
    });
  }

  const user = await userModel.create({
    email,
    password,
    username,
  });

  const token = jwt.sign({ userID: user._id }, process.env.JWT_SECRET, {
    expiresIn: "3d",
  });

  res.cookie("token", token);

  res.status(201).json({
    message: "user created succesfully",
    user,
  });

  await emailService.sendRegistrationEmail(user.email, user.username);
}

async function userLoginController(req, res) {
  const { email, password } = req.body;
  const user = await userModel.findOne({ email }).select("+password");
  if (!user) {
    return res.status(401).json({
      message: "invalid e-mail and password",
    });
  }

  const isValidPassword = await user.comparePassword(password);
  if (!isValidPassword) {
    return res.status(403).json({
      message: "Incorrect Password",
    });
  }

  const token = jwt.sign({ userID: user._id }, process.env.JWT_SECRET, {
    expiresIn: "3d",
  });

  res.cookie("token", token);

  // await tokenBlacklistModel.findOneAndDelete({ token });

  res.status(200).json({
    message: "user login succesfully",
    user,
  });
}

async function userLogoutController(req, res) {
  const token = req.cookies.token;
  if (!token) {
    return res.status(400).json({
      message: "token missing",
    });
  }

  res.cookie("token", "");

  await tokenBlackListModel.create({
    token: token,
  });

  return res.status(400).json({
    message: "user loggedout succesfully",
  });
}

module.exports = {
  userRegisterController,
  userLoginController,
  userLogoutController,
};
