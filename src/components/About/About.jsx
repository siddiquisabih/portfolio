import "./About.css";
import { motion } from "framer-motion";
import {
  FaCode,
  FaMobileAlt,
  FaServer,
  FaUsers,
} from "react-icons/fa";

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

          <motion.div
            className="about-image"
            initial={{ opacity: 0, x: -80 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: .8 }}
          >

            <img
              src="/images/about.png"
              alt=""
            />

          </motion.div>

          <motion.div
            className="about-content"
            initial={{ opacity: 0, x: 80 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: .8 }}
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
                  whileHover={{
                    y: -10,
                    scale: 1.03,
                  }}
                  key={index}
                  className="about-card"
                >

                  <div className="icon">
                    {item.icon}
                  </div>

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

        </div>

      </div>

    </section>
  );
}