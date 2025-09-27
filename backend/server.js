import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { UserModel } from "./models/userSchema.js";
import { PdfModel } from "./models/pdfmodel.js";
import multer from "multer";
import dotenv from "dotenv";

dotenv.config();
const app = express();
const PORT = process.env.PORT || 5000;
const JWT_SECRET = process.env.JWT_SECRET;

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB connection
mongoose
  .connect(process.env.MONGO_URI, { dbName: "pdf_saver" })
  .then(() => console.log("✅ MongoDB connected"))
  .catch((err) => console.error("MongoDB connection error:", err));

// Multer config
const storage = multer.memoryStorage();
const upload = multer({ storage });

// ------------------------
// JWT Middleware
// ------------------------
const authMiddleware = (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader) return res.status(401).json({ message: "No token provided" });

  const token = authHeader.split(" ")[1];
  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded;
    next();
  } catch {
    return res.status(401).json({ message: "Invalid token" });
  }
};

// ------------------------
// Signup
// ------------------------
app.post("/signup", async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const existingUser = await UserModel.findOne({ email });
    if (existingUser) return res.status(400).json({ message: "Email already exists" });

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = new UserModel({ name, email, password: hashedPassword });
    await newUser.save();

    res.status(201).json({ message: "User registered successfully" });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
});

// ------------------------
// Login
// ------------------------
app.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await UserModel.findOne({ email });
    if (!user) return res.status(400).json({ message: "User not found" });

    const isValid = await bcrypt.compare(password, user.password);
    if (!isValid) return res.status(401).json({ message: "Invalid credentials" });

    const token = jwt.sign({ id: user._id, name: user.name, email: user.email }, JWT_SECRET, { expiresIn: "1h" });

    res.status(200).json({
      message: "Login successful",
      token,
      user: { id: user._id, name: user.name, email: user.email },
    });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
});

// ------------------------
// Upload PDF (Protected)
// ------------------------
app.post("/upload", authMiddleware, upload.array("files", 10), async (req, res) => {
  try {
    const files = req.files;
    if (!files || files.length === 0) return res.status(400).json({ message: "No files uploaded" });

    const uploaded = [];

    for (const file of files) {
      const existingFile = await PdfModel.findOne({ filename: file.originalname });
      if (existingFile) {
        existingFile.data = file.buffer;
        existingFile.contentType = file.mimetype;
        await existingFile.save();
        uploaded.push({ filename: file.originalname, status: "replaced" });
      } else {
        const newFile = new PdfModel({ filename: file.originalname, data: file.buffer, contentType: file.mimetype });
        await newFile.save();
        uploaded.push({ filename: file.originalname, status: "new" });
      }
    }

    res.json({ message: "Files uploaded successfully", uploaded });
  } catch (err) {
    res.status(500).json({ message: "Upload failed", error: err.message });
  }
});

// ------------------------
// Get all files
// ------------------------
app.get("/files", authMiddleware, async (req, res) => {
  try {
    const files = await PdfModel.find({}, { filename: 1 });
    res.json(files);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch files", error: err.message });
  }
});

// ------------------------
// Download file by ID
// ------------------------
app.get("/files/:id", authMiddleware, async (req, res) => {
  try {
    const file = await PdfModel.findById(req.params.id);
    if (!file) return res.status(404).json({ message: "File not found" });

    res.set({
      "Content-Type": file.contentType,
      "Content-Disposition": `attachment; filename="${file.filename}"`,
    });
    res.send(file.data);
  } catch (err) {
    res.status(500).json({ message: "Download failed", error: err.message });
  }
});

// ------------------------
// Delete file by ID
// ------------------------
app.delete("/files/:id", authMiddleware, async (req, res) => {
  try {
    const deleted = await PdfModel.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: "File not found" });
    res.json({ message: "File deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: "Delete failed", error: err.message });
  }
});

// ------------------------
// Start server
// ------------------------
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
