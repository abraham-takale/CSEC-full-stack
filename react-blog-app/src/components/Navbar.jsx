import { NavLink } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <span className="logo">✍️ MyBlog</span>
      <NavLink to="/" end>
        Posts
      </NavLink>
      <NavLink to="/new">New Post</NavLink>
      <NavLink to="/about">About</NavLink>
    </nav>
  );
}

export default Navbar;
