import "./Navbar.css";
import { useEffect, useState } from "react";
import { Link } from "react-scroll";
import { HiMenuAlt3, HiX } from "react-icons/hi";

const navLinks = [
  { title: "Home", to: "home" },
  { title: "About", to: "about" },
  { title: "Skills", to: "skills" },
  { title: "Experience", to: "experience" },
  { title: "Projects", to: "projects" },
  { title: "Contact", to: "contact" },
];

export default function Navbar() {
  const [menu, setMenu] = useState(false);
  const [scroll, setScroll] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScroll(window.scrollY > 80);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className={`navbar ${scroll ? "active" : ""}`}>
      <div className="container nav-wrapper">

        <div className="logo">
          Sabih Siddiqui<span>.</span>
        </div>

        <ul className={menu ? "nav-links open" : "nav-links"}>

          {navLinks.map((item) => (
            <li key={item.to}>
              <Link
                to={item.to}
                smooth
                spy
                duration={600}
                offset={-80}
                activeClass="active-link"
                onClick={() => setMenu(false)}
              >
                {item.title}
              </Link>
            </li>
          ))}

        </ul>

        {/* <a href="/resume.pdf" download className="nav-btn">
          Resume
        </a> */}

        <div
          className="menu-btn"
          onClick={() => setMenu(!menu)}
        >
          {menu ? <HiX /> : <HiMenuAlt3 />}
        </div>

      </div>
    </header>
  );
}