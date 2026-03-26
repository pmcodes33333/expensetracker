import mongoose from "mongoose";

export const connectDB = async () => {
    await mongoose.connect("mongodb+srv://priyadharshinim496_db_user:HtAaADNkSkvTSx1L@cluster0.y5djv6q.mongodb.net/Expense")
.then(() => console.log("DB CONNNECTED"));
}