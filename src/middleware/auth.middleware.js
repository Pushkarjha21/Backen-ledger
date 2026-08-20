const userModel = require("../models/user.model");
const jwt = require("jsonwebtoken");
const blacklistModel = require("../models/blackList.model");
async function authMiddleware(req, res, next) {
  const token = req.cookies.token || req.headers.authorization?.split("")[1];

  if (!token) {
    return res.status(401).json({
      message: "unable to find token",
    });
  }
  const isBlacklisted = await blacklistModel.findOne({
    token,
  });
  if (isBlacklisted) {
    return res.status(401).json({
      message: "Unauthorized Acces!,token is invalid",
    });
  }
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const user = await userModel.findById(decoded.userID);
    req.user = user;

    next();
  } catch (err) {
    console.log(err.message);
    return res.status(401).json({
      message: "unauthorized token  is invalid",
    });
  }
}

async function authInitialMiddleware(req, res, next) {
  const token = req.cookies.token || req.headers.authorization?.split("")[1];

  if (!token) {
    return res.status(401).json({
      message: "unable to find token",
    });
  }
  const isBlacklisted = await blacklistModel.findOne({
    token,
  });
  if (isBlacklisted) {
    return res.status(401).json({
      message: "Unauthorized Acces!,token is invalid",
    });
  }
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const user = await userModel.findById(decoded.userID).select("+systemUser");

    if (!user) {
      return res.status(403).json({
        message: "forbidden access, not a system user",
      });
    }

    req.user = user;

    next();
  } catch (err) {
    return res.status(401).json({
      message: "unauthorized access,token  is invalid",
    });
  }
}

module.exports = { authMiddleware, authInitialMiddleware };
