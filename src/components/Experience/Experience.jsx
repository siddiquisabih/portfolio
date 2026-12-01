import "./Experience.css";
import { motion } from "framer-motion";

const experience = [
  {
    year: "2025 - Present",
    company: "Stealth Startup",
    role: "Senior Backend Developer",
    desc:
      "Building scalable, secure, and high-performance backend systems with expertise in API development, database architecture, and server-side engineering.",
  },
  {
    year: "2020 - 2025",
    company: "Crown Group",
    role: "Full Stack Developer",
    desc:
      "Developing end-to-end digital solutions across mobile, web, and backend, building scalable applications with seamless user experiences and robust system architecture.",
  },
  {
    year: "2019 - 2020",
    company: "A2Z Creatorz",
    role: "Application Developer",
    desc:
      "Building high-performance, user-friendly mobile applications with modern technologies, intuitive interfaces, and seamless functionality across platforms.",
  },
  {
    year: "2016 - 2018",
    company: "Texpo",
    role: "App Developer",
    desc:
      "Designing, developing, and maintaining reliable, scalable applications with a focus on clean code, performance, and seamless user experiences.",
  },
];
export default function Experience() {
  return (
    <section id="experience">
      <div className="container">
        <h2 className="title">
          Work <span className="gradient">Experience</span>
        </h2>

        <p className="subtitle">
          My professional journey over the years.
        </p>

        <div className="timeline">

          {experience.map((item, index) => (

            <motion.div
              key={index}
              className={`timeline-item ${index % 2 ? "right" : "left"}`}
              initial={{
                opacity: 0,
                y: 80,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                duration: .6,
              }}
            >

              <div className="timeline-card">

                <span className="year">
                  {item.year}
                </span>

                <h3>{item.role}</h3>

                <h4>{item.company}</h4>

                <p>{item.desc}</p>

              </div>

            </motion.div>

          ))}

        </div>

      </div>
    </section>
  );
}