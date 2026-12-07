import { ChevronRight, MessageCircle, Phone, Settings, Users, Flame } from "lucide-react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { Avatar } from "./Layout";

export default function RightRail() {
  const { user } = useAuth();
  return (
    <aside className="right-rail">
      <section className="profile-card">
        <div className="cover"></div>
        <Avatar user={user} size={68}/>
        <h2>{user?.name}</h2>
        <span>@{user?.username}</span>
        <p>{user?.bio}</p>
        <Link to={`/profile/${user?.username}`} className="primary-btn">View Profile</Link>
      </section>

      <section className="panel">
        <h3>Quick Access</h3>
        <Quick to="/friends" icon={<Users/>} title="Friends" sub="See your friends"/>
        <Quick to="/messages" icon={<MessageCircle/>} title="Messages" sub="5 new messages" badge="5"/>
        <Quick to="/messages" icon={<Phone/>} title="Call History" sub="Recent calls"/>
        <Quick to="/settings" icon={<Settings/>} title="Settings" sub="Privacy · Account · More"/>
      </section>

      <section className="panel trending">
        <div className="panel-title"><h3><Flame size={18}/> Trending</h3><span>See All</span></div>
        <Trend tag="#Technology" posts="12.4K posts"/>
        <Trend tag="#Travel" posts="8.7K posts"/>
        <Trend tag="#Music" posts="6.2K posts"/>
      </section>
    </aside>
  );
}

function Quick({to, icon, title, sub, badge}) {
  return <Link to={to} className="quick-item"><span className="quick-icon">{icon}</span><span><b>{title}</b><small>{sub}</small></span>{badge && <em>{badge}</em>}<ChevronRight size={17}/></Link>;
}
function Trend({tag,posts}) { return <div className="trend-row"><span><b>{tag}</b><small>{posts}</small></span><span className="trend-thumb"></span></div>; }
