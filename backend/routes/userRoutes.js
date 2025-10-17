const express = require("express");
const router = express.Router();
const { registerUser  } = require("../controllers/userController");
const multer = require("multer");

// Multer config for profile picture upload
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads/"),
  filename: (req, file, cb) => cb(null, Date.now() + "-" + file.originalname)
});
const upload = multer({ storage });

router.post("/register", upload.single("profilePic"), registerUser);


const { loginUser } = require("../controllers/userController");

router.post("/login", loginUser);


module.exports = router;
