const sendEmail = require("../controllers/emailController");
const dotenv = require("dotenv").config();

const formSubmission = async (req, res) => {
  const { name, email, product, message } = req.body;

  // Construct the HTML content or plain text for the email
  const htmlContent = `
    <h3>New Message from ${name}</h3>
    <p><b>Email:</b> ${email}</p>
    <p><b>Product:</b> ${product}</p>
    <p><b>Message:</b> ${message}</p>
  `;

  // Email subject
  const subject = `New Message from ${name}`;

  try {
    // Send the email using your function
    await sendEmail(process.env.MY_MAIL, subject, htmlContent);
    res.status(200).send("Email sent");
  } catch (error) {
    console.error("Error sending email:", error);
    res.status(500).send("Error sending email");
  }
};

exports.formSubmission = formSubmission;
