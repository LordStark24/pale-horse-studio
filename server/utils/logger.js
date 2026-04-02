const fs = require("fs");
const path = require("path");

function customLogger(message) {
  const timestamp = new Date().toISOString();
  const logMessage = `${timestamp} - ${message}\n`;
  fs.appendFile(
    path.join(__dirname, "..", "logs", "application.log"),
    logMessage,
    (err) => {
      if (err) {
        console.error("Logging to file failed", err);
      }
    }
  );
}

module.exports = customLogger;
