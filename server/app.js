const express = require("express");
const dotenv = require("dotenv").config();
const cookieParser = require("cookie-parser");
const path = require("path");
const db = require("./models");
const fs = require("fs");
const userRoutes = require("./routes/customerRoutes");
const cartRoutes = require("./routes/cartRouts");
const formRoutes = require("./routes/formRoutes");
const paypalRoutes = require("./routes/paypalRoutes");
const adminRoutes = require("./routes/adminRoutes");
const viewFolder = __dirname;
const cors = require("cors");
const morgan = require("morgan");
const customLogger = require("./utils/logger");

// Create a write stream (in append mode)
var accessLogStream = fs.createWriteStream(path.join(__dirname, "access.log"), {
  flags: "a",
});

const PORT = process.env.PORT;

//assigning the variable app to express
const app = express();

// Setup the logger
app.use(morgan("combined", { stream: accessLogStream }));

// For serving uploaded images with the /server prefix in production:
app.use(
  "/server/productImages",
  express.static(path.join(__dirname, "uploads"))
);

//middleware
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(cors());

//synchronizing the database and forcing it to false so we don't lose data
(async () => {
  try {
    await db.sequelize
      .authenticate()
      .then(() => {
        customLogger("DB Authenticated.");
      })
      .catch((err) => {
        customLogger(
          `"Failed to authenticate to database:": ${
            err || "An unknown error has occurred"
          }`
        );
        console.error("Failed to sync database:", err);
      });

    await db.sequelize
      .sync({ force: false })
      .then(() => {
        customLogger(
          "DB Synced: Tables have been created without dropping existing ones."
        );
      })
      .catch((err) => {
        customLogger(
          `"Failed to sync database:": ${
            err || "An unknown error has occurred"
          }`
        );
        console.error("Failed to sync database:", err);
      });
    db.sequelize.sync({ alter: true });
    console.log("All models synchronized successfully.");
  } catch (error) {
    console.error("Error connecting to the database:", error);
  }
})();

// db.sequelize
//   .sync({ force: false })
//   .then(() => {
//     customLogger(
//       "DB Synced: Tables have been created without dropping existing ones."
//     );
//   })
//   .catch((err) => {
//     customLogger(
//       `"Failed to sync database:": ${err || "An unknown error has occurred"}`
//     );
//     console.error("Failed to sync database:", err);
//   });

//routes for the user API
app.use("/server/admin", adminRoutes);
app.use("/server/customer", userRoutes);
app.use("/server/cart", cartRoutes);
app.use("/server/forms", formRoutes);
app.use("/server/api/paypal", paypalRoutes);
app.use("/server/images", express.static("images"));

// Serve static files from the root directory
app.use(express.static(path.join(__dirname, viewFolder))); // Serving from the root directory

// Define a catch-all route to serve the React app
app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "../index.html")); // Serving index.html from the root directory
});

app.use((req, res, next) => {
  const error = new HttpError("could not find this route", 404);
  throw error;
});

app.use((error, req, res, next) => {
  if (res.headerSent) {
    return next(error);
  }
  customLogger(
    `Express Error: ${error.message || "An unknown error has occurred"}`
  );
  res.status(error.code || 500);
  res.json({ message: error.message || "An unknown error has occurred" });
});

//listening to server connection
app.listen(PORT, () => customLogger(`Server is connected on ${PORT}`));
