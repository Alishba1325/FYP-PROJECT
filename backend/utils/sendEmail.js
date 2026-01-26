// import emailjs from "emailjs-com";

// const sendEmail = (message) => {
//   return emailjs.send(
//     "YOUR_SERVICE_ID",
//     "YOUR_TEMPLATE_ID",
//     { message },
//     "YOUR_PUBLIC_KEY"
//   );
// };

// export default sendEmail;

// const nodemailer = require('nodemailer');

// const sendEmail = async (to, subject, text) => {
//     let transporter = nodemailer.createTransport({
//         service: 'gmail',
//         auth: {
//             user: 'your-email@gmail.com',
//             pass: 'your-app-password' // Google App Password use karein
//         }
//     });

//     await transporter.sendMail({ from: '"Sentinel AI" <your-email@gmail.com>', to, subject, text });
// };



const nodemailer = require("nodemailer");

const sendEmail = async (to, subject, text) => {
    try {
        const transporter = nodemailer.createTransport({
            service: "gmail",
            auth: {
                user: process.env.EMAIL_USER,
                pass: process.env.EMAIL_PASS
            }
        });

        await transporter.sendMail({
            from: `"AI Surveillance" <${process.env.EMAIL_USER}>`,
            to,
            subject,
            text
        });

        console.log("📧 Email alert sent");
    } catch (err) {
        console.error("❌ Email failed:", err.message);
    }
};

module.exports = sendEmail;


