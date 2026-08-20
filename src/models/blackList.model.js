const mongoose = require("mongoose");

const tokenBlackList = new mongoose.Schema(
  {
    token: {
      type: String,
      required: [true, "Token is required to blacklist"],
      unique: [true, "Token need to unique"],
    },
    blacklistedAt: {
      type: Date,
      default: Date.now(),
      immutable: true,
    },
  },
  {
    timestamps: true,
  },
);

tokenBlackList.index(
  { createdAt: 1 },
  {
    expireAfterSeconds: 60 * 60 * 24 * 3, //3days
  },
);

const tokenBlacklistModel = mongoose.model("TokenBlackList", tokenBlackList);

module.exports = tokenBlacklistModel;
