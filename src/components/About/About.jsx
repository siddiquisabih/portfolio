
import "./About.css";
import { motion } from "framer-motion";
import {
  FaCode,
  FaMobileAlt,
  FaServer,
  FaUsers,
  FaReact,
  FaLaptopCode,
  FaDatabase,
  FaNodeJs,
} from "react-icons/fa";
import { SiFlutter, SiDotnet } from "react-icons/si";

const cards = [
  {
    icon: <FaMobileAlt />,
    title: "Mobile Apps",
    text: "Flutter & React Native",
  },
  {
    icon: <FaCode />,
    title: "Frontend",
    text: "React.js & Next.js",
  },
  {
    icon: <FaServer />,
    title: "Backend",
    text: ".NET • Node • NestJS",
  },
  {
    icon: <FaUsers />,
    title: "Leadership",
    text: "Team Lead",
  },
];

const floatingIcons = [
  { icon: <FaReact />, className: "tech-react" },
  { icon: <SiFlutter />, className: "tech-flutter" },
  { icon: <FaNodeJs />, className: "tech-node" },
  { icon: <SiDotnet />, className: "tech-dotnet" },
  { icon: <FaDatabase />, className: "tech-database" },
];

export default function About() {
  return (
    <section id="about">
      <div className="container">
        <h2 className="title">
          About <span className="gradient">Me</span>
        </h2>

        <p className="subtitle">
          Passionate Full Stack Developer creating modern web &
          mobile applications with clean architecture.
        </p>

        <div className="about-wrapper">
          {/* LEFT CONTENT */}
          <motion.div
            className="about-visual"
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.9 }}
          >
            <div className="visual-glow"></div>

            <div className="visual-orbit orbit-one"></div>
            <div className="visual-orbit orbit-two"></div>
            <div className="visual-orbit orbit-three"></div>

            {/* Floating technology icons */}
            {floatingIcons.map((item, index) => (
              <motion.div
                key={index}
                className={`floating-tech ${item.className}`}
                animate={{
                  y: [0, -15, 0],
                  rotate: [0, 8, 0],
                }}
                transition={{
                  duration: 3 + index * 0.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                {item.icon}
              </motion.div>
            ))}

            {/* Developer badge */}
            <motion.div
              className="developer-badge"
              animate={{ y: [0, -10, 0] }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <span className="badge-dot"></span>
              Available for Projects
            </motion.div>

            {/* Laptop */}
            <motion.div
              className="laptop-wrapper"
              animate={{ y: [0, -12, 0] }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <div className="laptop-screen">
                <div className="screen-topbar">
                  <div className="window-dots">
                    <span></span>
                    <span></span>
                    <span></span>
                  </div>
                  <span className="screen-label">developer.js</span>
                </div>

                <div className="code-content">
                  <div>
                    <span className="code-purple">const</span>{" "}
                    <span className="code-blue">developer</span>{" "}
                    =
                    {" {"}
                  </div>

                  <div className="code-indent">
                    <span className="code-cyan">name</span>:{" "}
                    <span className="code-green">'Sabih Siddiqui'</span>,
                  </div>

                  <div className="code-indent">
                    <span className="code-cyan">role</span>:{" "}
                    <span className="code-green">'Full Stack Developer'</span>,
                  </div>

                  <div className="code-indent">
                    <span className="code-cyan">skills</span>: [
                  </div>

                  <div className="code-indent code-indent-two">
                    <span className="code-green">'React Native'</span>,
                  </div>

                  <div className="code-indent code-indent-two">
                    <span className="code-green">'Flutter'</span>,
                  </div>

                  <div className="code-indent code-indent-two">
                    <span className="code-green">'.NET'</span>,
                  </div>

                  <div className="code-indent code-indent-two">
                    <span className="code-green">'Node.js'</span>
                  </div>

                  <div className="code-indent">],</div>

                  <div className="code-indent">
                    <span className="code-cyan">passion</span>:{" "}
                    <span className="code-green">'Building Products'</span>
                  </div>

                  <div>{"}"}</div>

                  <div className="code-bottom">
                    <span className="code-purple">return</span>{" "}
                    <span className="code-blue">success</span>;
                    <span className="typing-cursor"></span>
                  </div>
                </div>
              </div>

              <div className="laptop-base">
                <div className="laptop-notch"></div>
              </div>
            </motion.div>

            {/* Bottom experience card */}
            <motion.div
              className="visual-experience"
              animate={{ y: [0, 10, 0] }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <div className="experience-icon">
                <FaLaptopCode />
              </div>
              <div>
                <strong>8+ Years</strong>
                <span>Building Digital Solutions</span>
              </div>
            </motion.div>

            <div className="visual-circle"></div>
          </motion.div>

          <motion.div
            className="about-content"
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8 }}
          >
            <h3>
              8+ Years of Experience in
              Mobile & Web Development
            </h3>

            <p>
              I specialize in Flutter, React, .NET,
              Node.js and scalable enterprise
              applications. I love building modern,
              fast and user-friendly digital products.
            </p>

            <div className="about-grid">
              {cards.map((item, index) => (
                <motion.div
                  whileHover={{ y: -8, scale: 1.03 }}
                  key={index}
                  className="about-card"
                >
                  <div className="icon">{item.icon}</div>
                  <h4>{item.title}</h4>
                  <span>{item.text}</span>
                </motion.div>
              ))}
            </div>

            <div className="stats">
              <div className="stat card">
                <h2>8+</h2>
                <span>Years</span>
              </div>

              <div className="stat card">
                <h2>20+</h2>
                <span>Projects</span>
              </div>

              <div className="stat card">
                <h2>15+</h2>
                <span>Technologies</span>
              </div>
            </div>
          </motion.div>

          {/* RIGHT ANIMATED DEVELOPER VISUAL */}

        </div>
      </div>
    </section>
  );
}
