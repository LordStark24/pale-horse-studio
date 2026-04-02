const path = require("path");
const fs = require("fs");

/******* File Download */
const downloadCertificate = async (req, res, next) => {
  const assessmentId = req.params.assessmentId;
  const filePath = path.join(
    __dirname,
    "../certPackages",
    `${assessmentId}.zip`
  ); // Adjust the path and file extension as needed

  // Check if the file exists
  fs.access(filePath, fs.constants.F_OK, (err) => {
    if (err) {
      return res.status(404).send("File not found");
    }

    // Set appropriate headers and send the file
    res.download(filePath, (err) => {
      if (err) {
        console.error(err);
        res.status(500).send("Error downloading the file");
      }
    });
  });
};

exports.downloadCertificate = downloadCertificate;
