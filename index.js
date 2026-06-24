const express = require("express");
require("dotenv").config();
const connectMongoDB = require("./connect");
const path = require("path");
const cookieParser = require("cookie-parser");

const { checkForAuthentication, restrictTo } = require("./middlewares/auth");

const urlRoute = require("./routes/url");
const staticRoute = require("./routes/staticRouter");
const userRoute = require("./routes/user");

const app = express();
const PORT = process.env.PORT || 8001;

// DB CONNECTION
connectMongoDB(process.env.MONGO_URL)
  .then(() => console.log("Connected to MongoDB"))
  .catch((err) => {
    console.error("Failed to connect to MongoDB", err);
    process.exit(1);
  });

// VIEW ENGINE
app.set("view engine", "ejs");
app.set("views", path.resolve("./views"));

// MIDDLEWARES
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());

// AUTH MIDDLEWARE
app.use(checkForAuthentication);

// ROUTES
app.use("/url", restrictTo(["USER", "ADMIN"]), urlRoute);
app.use("/", staticRoute);
app.use("/user", userRoute);

// START SERVER
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});