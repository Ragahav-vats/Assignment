const { recoverAmount } = require("../services/recoveryService");

const recovery = async (req, res) => {

    try {

        const { userId, amount } = req.body;

        const walletBalance = await recoverAmount(userId, amount);

        res.status(200).json({
            success: true,
            message: "Recovery completed successfully",
            walletBalance
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};

module.exports = {
    recovery
};