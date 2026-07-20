import "./Experience.css";
import { motion } from "framer-motion";

const experience = [
  {
    year: "2023 - Present",
    company: "Passu Technologies",
    role: "Team Lead / Senior Full Stack Developer",
    desc:
      "Leading development of enterprise mobile & web applications using Flutter, React.js, .NET Core and Microservices.",
  },
  {
    year: "2022 - 2023",
    company: "Full Stack Developer",
    role: ".NET & Flutter Developer",
    desc:
      "Developed scalable APIs, Admin Panels and Mobile Applications for international clients.",
  },
  {
    year: "2020 - 2022",
    company: "Software Engineer",
    role: "Flutter Developer",
    desc:
      "Built cross-platform mobile apps with Firebase, REST APIs and modern UI/UX.",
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