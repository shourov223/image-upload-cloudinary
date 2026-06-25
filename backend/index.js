const express = require("express");
const cors = require("cors");
require("dotenv").config();
const fs = require("fs");
const app = express();
const PORT = process.env.PORT;
const cloudinary = require("./src/utils/cloudinary.js");
const upload = require("./src/utils/multer.js");

app.use(express.json());
app.use(cors());

app.get("/", (req, res) => {
  res.status(200).json({
    sussecc: true,
  });
});

app.post("/result", upload.single("image"), async (req, res) => {
  if (!req.file)
    return res.status(404).json({
      success: false,
      messgae: "no file found",
    });

  try {
    const storeFile = await cloudinary.uploader.upload(req.file.path, {
      folder: "upload",
    });

    res.status(200).json({
      message: "image upload success",
      imageULR: storeFile.secure_url,
    });

    fs.unlinkSync(req.file.path);
  } catch (error) {
    res.json({
      success: false,
      message: error.message,
    });
  }
});

app.listen(PORT, () => {
  console.log(`server is running on ${PORT}`);
});
