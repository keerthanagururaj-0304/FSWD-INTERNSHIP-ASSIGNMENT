import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav>
      <Link to="/">Home</Link>
      <Link to="/about" style={{ marginLeft: "10px" }}>About</Link>
      <Link to="/contact" style={{ marginLeft: "10px" }}>Contact</Link>
    </nav>
  );
}

export default Navbar;