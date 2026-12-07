import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Layout, { Avatar } from "../components/Layout";
import api from "../services/api";

export default function Friends() {
  const [q,setQ]=useState(""); const [users,setUsers]=useState([]);
  useEffect(()=>{api.get(`/users/search?q=${encodeURIComponent(q)}`).then(r=>setUsers(r.data)).catch(()=>{});},[q]);
  async function request(id){await api.post(`/users/${id}/friend-request`);setUsers(u=>u.map(x=>x._id===id?{...x,requested:true}:x));}
  return <Layout><div className="page panel"><div className="page-title"><div><h1>Friends</h1><p>Find people and grow your Nebula.</p></div><input value={q} onChange={e=>setQ(e.target.value)} placeholder="Search people..."/></div><div className="user-grid">{users.map(u=><div className="user-card" key={u._id}><Avatar user={u} size={62}/><h3>{u.name}</h3><span>@{u.username}</span><p>{u.bio}</p><div><Link className="secondary-btn" to={`/profile/${u.username}`}>Profile</Link><button className="primary-btn small" disabled={u.requested} onClick={()=>request(u._id)}>{u.requested?"Sent":"Add Friend"}</button></div></div>)}</div></div></Layout>
}
