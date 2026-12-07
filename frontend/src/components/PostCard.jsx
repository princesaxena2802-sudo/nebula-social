import { useState } from "react";
import { Heart, MessageCircle, MoreHorizontal, Share2 } from "lucide-react";
import api from "../services/api";
import { Avatar } from "./Layout";

const mediaBase = import.meta.env.VITE_API_ORIGIN || "http://localhost:5000";

export default function PostCard({ post }) {
  const [liked, setLiked] = useState(false);
  const [likes, setLikes] = useState(post.likes?.length || 0);
  const [comment, setComment] = useState("");
  const [comments, setComments] = useState(post.comments || []);
  const [showComments, setShowComments] = useState(false);

  async function toggleLike() {
    const { data } = await api.post(`/posts/${post._id}/like`);
    setLikes(data.likes.length);
    setLiked(data.likes.includes(JSON.parse(localStorage.getItem("nebula_user") || "{}").id));
  }

  async function addComment() {
    if (!comment.trim()) return;
    const { data } = await api.post(`/posts/${post._id}/comments`, { text: comment });
    setComments(c => [...c, data]);
    setComment("");
  }

  return (
    <article className="post-card panel">
      <header className="post-head">
        <Avatar user={post.author} size={48}/>
        <div><b>{post.author.name}</b><small>@{post.author.username} · {new Date(post.createdAt).toLocaleString()}</small></div>
        <button className="more-btn"><MoreHorizontal/></button>
      </header>
      {post.text && <p className="post-text">{post.text}</p>}
      {post.mediaUrl && (
        post.mediaType === "video"
          ? <video className="post-media" src={`${mediaBase}${post.mediaUrl}`} controls />
          : <img className="post-media" src={`${mediaBase}${post.mediaUrl}`} alt="Post"/>
      )}
      <div className="post-stats"><span>👍 ❤️ {likes}</span><span>{comments.length} comments · {post.shares || 0} shares</span></div>
      <div className="post-actions">
        <button className={liked ? "liked" : ""} onClick={toggleLike}><Heart/> Like</button>
        <button onClick={() => setShowComments(v=>!v)}><MessageCircle/> Comment</button>
        <button><Share2/> Share</button>
      </div>
      {showComments && <div className="comments">
        {comments.map(c => <div className="comment" key={c._id}><Avatar user={c.user} size={30}/><span><b>{c.user?.name}</b>{c.text}</span></div>)}
        <div className="comment-box"><input value={comment} onChange={e=>setComment(e.target.value)} placeholder="Write a comment..."/><button onClick={addComment}>Send</button></div>
      </div>}
    </article>
  );
}
