import "./Hero.css";
import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import { Link } from "react-scroll";
import {
  FaArrowRight,
  FaDownload,
  FaGithub,
  FaLinkedin,
  FaCode,
  FaDatabase,
  FaServer,
  FaMobileAlt,
  FaCloud,
  FaCog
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
            {/* 
            <a
              href="/resume.pdf"
              download
              className="btn-outline"
            >
              <FaDownload />
              Resume
            </a> */}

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

        <motion.div
          className="dev-visual"
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
        >
          <div className="dev-orbit orbit-a"></div>
          <div className="dev-orbit orbit-b"></div>
          <div className="dev-orbit orbit-c"></div>

          {/* Animated connection lines */}
          <svg className="dev-connections" viewBox="0 0 500 500">
            <defs>
              <linearGradient id="lineGradient">
                <stop offset="0%" stopColor="#06b6d4" />
                <stop offset="100%" stopColor="#8b5cf6" />
              </linearGradient>
            </defs>
            <path d="M250 250 L250 75" />
            <path d="M250 250 L425 180" />
            <path d="M250 250 L390 390" />
            <path d="M250 250 L100 390" />
            <path d="M250 250 L75 180" />
            <circle r="4" fill="#06b6d4">
              <animateMotion
                dur="3s"
                repeatCount="indefinite"
                path="M250 250 L250 75"
              />
            </circle>
            <circle r="4" fill="#8b5cf6">
              <animateMotion
                dur="3.5s"
                repeatCount="indefinite"
                path="M250 250 L425 180"
              />
            </circle>
            <circle r="4" fill="#06b6d4">
              <animateMotion
                dur="4s"
                repeatCount="indefinite"
                path="M250 250 L100 390"
              />
            </circle>
          </svg>

          {/* Central Hub */}
          <motion.div
            className="dev-core"
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 4, repeat: Infinity }}
          >
            <div className="core-inner">
              <FaCode />
              <span>BUILD</span>
              <small>CREATE • INNOVATE</small>
            </div>
            <motion.div
              className="core-ring"
              animate={{ rotate: 360 }}
              transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
            />
          </motion.div>

          {/* Technology Nodes */}
          <motion.div
            className="dev-node node-frontend"
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            <div className="node-icon cyan"><FaCode /></div>
            <div className="node-info">
              <strong>Frontend</strong>
              <span>React • UI/UX</span>
            </div>
          </motion.div>

          <motion.div
            className="dev-node node-backend"
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 3.5, repeat: Infinity }}
          >
            <div className="node-icon purple"><FaServer /></div>
            <div className="node-info">
              <strong>Backend</strong>
              <span>APIs • .NET</span>
            </div>
          </motion.div>

          <motion.div
            className="dev-node node-mobile"
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 4, repeat: Infinity }}
          >
            <div className="node-icon blue"><FaMobileAlt /></div>
            <div className="node-info">
              <strong>Mobile Apps</strong>
              <span>Flutter • Dart</span>
            </div>
          </motion.div>

          <motion.div
            className="dev-node node-database"
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 3.2, repeat: Infinity }}
          >
            <div className="node-icon orange"><FaDatabase /></div>
            <div className="node-info">
              <strong>Database</strong>
              <span>SQL • Data</span>
            </div>
          </motion.div>

          <motion.div
            className="dev-node node-cloud"
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 4.2, repeat: Infinity }}
          >
            <div className="node-icon green"><FaCloud /></div>
            <div className="node-info">
              <strong>Cloud</strong>
              <span>Deploy • Scale</span>
            </div>
          </motion.div>

          {/* Floating gears */}
          <motion.div
            className="floating-gear gear-a"
            animate={{ rotate: 360 }}
            transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
          >
            <FaCog />
          </motion.div>

          <motion.div
            className="floating-gear gear-b"
            animate={{ rotate: -360 }}
            transition={{ duration: 14, repeat: Infinity, ease: "linear" }}
          >
            <FaCog />
          </motion.div>

          <div className="visual-caption">
            <span className="caption-dot"></span>
            ENGINEERING DIGITAL EXPERIENCES
          </div>
        </motion.div>

      </div>

    </section>
  );
}