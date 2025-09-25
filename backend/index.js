// Dependencies
const express = require("express");
const cors = require("cors");
const sgMail = require("@sendgrid/mail");
const fs = require("fs");
const path = require("path");

// App setup
const app = express();
const PORT = process.env.PORT || 3000;

// Email template setup
const emailTemplate = fs.readFileSync(path.join(__dirname, 'email.html'), 'utf-8');

// Middleware
app.use(express.json());
app.use(cors());

// SendGrid API key setup
sgMail.setApiKey(process.env.SENDGRID_API_KEY);

// Helper function to format phone number
function formatPhone(phone) {
    // Remove all non-digits
    const cleaned = phone.replace(/\D/g, '');

    // Format as (XXX) XXX-XXXX
    if (cleaned.length === 10) {
        return `(${cleaned.slice(0, 3)}) ${cleaned.slice(3, 6)}-${cleaned.slice(6)}`;
    }

    // Return original if not 10 digits
    return phone;
}

// Routes

// POST /email
app.post("/email", async (req, res) => {
    const { candidateName, candidatePosition, candidateEmail, candidateSalary, companyName, companyAddress, companyEmail, companyPhone } = req.body;

    console.log('Received data:', { candidateName, candidateEmail, candidatePosition, candidateSalary, companyName, companyAddress, companyEmail, companyPhone });

    // Email that will be sent to candidate
    const sentEmail = emailTemplate
        .replace(/{{candidateName}}/g, candidateName)
        .replace(/{{candidatePosition}}/g, candidatePosition)
        .replace(/{{candidateSalary}}/g, candidateSalary)
        .replace(/{{companyName}}/g, companyName)
        .replace(/{{companyAddress}}/g, companyAddress)
        .replace(/{{companyPhone}}/g, formatPhone(companyPhone));

    // Create message object
    const msg = {
        to: candidateEmail,
        from: companyEmail,
        subject: `Job Offer for ${candidatePosition} at ${companyName}`,
        html: sentEmail,
        // Remove click tracking
        tracking_settings: {
            click_tracking: {
                enable: false
            }
        }
    };

    // Send email to candidate
    sgMail.send(msg)
        .then(() => {
            console.log('Email sent successfully!');
            res.status(200).json({
                success: true,
                message: 'Email sent successfully!'
            });
        })
        .catch((error) => {
            console.error('Error sending email:', error);
            if (error.response) {
                console.error(error.response.body);
            }
            res.status(500).json({
                success: false,
                message: 'Failed to send email.'
            });
        });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});