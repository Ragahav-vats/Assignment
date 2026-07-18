const { createWithdrawal } = require("../services/withdrawlService");

const withdraw = async (req, res) => {

    try {

        const { userId, amount } = req.body;

        const result = await createWithdrawal(userId, amount);

        res.status(201).json({
            success: true,
            message: "Withdrawal request created successfully",
            data: result
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};

module.exports = {
    withdraw
};