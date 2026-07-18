const User = require("../models/user");
const Withdrawal = require("../models/withdrwal");
const Transaction = require("../models/transaction");

const createWithdrawal = async (userId, amount) => {

    const user = await User.findById(userId);

    if (!user) {
        throw new Error("User not found");
    }

    if (user.walletBalance < amount) {
        throw new Error("Insufficient wallet balance");
    }

    user.walletBalance -= amount;
    await user.save();

    const withdrawal = await Withdrawal.create({
        userId,
        amount,
        status: "pending"
    });

    await Transaction.create({
        userId,
        amount,
        type: "withdrawal",
        status: "success"
    });

    return {
        withdrawal,
        walletBalance: user.walletBalance
    };
};

module.exports = {
    createWithdrawal
};