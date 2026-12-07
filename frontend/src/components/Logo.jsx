import { Orbit } from "lucide-react";
import { Link } from "react-router-dom";

export default function Logo() {
  return (
    <Link className="logo" to="/">
      <span className="logo-orbit"><Orbit size={30} /></span>
      <span>
        <b>NEBULA</b>
        <small>Connect Beyond</small>
      </span>
    </Link>
  );
}
