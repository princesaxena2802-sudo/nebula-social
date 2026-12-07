const router = require("express").Router();
const multer = require("multer");
const path = require("path");
const protect = require("../middleware/auth");
const controller = require("../controllers/postController");

const storage = multer.diskStorage({
  destination: "uploads/",
  filename: (_, file, cb) => {
    const ext = path.extname(file.originalname);
    cb(null, `${Date.now()}-${Math.round(Math.random() * 1e9)}${ext}`);
  }
});
const upload = multer({
  storage,
  limits: { fileSize: 20 * 1024 * 1024 },
  fileFilter: (_, file, cb) => {
    const ok = /image|video/.test(file.mimetype);
    cb(ok ? null : new Error("Only image/video files are allowed"), ok);
  }
});

router.get("/feed", protect, controller.getFeed);
router.post("/", protect, upload.single("media"), controller.createPost);
router.post("/:id/like", protect, controller.toggleLike);
router.post("/:id/comments", protect, controller.addComment);

module.exports = router;
