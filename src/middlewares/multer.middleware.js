const os = require("os");
const path = require("path");
const multer = require("multer");

const uploadDir = os.tmpdir();

const upload = multer({
  dest: uploadDir,
  limits: { fileSize: 50 * 1024 * 1024 }, //50 mb  in size max limit
  storage: multer.diskStorage({
    destination: uploadDir,
    filename: (_req, file, cb) => {
      cb(null, file.originalname);
    },
  }),

  fileFilter: (_req, file, cb) => {
    const ext = path.extname(file.originalname);

    if (
      ext !== ".jpg" &&
      ext !== ".jpeg" &&
      ext !== ".webp" &&
      ext !== ".png" &&
      ext !== ".mp4"
    ) {
      cb(new Error(`Unsupportted file type! ${ext}`), false);
      return;
    }
    cb(null, true);
  },
});

module.exports = upload;
