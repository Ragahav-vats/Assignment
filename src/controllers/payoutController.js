const Payout = require("../models/payout");
const Sale = require("../models/sale");
const User = require("../models/user");
const { reconcileSale } = require("../services/reconciliationService");

const createAdvancePayout = async (req, res) => {
    try {

        const { saleId } = req.body;

        const sale = await Sale.findById(saleId);

        if (!sale) {
            return res.status(404).json({
                success: false,
                message: "Sale not found"
            });
        }

        const user = await User.findById(sale.userId);

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        const advanceAmount = sale.earning * 0.10;

        const payout = await Payout.create({
            userId: sale.userId,
            saleId: sale._id,
            amount: advanceAmount,
            type: "advance_payout",
            status: "success"
        });

        user.walletBalance += advanceAmount;
        await user.save();

        res.status(201).json({
            success: true,
            message: "Advance payout created successfully",
            payout,
            walletBalance: user.walletBalance
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }
};

const reconcile = async (req, res) => {

    try {

        const { saleId, status } = req.body;

        const sale = await reconcileSale(saleId, status);

        res.status(200).json({
            success: true,
            message: "Sale reconciled successfully",
            data: sale
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};

module.exports = {
    createAdvancePayout,
    reconcile
};