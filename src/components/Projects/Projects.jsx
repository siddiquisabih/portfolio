import "./Projects.css";
import { motion } from "framer-motion";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";


import crownOneImage from "../../assets/projects/crownone.jpeg"

import publicedgeImage from "../../assets/projects/publicedge.png"
import alloutImage from "../../assets/projects/allout.webp"
import jewelleryboxImage from "../../assets/projects/jewellerybox.png"
import martshopImage from "../../assets/projects/martshop.png"
import plantationImage from "../../assets/projects/asd.webp"


const projects = [
  {
    title: "Crown One",
    image: crownOneImage,
    tech: ["React Native", ".NET", "SQL"],
    desc: "Services platform for Mechanics, Technicians & Dealers.",
  },
  {
    title: "Public Edge",
    image: publicedgeImage,
    tech: ["Ionic", "Node js"],
    desc: "Manage internal process of an organization.",
  },
  {
    title: "Allout",
    image: alloutImage,
    tech: ["React Native", "Node js"],
    desc: "Food delivery application.",
  },
  {
    title: "Jewellery Box",
    image: jewelleryboxImage,
    tech: ["Electron Js", ".Net", "SQL"],
    desc: "POS system for Jewellery showroom.",
  },
  {
    title: "Mart Shop",
    image: martshopImage,
    tech: ["Flutter", "Node Js", "MongoDB"],
    desc: "Grocery shopping application",
  },
  {
    title: "Plantation",
    image: plantationImage,
    tech: ["Flutter", ".Net", "SQL"],
    desc: "Focus on tree plantation, monitoring, and care",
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