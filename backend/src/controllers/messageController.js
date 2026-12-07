const Message = require("../models/Message");

const keyFor = (a, b) => [a.toString(), b.toString()].sort().join("_");

exports.send = async (req, res) => {
  const receiver = req.params.userId;
  const text = String(req.body.text || "").trim();
  if (!text) return res.status(400).json({ message: "Message is required" });

  const message = await Message.create({
    conversationKey: keyFor(req.user._id, receiver),
    sender: req.user._id,
    receiver,
    text
  });

  await message.populate("sender receiver", "name username avatar");
  res.status(201).json(message);
};

exports.history = async (req, res) => {
  const key = keyFor(req.user._id, req.params.userId);
  const messages = await Message.find({ conversationKey: key })
    .sort({ createdAt: 1 })
    .limit(200)
    .populate("sender receiver", "name username avatar");
  res.json(messages);
};
