import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";
import { AuthLayout } from "./Login";

export default function Register() {
  const [form,setForm]=useState({name:"",username:"",email:"",password:""});
  const [error,setError]=useState(""); const {saveSession}=useAuth(); const navigate=useNavigate();
  async function submit(e){
    e.preventDefault(); setError("");
    try{const {data}=await api.post("/auth/register",form);saveSession(data);navigate("/");}
    catch(err){setError(err.response?.data?.message || "Registration failed");}
  }
  return <AuthLayout title="Create your Nebula">
    <form onSubmit={submit} className="auth-form">
      {["name","username","email","password"].map(field=><input key={field} type={field==="password"?"password":"text"} placeholder={field[0].toUpperCase()+field.slice(1)} value={form[field]} onChange={e=>setForm({...form,[field]:e.target.value})}/>)}
      {error && <div className="error">{error}</div>}
      <button className="primary-btn">Create Account</button>
      <p>Already have an account? <Link to="/login">Login</Link></p>
    </form>
  </AuthLayout>
}
