const Notification = require("../models/Notification");

exports.list = async (req, res) => {
  const data = await Notification.find({ recipient: req.user._id })
    .sort({ createdAt: -1 })
    .limit(50)
    .populate("sender", "name username avatar");
  res.json(data);
};

exports.readAll = async (req, res) => {
  await Notification.updateMany({ recipient: req.user._id, read: false }, { $set: { read: true } });
  res.json({ message: "Notifications marked as read" });
};
