import "./Hero.css";
import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import { Link } from "react-scroll";
import {
  FaArrowRight,
  FaDownload,
  FaGithub,
  FaLinkedin,
} from "react-icons/fa";

export default function Hero() {
  return (
    <section id="home" className="hero">

      <div className="hero-blur blur1"></div>
      <div className="hero-blur blur2"></div>

      <div className="container hero-wrapper">

        <motion.div
          className="hero-left"
          initial={{ opacity: 0, x: -80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: .8 }}
        >

          <span className="hero-tag">
            Full Stack Developer
          </span>

          <h1>

            Hi, I'm

            <span className="gradient">
              Sabih Siddiqui
            </span>

          </h1>

          <div className="typing">

            <TypeAnimation
              sequence={[
                "Flutter Developer",
                1800,
                "React Developer",
                1800,
                ".NET Developer",
                1800,
                "Team Lead",
                1800,
                "Backend Engineer",
                1800,
              ]}
              speed={45}
              repeat={Infinity}
            />

          </div>

          <p>

            I build modern Mobile Apps, Web Applications,
            Admin Panels and scalable Backend APIs with
            exceptional UI/UX.

          </p>

          <div className="hero-buttons">

            <Link
              to="projects"
              smooth
              duration={600}
              offset={-70}
              className="btn"
            >
              View Projects
              <FaArrowRight />
            </Link>

            <a
              href="/resume.pdf"
              download
              className="btn-outline"
            >
              <FaDownload />
              Resume
            </a>

          </div>

          <div className="hero-social">

            <a href="#">
              <FaGithub />
            </a>

            <a href="#">
              <FaLinkedin />
            </a>

          </div>

        </motion.div>

        <motion.div
          className="hero-right"
          initial={{ opacity: 0, x: 80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
        >

          <motion.img
            animate={{
              y: [0, -20, 0],
            }}
            transition={{
              repeat: Infinity,
              duration: 4,
            }}
            src="/images/developer.png"
            alt=""
          />

          <div className="floating-card one">

            <h3>8+</h3>

            <span>Years Experience</span>

          </div>

          <div className="floating-card two">

            <h3>20+</h3>

            <span>Projects</span>

          </div>

        </motion.div>

      </div>

    </section>
  );
}