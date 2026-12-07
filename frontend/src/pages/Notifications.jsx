import { useEffect, useState } from "react";
import Layout, { Avatar } from "../components/Layout";
import api from "../services/api";

export default function Notifications() {
  const [items,setItems]=useState([]);
  useEffect(()=>{api.get("/notifications").then(r=>setItems(r.data));api.post("/notifications/read-all").catch(()=>{});},[]);
  return <Layout><div className="page panel"><h1>Notifications</h1><div className="notification-list">{items.map(n=><div className="notification" key={n._id}><Avatar user={n.sender} size={44}/><p><b>{n.sender?.name}</b> {n.text}<small>{new Date(n.createdAt).toLocaleString()}</small></p></div>)}{!items.length&&<div className="empty">You're all caught up.</div>}</div></div></Layout>
}
