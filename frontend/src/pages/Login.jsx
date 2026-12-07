import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Logo from "../components/Logo";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const [form, setForm] = useState({emailOrUsername:"",password:""});
  const [error,setError]=useState("");
  const {saveSession}=useAuth(); const navigate=useNavigate();

  async function submit(e) {
    e.preventDefault(); setError("");
    try { const {data}=await api.post("/auth/login",form); saveSession(data); navigate("/"); }
    catch(err){setError(err.response?.data?.message || "Login failed");}
  }
  return <AuthLayout title="Welcome back to Nebula">
    <form onSubmit={submit} className="auth-form">
      <input placeholder="Email or username" value={form.emailOrUsername} onChange={e=>setForm({...form,emailOrUsername:e.target.value})}/>
      <input type="password" placeholder="Password" value={form.password} onChange={e=>setForm({...form,password:e.target.value})}/>
      {error && <div className="error">{error}</div>}
      <button className="primary-btn">Enter Nebula</button>
      <p>New here? <Link to="/register">Create an account</Link></p>
    </form>
  </AuthLayout>
}

export function AuthLayout({title,children}) {
  return <div className="auth-page"><div className="auth-glow"></div><div className="auth-card"><Logo/><h1>{title}</h1><p>Better people. Better conversations. A bigger tomorrow.</p>{children}</div></div>
}
