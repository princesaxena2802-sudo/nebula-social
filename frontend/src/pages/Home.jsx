import { useEffect, useState } from "react";
import Layout from "../components/Layout";
import RightRail from "../components/RightRail";
import CreatePost from "../components/CreatePost";
import Stories from "../components/Stories";
import PostCard from "../components/PostCard";
import api from "../services/api";

export default function Home() {
  const [posts, setPosts] = useState([]);
  async function load() {
    try { setPosts((await api.get("/posts/feed")).data); } catch {}
  }
  useEffect(() => { load(); }, []);

  return (
    <Layout>
      <div className="home-grid">
        <div className="feed">
          <CreatePost onCreated={post => setPosts(p => [post, ...p])}/>
          <Stories/>
          {posts.map(post => <PostCard key={post._id} post={post}/>)}
          {posts.length === 0 && <div className="empty panel">No posts yet. Create the first post in your Nebula.</div>}
        </div>
        <RightRail/>
      </div>
    </Layout>
  );
}
