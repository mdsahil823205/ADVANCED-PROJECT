import mongoose from "mongoose";
const otpSchema = new mongoose.Schema(
  {
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    otp: String,
    expiresAt: Date,
    isVerified: {
      type: Boolean,
      default: false,
    }
  },
  { timestamps: true },
);
otpSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });
const otpModel = mongoose.model("Otp", otpSchema);
export default otpModel;
