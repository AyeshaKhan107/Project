import mongoose, { Schema, models } from "mongoose";

const noteSchema = new Schema(
  {
    title: { type: String, required: true },
    description: { type: String, required: true },
    isActive: { type: Boolean, default: true },
    color: { type: String, default: "#d8f3dc" },
    createdAt: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

const Note = models.Note || mongoose.model("Note", noteSchema);
export default Note;
