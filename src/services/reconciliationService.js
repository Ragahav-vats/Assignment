const Sale = require("../models/sale");
const User = require("../models/user");
const Payout = require("../models/payout");
const Transaction = require("../models/transaction");

const reconcileSale = async (saleId, status) => {

    const sale = await Sale.findById(saleId);

    if (!sale) {
        throw new Error("Sale not found");
    }

    const user = await User.findById(sale.userId);

    if (!user) {
        throw new Error("User not found");
    }

    if (status === "approved") {

        const finalAmount = sale.earning * 0.90;

        await Payout.create({
            userId: sale.userId,
            saleId: sale._id,
            amount: finalAmount,
            type: "final",
            status: "success"
        });

        user.walletBalance += finalAmount;
        await user.save();

    } else if (status === "rejected") {

        const recoveryAmount = sale.earning * 0.10;

        user.walletBalance -= recoveryAmount;
        await user.save();

        await Transaction.create({
            userId: sale.userId,
            amount: recoveryAmount,
            type: "recovery",
            status: "success"
        });
    }

    sale.status = status;
    await sale.save();

    return sale;
};

module.exports = {
    reconcileSale
};