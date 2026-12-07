const Story = require("../models/Story");

exports.createStory = async (req, res) => {
  if (!req.file) return res.status(400).json({ message: "Story media is required" });
  const mediaType = req.file.mimetype.startsWith("video/") ? "video" : "image";
  const story = await Story.create({
    author: req.user._id,
    mediaUrl: `/uploads/${req.file.filename}`,
    mediaType,
    caption: req.body.caption || ""
  });
  await story.populate("author", "name username avatar");
  res.status(201).json(story);
};

exports.getStories = async (req, res) => {
  const stories = await Story.find({ expiresAt: { $gt: new Date() } })
    .sort({ createdAt: -1 })
    .populate("author", "name username avatar");
  res.json(stories);
};
