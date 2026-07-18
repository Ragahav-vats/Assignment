const express = require("express");

const router = express.Router();

const { createTransaction, getTransactionHistory } = require("../controllers/transactionController");

router.post("/", createTransaction);
router.get("/:userId",getTransactionHistory);

module.exports = router;