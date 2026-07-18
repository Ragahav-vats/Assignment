const express = require("express");

const router = express.Router();

const { recovery } = require("../controllers/recoveryController");

router.post("/", recovery);

module.exports = router;