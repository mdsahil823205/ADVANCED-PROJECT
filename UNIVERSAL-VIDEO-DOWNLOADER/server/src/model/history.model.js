import mongoose from "mongoose";

const historySchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  videoUrl: {
    type: String,
    required: true,
    trim: true,
  },
  title: {
    type: String,
    required: true,
    trim: true,
  },
  thumbnail: String,
  platform: String,
  
  // --- New Fields to Add ---
  duration: String,      // Video kitni lambi thi (e.g. 05:30)
  quality: String,       // User ne kaunsi quality dekhi/download ki (e.g. 1080p)
  fileSize: String,      // Video ka size kya tha (e.g. 15.5 MB)
  downloadUrl: String,
  status: {              // Kabhi kaam aayega agar download fail ho jaye
    type: String,
    enum: ["completed", "failed", "pending"],
    default: "completed"
  }
}, { timestamps: true });

// Performance ke liye index (ye sahi hai)
historySchema.index({ userId: 1, createdAt: -1 });

const historyModel = mongoose.model("History", historySchema);
export default historyModel;
