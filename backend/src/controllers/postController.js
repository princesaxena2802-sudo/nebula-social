const Post = require("../models/Post");
const Notification = require("../models/Notification");

function extractHashtags(text = "") {
  return [...text.matchAll(/#([a-zA-Z0-9_]+)/g)].map((m) => m[1].toLowerCase());
}

exports.createPost = async (req, res) => {
  try {
    const { text = "", type = "post" } = req.body;
    const media = req.file ? `/uploads/${req.file.filename}` : "";
    const mediaType = req.file?.mimetype?.startsWith("video/") ? "video" :
      req.file ? "image" : "none";

    if (!text.trim() && !media) return res.status(400).json({ message: "Add text or media" });

    const post = await Post.create({
      author: req.user._id,
      text,
      type,
      mediaUrl: media,
      mediaType,
      hashtags: extractHashtags(text)
    });

    await post.populate("author", "name username avatar");
    res.status(201).json(post);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getFeed = async (req, res) => {
  try {
    const posts = await Post.find()
      .sort({ createdAt: -1 })
      .limit(50)
      .populate("author", "name username avatar")
      .populate("comments.user", "name username avatar");

    res.json(posts);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.toggleLike = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ message: "Post not found" });

    const index = post.likes.findIndex((id) => id.toString() === req.user._id.toString());
    if (index >= 0) {
      post.likes.splice(index, 1);
    } else {
      post.likes.push(req.user._id);
      if (post.author.toString() !== req.user._id.toString()) {
        await Notification.create({
          recipient: post.author,
          sender: req.user._id,
          type: "like",
          post: post._id,
          text: "liked your post"
        });
      }
    }

    await post.save();
    res.json({ likes: post.likes });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.addComment = async (req, res) => {
  try {
    const text = String(req.body.text || "").trim();
    if (!text) return res.status(400).json({ message: "Comment is required" });

    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ message: "Post not found" });

    post.comments.push({ user: req.user._id, text });
    await post.save();
    await post.populate("comments.user", "name username avatar");

    res.status(201).json(post.comments[post.comments.length - 1]);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
