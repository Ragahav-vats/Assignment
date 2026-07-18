const User = require("../models/user");
const Transaction = require("../models/transaction");

const recoverAmount = async (userId, amount) => {

    const user = await User.findById(userId);

    if (!user) {
        throw new Error("User not found");
    }

    if (user.walletBalance < amount) {
        throw new Error("Insufficient wallet balance for recovery");
    }

    user.walletBalance -= amount;
    await user.save();

    await Transaction.create({
        userId,
        amount,
        type: "recovery",
        status: "success"
    });

    return user.walletBalance;
};

module.exports = {
    recoverAmount
};