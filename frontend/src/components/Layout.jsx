import { useEffect, useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import {
  Bell, Bookmark, CalendarDays, Compass, Film, Home as HomeIcon,
  LogOut, Menu, MessageCircle, Search, Settings as SettingsIcon,
  Users, UsersRound, X
} from "lucide-react";
import Logo from "./Logo";
import { useAuth } from "../context/AuthContext";
import api from "../services/api";

export default function Layout({ children }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [results, setResults] = useState([]);
  const [openMobile, setOpenMobile] = useState(false);

  useEffect(() => {
    const id = setTimeout(() => {
      if (search.trim()) api.get(`/users/search?q=${encodeURIComponent(search)}`).then(r => setResults(r.data)).catch(() => {});
      else setResults([]);
    }, 250);
    return () => clearTimeout(id);
  }, [search]);

  const nav = [
    ["/", HomeIcon, "Home"],
    ["/friends", Users, "Friends"],
    ["/messages", MessageCircle, "Messages"],
    ["/", Film, "Reels"],
    ["/", Compass, "Explore"],
    ["/", Bookmark, "Saved"],
    ["/", UsersRound, "Groups"],
    ["/", CalendarDays, "Events"],
    ["/settings", SettingsIcon, "Settings"]
  ];

  return (
    <div className="app-shell">
      <header className="topbar">
        <button className="mobile-menu" onClick={() => setOpenMobile(v => !v)}>{openMobile ? <X/> : <Menu/>}</button>
        <Logo />
        <div className="search-wrap">
          <Search size={18} />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search people, posts, groups..." />
          {results.length > 0 && (
            <div className="search-results">
              {results.map(item => (
                <button key={item._id} onClick={() => { setSearch(""); navigate(`/profile/${item.username}`); }}>
                  <img src={item.avatar || "https://i.pravatar.cc/80"} />
                  <span><b>{item.name}</b><small>@{item.username}</small></span>
                </button>
              ))}
            </div>
          )}
        </div>
        <div className="top-actions">
          <NavLink to="/notifications" className="icon-btn"><Bell size={21}/><i>3</i></NavLink>
          <NavLink to="/messages" className="icon-btn"><MessageCircle size={21}/><i>5</i></NavLink>
          <NavLink to={`/profile/${user.username}`} className="mini-user">
            <Avatar user={user}/><span>{user.name}</span>
          </NavLink>
        </div>
      </header>

      <div className="body-layout">
        <aside className={`sidebar ${openMobile ? "open" : ""}`}>
          <nav>
            {nav.map(([to, Icon, label]) => (
              <NavLink key={label} to={to} onClick={() => setOpenMobile(false)} className={({isActive}) => `nav-item ${isActive && label !== "Reels" ? "active" : ""}`}>
                <Icon size={21}/><span>{label}</span>{label === "Messages" && <b className="count-dot">5</b>}
              </NavLink>
            ))}
          </nav>
          <div className="sidebar-quote">
            <div>✦</div>
            <p>Better people<br/>Better conversations<br/>A bigger tomorrow.</p>
          </div>
          <button className="logout-btn" onClick={() => { logout(); navigate("/login"); }}><LogOut size={18}/> Logout</button>
        </aside>
        <main className="main-content">{children}</main>
      </div>
    </div>
  );
}

export function Avatar({ user, size = 42 }) {
  return <img className="avatar" style={{width:size,height:size}} src={user?.avatar || "https://i.pravatar.cc/120"} alt="" />;
}
