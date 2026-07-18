const express = require("express");

const router = express.Router();

const { createAdvancePayout } = require("../controllers/payoutController");
const {
    advancePayout,
    reconcile
} = require("../controllers/payoutController");

router.post("/advance", createAdvancePayout);
router.post("/reconcile", reconcile);

module.exports = router;