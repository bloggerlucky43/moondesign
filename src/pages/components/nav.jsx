import "./ui/nav.css";

const Nav = () => {
  return (
    <nav data-aos="fade-up" className="nav-container">
      <div className="nav-logo">
        <img src="/moon.png" alt="moon" />
        <div className="nav-name">
          <h1>MOON</h1>
          <p>Designs</p>
        </div>
      </div>

      <ul className="nav-links">
        <li>
          <a href="#">Home</a>
        </li>
        <li>
          <a href="#">About</a>
        </li>
        <li>
          <a href="#">Projects</a>
        </li>
        <li>
          <button>Get in Touch</button>
        </li>
      </ul>
    </nav>
  );
};

export default Nav;
