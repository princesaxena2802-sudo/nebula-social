import { useRef, useState } from "react";
import { Image, Film, Circle, Send } from "lucide-react";
import api from "../services/api";
import { Avatar } from "./Layout";

export default function CreatePost({ onCreated }) {
  const [text, setText] = useState("");
  const [file, setFile] = useState(null);
  const [type, setType] = useState("post");
  const fileInput = useRef();

  async function submit() {
    if (!text.trim() && !file) return;
    const fd = new FormData();
    fd.append("text", text);
    fd.append("type", type);
    if (file) fd.append("media", file);
    const { data } = await api.post("/posts", fd);
    setText(""); setFile(null); setType("post");
    onCreated(data);
  }

  return (
    <section className="panel create-post">
      <div className="composer">
        <Avatar user={null} size={48}/>
        <textarea value={text} onChange={e => setText(e.target.value)} placeholder="What's happening in your universe?"/>
      </div>
      {file && <div className="file-preview">📎 {file.name} <button onClick={() => setFile(null)}>×</button></div>}
      <div className="composer-actions">
        <button onClick={() => {setType("post"); fileInput.current.click()}}><Image/> Photo</button>
        <button onClick={() => {setType("reel"); fileInput.current.click()}}><Film/> Reel</button>
        <button onClick={() => {setType("post"); fileInput.current.click()}}><Circle/> Story</button>
        <input ref={fileInput} hidden type="file" accept="image/*,video/*" onChange={e => setFile(e.target.files?.[0] || null)}/>
        <button className="post-btn" onClick={submit}><Send/> Post</button>
      </div>
    </section>
  );
}
