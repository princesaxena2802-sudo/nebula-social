const router = require("express").Router();
const protect = require("../middleware/auth");
const controller = require("../controllers/userController");

router.get("/search", protect, controller.search);
router.get("/profile/:username", protect, controller.profile);
router.patch("/me", protect, controller.updateProfile);
router.post("/:id/friend-request", protect, controller.sendFriendRequest);
router.post("/friend-request/respond", protect, controller.respondFriendRequest);

module.exports = router;
