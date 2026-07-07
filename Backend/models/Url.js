import mongoose from "mongoose";

const urlSchema = mongoose.Schema({
    originalURL: { type: String, required: true },
    shortCode: { type: String, required: true, unique: true }
}, {
    timestamps: true
});

const Url = mongoose.model("Url",urlSchema);
export default Url;