import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <header>
      <h1>Mini Event Platform</h1>
      <nav>
        <Link to="/">Events</Link>
        <Link to="/create">Create Event</Link>
        <Link to="/login">Login</Link>
        <Link to="/register">Register</Link>
      </nav>
    </header>
  );
}
