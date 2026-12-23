const express = require("express");
const router = express.Router();
const upload = require("../middlewares/uploadMiddleware");
const cloudinary = require("../config/cloudinary");
const {
  registerUser,
  loginUser,
  getUserProfile,
} = require("../controllers/authController");
const { protect } = require("../middlewares/authMiddleware");

// Authentication Routes
router.post("/register", registerUser);
router.post("/login", loginUser);
router.get("/profile", protect, getUserProfile);

// Image Upload Route with Error Handling
router.post("/upload-image", (req, res) => {
  upload.single("image")(req, res, (err) => {
    if (err) {
      return res.status(400).json({ message: err.message });
    }

    if (!req.file) {
      return res.status(400).json({ message: "No file uploaded" });
    }

    const uploadStream = cloudinary.uploader.upload_stream(
      { folder: "interview-prep", resource_type: "image" },
      (error, result) => {
        if (error) {
          console.error("Cloudinary upload error:", error);
          return res.status(500).json({ message: "Image upload failed", error: error.message });
        }
        return res.status(200).json({ imageUrl: result.secure_url });
      }
    );

    uploadStream.end(req.file.buffer);
  });
});

module.exports = router;