const express = require("express");

const router = express.Router();

const { withdraw } = require("../controllers/withdrawlController");

router.post("/", withdraw);

module.exports = router;