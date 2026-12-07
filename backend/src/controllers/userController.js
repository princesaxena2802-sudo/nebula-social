const User = require("../models/User");
const Notification = require("../models/Notification");

exports.search = async (req, res) => {
  const q = String(req.query.q || "").trim();
  if (!q) return res.json([]);
  const regex = new RegExp(q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i");
  const users = await User.find({
    _id: { $ne: req.user._id },
    $or: [{ name: regex }, { username: regex }]
  }).select("name username avatar bio").limit(20);
  res.json(users);
};

exports.profile = async (req, res) => {
  const user = await User.findOne({ username: req.params.username })
    .select("-password")
    .populate("friends", "name username avatar");
  if (!user) return res.status(404).json({ message: "User not found" });
  res.json(user);
};

exports.updateProfile = async (req, res) => {
  const { name, bio } = req.body;
  if (name !== undefined) req.user.name = name;
  if (bio !== undefined) req.user.bio = bio;
  await req.user.save();
  res.json({ id: req.user._id, name: req.user.name, username: req.user.username, bio: req.user.bio, avatar: req.user.avatar });
};

exports.sendFriendRequest = async (req, res) => {
  const target = await User.findById(req.params.id);
  if (!target) return res.status(404).json({ message: "User not found" });
  if (target._id.equals(req.user._id)) return res.status(400).json({ message: "Cannot add yourself" });
  if (target.friends.some((id) => id.equals(req.user._id)))
    return res.status(400).json({ message: "Already friends" });

  const exists = target.friendRequests.some((r) => r.from.equals(req.user._id));
  if (!exists) {
    target.friendRequests.push({ from: req.user._id });
    await target.save();
    await Notification.create({
      recipient: target._id,
      sender: req.user._id,
      type: "friend_request",
      text: "sent you a friend request"
    });
  }
  res.json({ message: "Friend request sent" });
};

exports.respondFriendRequest = async (req, res) => {
  const { requestId, action } = req.body;
  const target = await User.findById(req.user._id);
  const request = target.friendRequests.find((r) => r.from.equals(requestId));
  if (!request) return res.status(404).json({ message: "Request not found" });

  target.friendRequests = target.friendRequests.filter((r) => !r.from.equals(requestId));

  if (action === "accept") {
    const other = await User.findById(requestId);
    target.friends.addToSet(other._id);
    other.friends.addToSet(target._id);
    await other.save();
  }

  await target.save();
  res.json({ message: action === "accept" ? "Friend request accepted" : "Request declined" });
};
