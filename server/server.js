const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const path = require("path");

const connectDB = require("./config/db");

dotenv.config({ path: path.resolve(__dirname, "../.env") });

connectDB();

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/test", require("./routes/testRoutes"));

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on ${PORT}`);
});