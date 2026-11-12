import otpModel from "../model/otpSchema.js";
import userModel from "../model/user.model.js";
import { sendEmail } from "../services/sendEmail.js";
// @desc forget password controller
// @route POST /api/auth/forget-password
// @access Private
export const forgetPasswordController = async (req, res) => {
    try {
        const { email } = req.body;
        if (!email) {
            return res.status(400).json({
                success: false,
                message: "Email is required",
            });
        }
        const user = await userModel.findOne({ email });
        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found",
            });
        }
        const otp = Math.floor(100000 + Math.random() * 900000).toString();
        await otpModel.deleteMany({ email });
        await otpModel.create({
            email,
            otp,
            expiresAt: new Date(Date.now() + 5 * 60 * 1000),
        });
        await sendEmail({ email, otp, type: "forget-password" });

        return res.status(200).json({
            success: true,
            message: `Otp sent successfully to your Email: ${email}`,
        });
    } catch (error) {
        console.log(error);
        return res.status(500).json({
            success: false,
            message: "Internal server error",
        });
    }
}


// @desc verify otp controller
// @route POST /api/auth/verify-otp
// @access Private
export const verifyOtpController = async (req, res) => {
    try {
        const { email, otp } = req.body;
        // check email and otp are required
        if (!email || !otp) {
            return res.status(400).json({
                success: false,
                message: "Email and otp are required",
            });
        }
        // find otp record
        const otpRecord = await otpModel.findOne({ email });
        // check otp is exist or not
        if (!otpRecord) {
            return res.status(404).json({
                success: false,
                message: "Otp not found",
            });
        }
        // check otp is correct or not
        if (otpRecord.otp !== otp) {
            return res.status(400).json({
                success: false,
                message: "Invalid Otp",
            });
        }
        // check otp is expire or not
        if (otpRecord.expiresAt < Date.now()) {
            return res.status(400).json({
                success: false,
                message: "Otp expired",
            });
        }
        // update otp status
        otpRecord.isVerified = true;
        // remove otp
        otpRecord.otp = null;
        // save otp
        await otpRecord.save();
        // return response
        return res.status(200).json({
            success: true,
            message: "Otp verified successfully",
        });
    } catch (error) {
        console.log(error);
        return res.status(500).json({
            success: false,
            message: "Internal server error",
        });
    }
}

// @desc reset password controller
// @route POST /api/auth/reset-password
// @access Private
export const resetPasswordController = async (req, res) => {
    try {
        const { email, newPassword } = req.body;
        if (!email || !newPassword) {
            return res.status(400).json({
                success: false,
                message: "Email and password are required",
            });
        }
        // check otp is exist or not
        const otpRecord = await otpModel.findOne({ email });
        if (!otpRecord || !otpRecord.isVerified) {
            return res.status(400).json({
                success: false,
                message: "Otp not verified",
            });
        }
        // check otp is expire or not
        if (otpRecord.expiresAt < Date.now()) {
            return res.status(400).json({
                success: false,
                message: "Otp expired",
            });
        }
        // check user is exist or not
        const user = await userModel.findOne({ email });
        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found",
            });
        }
        // update password
        user.password = newPassword;
        await user.save();

        // cleanup OTP
        await otpModel.deleteOne({ email });

        return res.status(200).json({
            success: true,
            message: "Password reset successfully",
        });
    } catch (error) {
        console.log(error);
        return res.status(500).json({
            success: false,
            message: "Internal server error",
        });
    }
}


