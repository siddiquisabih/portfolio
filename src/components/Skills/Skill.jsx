import "./Skill.css";
import { motion } from "framer-motion";

import {
  SiFlutter,
  SiReact,
  SiNextdotjs,
  SiDotnet,
  SiNodedotjs,
  SiNestjs,
  SiMongodb,
  SiPostgresql,
  SiDocker,
  SiRedux,
  SiFirebase,
  SiGit,
} from "react-icons/si";

const skills = [
  { name: "Flutter", icon: <SiFlutter />, color: "#42A5F5" },
  { name: "React", icon: <SiReact />, color: "#61DAFB" },
  { name: "Next.js", icon: <SiNextdotjs />, color: "#ffffff" },
  { name: ".NET", icon: <SiDotnet />, color: "#8B5CF6" },
  { name: "Node.js", icon: <SiNodedotjs />, color: "#22C55E" },
  { name: "NestJS", icon: <SiNestjs />, color: "#EA2845" },
  { name: "MongoDB", icon: <SiMongodb />, color: "#16A34A" },
  { name: "PostgreSQL", icon: <SiPostgresql />, color: "#3B82F6" },
  { name: "Docker", icon: <SiDocker />, color: "#2496ED" },
  { name: "Redux", icon: <SiRedux />, color: "#764ABC" },
  { name: "Firebase", icon: <SiFirebase />, color: "#F59E0B" },
  { name: "Git", icon: <SiGit />, color: "#F97316" },
];

export default function Skills() {
  return (
    <section id="skills">

      <div className="container">

        <h2 className="title">
          My <span className="gradient">Skills</span>
        </h2>

        <p className="subtitle">
          Technologies I use every day.
        </p>

        <div className="skills-grid">

          {skills.map((item, index) => (

            <motion.div

              key={index}

              whileHover={{
                y: -10,
                scale: 1.05,
              }}

              className="skill-card"

            >

              <div
                className="skill-icon"
                style={{ color: item.color }}
              >
                {item.icon}
              </div>

              <h3>{item.name}</h3>

            </motion.div>

          ))}

        </div>

      </div>

    </section>
  );
}