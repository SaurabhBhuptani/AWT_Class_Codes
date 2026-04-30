const transporter = require("../config/transporter");

const sendEmail = async (req, res) => {
    try {
        const { to, subject, text, html } = req.body;

        if (!to || !subject || (!text && !html)) {
            return res.status(400).json({
                success: false,
                message: "Please provide to, subject, and text or html.",
            });
        }

        const mailOptions = {
            from: process.env.EMAIL_FROM,
            to,
            subject,
            text: text || "",
            html: html || "",
        };

        const info = await transporter.sendMail(mailOptions);

        return res.status(200).json({
            success: true,
            message: "Email sent successfully",
            messageId: info.messageId,
            accepted: info.accepted,
            rejected: info.rejected,
        });
    } catch (error) {
        console.error("Email send error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to send email",
            error: error.message,
        });
    }
};

module.exports = {
    sendEmail,
};