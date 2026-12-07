const router = require("express").Router();
const multer = require("multer");
const path = require("path");
const protect = require("../middleware/auth");
const controller = require("../controllers/storyController");

const storage = multer.diskStorage({
  destination: "uploads/",
  filename: (_, file, cb) => cb(null, `${Date.now()}-${Math.round(Math.random() * 1e9)}${path.extname(file.originalname)}`)
});
const upload = multer({ storage, limits: { fileSize: 30 * 1024 * 1024 } });

router.get("/", protect, controller.getStories);
router.post("/", protect, upload.single("media"), controller.createStory);

module.exports = router;
