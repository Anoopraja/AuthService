import mongoose from "mongoose";

const roleSchema = new mongoose.Schema({

},{timestamps: true})

export default mongoose.model("Role", roleSchema);