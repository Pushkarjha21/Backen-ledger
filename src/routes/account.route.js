const express = require("express");
const authMiddleware = require("../middleware/auth.middleware");
const accountController = require("../controllers/account.controller");

const router = express.Router();

router.post(
  "/",
  authMiddleware.authMiddleware,
  accountController.accountController,
);

router.get(
  "/",
  authMiddleware.authMiddleware,
  accountController.getAccountContoller,
);

router.get(
  "/balance/:accountId",
  authMiddleware.authMiddleware,
  accountController.getBalance,
);
module.exports = router;
