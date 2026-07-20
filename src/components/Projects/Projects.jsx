import "./Projects.css";
import { motion } from "framer-motion";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

const projects = [
  {
    title: "Fix Guru",
    image: "/images/projects/fixguru.png",
    tech: ["Flutter", ".NET", "SQL"],
    desc: "Home services platform with Customer, Technician & Admin Panels.",
  },
  {
    title: "Rider Pro",
    image: "/images/projects/riderpro.png",
    tech: ["Flutter", "Firebase"],
    desc: "Delivery application with live tracking and notifications.",
  },
  {
    title: "Blood Bank",
    image: "/images/projects/bloodbank.png",
    tech: ["React", ".NET"],
    desc: "Blood donation management system.",
  },
  {
    title: "Wardrobe POS",
    image: "/images/projects/wardrobe.png",
    tech: ["React", "Node"],
    desc: "Inventory & POS management system.",
  },
  {
    title: "Crown Check",
    image: "/images/projects/crowncheck.png",
    tech: ["Flutter", ".NET"],
    desc: "Attendance & employee verification platform.",
  },
  {
    title: "Fujairah Police",
    image: "/images/projects/police.png",
    tech: ["Flutter", ".NET"],
    desc: "Government mobile application.",
  },
];

export default function Projects() {
  return (
    <section id="projects">
      <div className="container">

        <h2 className="title">
          Featured <span className="gradient">Projects</span>
        </h2>

        <p className="subtitle">
          Some of my recent work.
        </p>

        <div className="projects-grid">

          {projects.map((item, index) => (

            <motion.div
              key={index}
              whileHover={{ y: -12 }}
              className="project-card"
            >

              <div className="project-image">

                <img
                  src={item.image}
                  alt={item.title}
                />

              </div>

              <div className="project-content">

                <h3>{item.title}</h3>

                <p>{item.desc}</p>

                <div className="project-tags">

                  {item.tech.map((tech, i) => (
                    <span key={i}>
                      {tech}
                    </span>
                  ))}

                </div>

                <div className="project-links">

                  <a href="#">
                    <FaGithub />
                  </a>

                  <a href="#">
                    <FaExternalLinkAlt />
                  </a>

                </div>

              </div>

            </motion.div>

          ))}

        </div>

      </div>
    </section>
  );
}