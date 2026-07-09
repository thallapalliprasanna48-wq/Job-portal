import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <h2>Job Portal</h2>

      <ul>
        <li>Home</li>
        <li>Jobs</li>
        <li>Companies</li>
        <li>Contact</li>
      </ul>

      <button>Login</button>
    </nav>
  );
}

export default Navbar;