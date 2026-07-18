const express = require("express");

const router = express.Router();

const { createUser, getUsers, getWalletBalance } = require("../controllers/userController");

router.post("/", createUser);
router.get("/",getUsers);
router.get("/:userId/balance", getWalletBalance);

module.exports = router;