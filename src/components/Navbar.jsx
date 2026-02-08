export default function Navbar() {
  return (
    <nav className="nav">
      <h2 className="logo">Balaji</h2>

      <ul className="nav-links">
       <li className="nav-item"><a href="#home">Home</a></li>

        <li className="nav-item"><a href="#about">About</a></li>
        <li className="nav-item"><a href="#education">Education</a></li>
        <li className="nav-item"><a href="#projects">Projects</a></li>
        <li className="nav-item"><a href="#certifications">Certifications</a></li>
        <li className="nav-item"><a href="#achievements">Achievements</a></li>
        <li className="nav-item"><a href="#contact">Contact</a></li>
      </ul>
    </nav>
  );
}
