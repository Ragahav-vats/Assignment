const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const mongoose = require('mongoose');
const env = require('dotenv').config();
const router = express.Router();
const userRoutes = require("./src/routes/userRoute");
const transactionRoutes = require("./src/routes/transactionRoute");
const saleRoutes = require("./src/routes/saleRoute");
const payoutRoutes = require("./src/routes/payoutRoute");
const recoveryRoutes = require("./src/routes/recoveryRoutes");
const withdrawalRoutes = require("./src/routes/withdrawlRoutes");

const server = express();

server.use(express.json());

server.use(express.urlencoded({ extended: true} ));

server.use(bodyParser.json());

server.use(cors());

server.use("/api/users", userRoutes);
server.use("/api/transactions", transactionRoutes);
server.use("/api/sales", saleRoutes);
server.use("/api/payouts", payoutRoutes);
server.use("/api/recovery", recoveryRoutes);
server.use("/api/withdrawals", withdrawalRoutes);

server.get('/',(request,response) => {
    response.send('<h1>Server is working fine</h1>');
})


server.listen(process.env.PORT, () => {
    mongoose.connect(`${process.env.MONGODB_URL}`)
    .then(() => console.log('Connected!'))
    .catch((error) => {
        console.log(error)
    });
    console.log('Server is working fine.')
})