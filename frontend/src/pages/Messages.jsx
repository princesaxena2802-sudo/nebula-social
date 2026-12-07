import { useEffect, useState } from "react";
import { io } from "socket.io-client";
import { Link } from "react-router-dom";
import Layout, { Avatar } from "../components/Layout";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";

export default function Messages() {
  const {user}=useAuth(); const [users,setUsers]=useState([]); const [selected,setSelected]=useState(null); const [messages,setMessages]=useState([]); const [text,setText]=useState("");
  useEffect(()=>{api.get("/users/search?q=").then(r=>setUsers(r.data)).catch(()=>{});},[]);
  useEffect(()=>{
    if(!selected)return;
    api.get(`/messages/${selected._id}`).then(r=>setMessages(r.data));
    const socket=io(import.meta.env.VITE_SOCKET_URL||"http://localhost:5000");
    socket.emit("join-user",user.id); socket.on("new-message",m=>setMessages(x=>[...x,m]));
    return()=>socket.disconnect();
  },[selected,user.id]);
  async function send(e){e.preventDefault();if(!text.trim()||!selected)return;const {data}=await api.post(`/messages/${selected._id}`,{text});setMessages(x=>[...x,data]);setText("");}
  return <Layout><div className="messages-page panel"><aside className="conversation-list"><h2>Messages</h2>{users.map(u=><button className={selected?._id===u._id?"selected":""} key={u._id} onClick={()=>setSelected(u)}><Avatar user={u} size={42}/><span><b>{u.name}</b><small>@{u.username}</small></span></button>)}</aside><section className="chat"><header>{selected?<><Avatar user={selected}/><div><b>{selected.name}</b><small>@{selected.username}</small></div></>:<h2>Select a conversation</h2>}</header><div className="chat-body">{messages.map(m=><div className={`bubble ${m.sender?._id===user.id||m.sender===user.id?"mine":""}`} key={m._id}>{m.text}</div>)}</div>{selected&&<form className="chat-form" onSubmit={send}><input value={text} onChange={e=>setText(e.target.value)} placeholder="Write a message..."/><button className="primary-btn">Send</button></form>}</section></div></Layout>
}
