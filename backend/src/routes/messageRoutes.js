const router = require("express").Router();
const protect = require("../middleware/auth");
const controller = require("../controllers/messageController");

router.get("/:userId", protect, controller.history);
router.post("/:userId", protect, controller.send);

module.exports = router;
