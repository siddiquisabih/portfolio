import "./Hero.css";
import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import { Link } from "react-scroll";
import {
  FaArrowRight,
  FaDownload,
  FaGithub,
  FaLinkedin,
  FaMicrosoft,
  FaSkype,
} from "react-icons/fa";
import { Activity } from "react";
import { BiBattery, BiCheck, BiCoffee, BiCreditCard, BiTrendingUp } from "react-icons/bi";

export default function Hero() {

  const activeDeviceApp = "jbiq"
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
            Software Engineer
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
                "Frontend Developer",
                1800,
                "Backend Developer",
                1800,
                "Mobile App Developer",
                1800,
                "Web App Developer",
                1800,
                "Team Lead",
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

            <a href="https://github.com/siddiquisabih">
              <FaGithub />
            </a>

            <a href="https://www.linkedin.com/in/sabih-siddiqui-636018165/">
              <FaLinkedin />
            </a>


          </div>

        </motion.div>


        <div>send here</div>

      </div>




    </section >
  );
}