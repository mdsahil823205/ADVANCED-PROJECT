import nodemailer from "nodemailer";
import dotenv from "dotenv";
console.log("Script start ho gayi!");
dotenv.config();
export const sendEmail = async ({ email, otp, type }) => {
    console.log(email, otp)
    let subject, html;
    if (type === "forget-password") {
        subject = "forget password";
        html = `
        <h1>forget password</h1>
        <p>your otp is <b>${otp}</b></p>
        <p>this otp is valid for 5 minutes</p>
        <p>if you have not created an account with this email, please ignore this email</p>
        <p>thank you for using universal video downloader</p>
        `
    }
    else if (type === "register") {
        subject = "welcome to universal video downloader";
        html = `
        <h1>welcome to universal video downloader</h1>
        <p>your otp is <b>${otp}</b></p>
        <p>this otp is valid for 5 minutes</p>
        <p>if you have not created an account with this email, please ignore this email</p>
        <p>thank you for using universal video downloader</p>
        `
    }
    const transporter = nodemailer.createTransport({
        service: "gmail",
        auth: {
            type: "OAuth2",
            user: process.env.EMAIL_USER,
            clientId: process.env.CLIENT_ID,
            clientSecret: process.env.CLIENT_SECRET,
            refreshToken: process.env.REFRESH_TOKEN,
        },
    });
    const mailOptions = {
        from: process.env.EMAIL_USER,
        to: email,
        subject: subject,
        html: html,
    };
    console.log(process.env.EMAIL_USER)
    try {
        await transporter.sendMail(mailOptions);
        console.log("Email sent successfully");
    } catch (err) {
        console.error("Error sending email:", err);
    }
};


