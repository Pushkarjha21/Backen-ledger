const accountModel = require("../models/account.model");

async function accountController(req, res) {
  const user = req.user;

  const account = await accountModel.create({
    user: user._id,
  });

  res.status(201).json({
    message: "account created succesfully",
    user,
  });
}

async function getAccountContoller(req, res) {
  const Accounts = await accountModel.find({ user: req.user._id });

  res.status(200).json({
    message: "Accounts fetched succesfully",
    Account: Accounts,
  });
}

async function getBalance(req, res) {
  const { accountId } = req.params;

  const account = await accountModel.findOne({
    _id: accountId,
    user: req.user._id,
  });

  if (!account) {
    return res.status(403).json({
      message: "Account not found",
    });
  }
  console.log(account);

  const balance = await account.getBalance();

  res.status(200).json({
    message: "balance fetched succesfully",
    balance,
  });
}

module.exports = { accountController, getAccountContoller, getBalance };
