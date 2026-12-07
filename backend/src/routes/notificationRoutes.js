const router = require("express").Router();
const protect = require("../middleware/auth");
const controller = require("../controllers/notificationController");

router.get("/", protect, controller.list);
router.post("/read-all", protect, controller.readAll);

module.exports = router;
