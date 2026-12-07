import { useEffect, useRef, useState } from "react";
import api from "../services/api";
import { Plus } from "lucide-react";
import { Avatar } from "./Layout";

export default function Stories() {
  const input = useRef();
  const [stories, setStories] = useState([]);

  async function load() {
    try { setStories((await api.get("/stories")).data); } catch {}
  }
  useEffect(() => { load(); }, []);

  async function upload(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    const fd = new FormData();
    fd.append("media", file);
    await api.post("/stories", fd);
    load();
  }

  return (
    <section className="panel stories-panel">
      <div className="section-title"><h2>Stories</h2><button onClick={() => input.current.click()} className="round-btn"><Plus/></button></div>
      <input ref={input} type="file" accept="image/*,video/*" hidden onChange={upload}/>
      <div className="story-row">
        <button className="story-card create-story" onClick={() => input.current.click()}>
          <span><Plus/></span><b>Create<br/>Story</b>
        </button>
        <button className="story-card own-story"><Avatar user={null} size={54}/><b>Your Story</b></button>
        {stories.map(s => (
          <button className="story-card" key={s._id} style={s.mediaUrl ? {backgroundImage:`url(${import.meta.env.VITE_API_ORIGIN || "http://localhost:5000"}${s.mediaUrl})`} : {}}>
            <Avatar user={s.author} size={54}/><b>{s.author.name.split(" ")[0]}</b>
          </button>
        ))}
        {stories.length === 0 && ["Aman","Sneha","Rohan","Priya","Karan"].map((x,i) =>
          <button className="story-card placeholder-story" key={x}><span>{["🏔️","👩","🌅","🌃","❄️"][i]}</span><b>{x}</b></button>
        )}
      </div>
    </section>
  );
}
