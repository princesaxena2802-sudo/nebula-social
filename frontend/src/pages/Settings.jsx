import { useState } from "react";
import Layout from "../components/Layout";
import { useAuth } from "../context/AuthContext";
import api from "../services/api";

export default function Settings(){
  const {user,setUser}=useAuth(); const [name,setName]=useState(user.name); const [bio,setBio]=useState(user.bio||""); const [saved,setSaved]=useState(false);
  async function save(e){e.preventDefault();const {data}=await api.patch("/users/me",{name,bio});const next={...user,...data};setUser(next);localStorage.setItem("nebula_user",JSON.stringify(next));setSaved(true);setTimeout(()=>setSaved(false),1500);}
  return <Layout><div className="page panel settings"><h1>Settings</h1><p>Manage your Nebula profile.</p><form onSubmit={save}><label>Display name<input value={name} onChange={e=>setName(e.target.value)}/></label><label>Bio<textarea value={bio} onChange={e=>setBio(e.target.value)}/></label><button className="primary-btn">Save Changes</button>{saved&&<span className="saved">Saved ✓</span>}</form></div></Layout>
}
