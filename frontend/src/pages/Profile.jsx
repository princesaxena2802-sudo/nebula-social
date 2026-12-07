import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Layout, { Avatar } from "../components/Layout";
import api from "../services/api";

export default function Profile() {
  const {username}=useParams(); const [profile,setProfile]=useState(null); const [message,setMessage]=useState("");
  useEffect(()=>{api.get(`/users/profile/${username}`).then(r=>setProfile(r.data)).catch(()=>setProfile(null));},[username]);
  if(!profile) return <Layout><div className="empty panel">Profile not found.</div></Layout>;
  async function addFriend(){try{await api.post(`/users/${profile._id}/friend-request`);setMessage("Friend request sent.");}catch(e){setMessage(e.response?.data?.message||"Could not send request.");}}
  return <Layout><div className="profile-page">
    <section className="profile-hero panel"><div className="cover large"></div><Avatar user={profile} size={96}/><h1>{profile.name}</h1><p>@{profile.username}</p><p className="bio">{profile.bio}</p><button className="primary-btn" onClick={addFriend}>Add Friend</button>{message&&<small>{message}</small>}</section>
    <section className="profile-stats panel"><b>{profile.friends?.length||0}<span>Friends</span></b><b>{profile.followers?.length||0}<span>Followers</span></b><b>{profile.following?.length||0}<span>Following</span></b></section>
  </div></Layout>
}
