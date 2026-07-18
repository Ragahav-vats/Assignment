const User = require("../models/user");
const Transaction = require("../models/transaction");

const createTransaction = async (req, res) => {
      try {
        const { userId, type, amount } = req.body;

        const user = await User.findById(userId);

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        if (type === "deposit") {
            user.walletBalance += amount;
        } 
        else if (type === "withdraw") {

            if (user.walletBalance < amount) {
                return res.status(400).json({
                    success: false,
                    message: "Insufficient Balance"
                });
            }

            user.walletBalance -= amount;
        } 
        else {
            return res.status(400).json({
                success: false,
                message: "Invalid Transaction Type"
            });
        }

        await user.save();

        const transaction = await Transaction.create({
            userId,
            type,
            amount
        });

        res.status(201).json({
            success: true,
            message: "Transaction Successful",
            walletBalance: user.walletBalance,
            data: transaction
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

const getTransactionHistory = async (req, res) => {
    try {

        const { userId } = req.params;

        const transactions = await Transaction.find({ userId })
            .sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            data: transactions
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }
};

module.exports = {
    createTransaction,
    getTransactionHistory
};