const Sale = require("../models/sale");
const User = require("../models/user");
const Payout = require("../models/payout");

const createSale = async (req, res) => {
    try {

        const { userId, brand, earning } = req.body;

        const sale = await Sale.create({
            userId,
            brand,
            earning
        });

        // Check User
        const user = await User.findById(userId);

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }


        // Calculate 10% Advance Payout
        const advancePayout = earning * 0.10;

        // Save Payout
        await Payout.create({
            userId,
            saleId: sale._id,
            earing: advancePayout,
            type: "advance_payout",
            status: "success"
        });

        // Update Wallet
        user.walletBalance += advancePayout;
        await user.save();

        res.status(201).json({
            success: true,
            message: "Sale Created Successfully",
            sale,
            advancePayout,
            walletBalance: user.walletBalance
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }
};

const getAllSales = async (req, res) => {
  try {
    const sales = await Sale.find().populate("userId", "name email");

    res.status(200).json({
      success: true,
      count: sales.length,
      data: sales,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
    createSale,
    getAllSales
};