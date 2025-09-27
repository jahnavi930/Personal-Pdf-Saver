import mongoose from "mongoose";

const pdfSchema = new mongoose.Schema({
  filename: { type: String, required: true, unique: true },
  data: Buffer,
  contentType: String,
});

export const PdfModel = mongoose.model("pdfs", pdfSchema);
