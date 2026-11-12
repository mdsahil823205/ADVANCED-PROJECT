import app from "./src/app.js";
import dotenv from "dotenv";
import connectDB from "./src/config/dbconnect.js";
// import { sendEmail } from "./src/utils/sendEmail.js";
dotenv.config();
connectDB()
app.listen(process.env.PORT || 8000, () => {
    console.log(`Server is running on port ${process.env.PORT || 8000}`);
});



