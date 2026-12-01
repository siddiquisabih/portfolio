import "./Contact.css";
import { motion } from "framer-motion";
import {
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaGithub,
  FaLinkedin,
  FaPaperPlane,
  FaMicrosoft,
} from "react-icons/fa";

export default function Contact() {
  return (
    <section id="contact">

      <div className="container">

        <h2 className="title">
          Contact <span className="gradient">Me</span>
        </h2>

        <p className="subtitle">
          Let's build something amazing together.
        </p>

        <div className="contact-wrapper">

          <motion.div
            initial={{ opacity: 0, x: -80 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: .7 }}
            className="contact-left"
          >

            <div className="info-card">

              <FaEnvelope className="info-icon" />

              <div>

                <h3>Email</h3>

                <span>siddiquisabih94@gmail.com</span>

              </div>

            </div>

            <div className="info-card">

              <FaPhone className="info-icon" />

              <div>

                <h3>Phone</h3>

                <span>+92 333 2117712</span>

              </div>

            </div>

            <div className="info-card">

              <FaMicrosoft className="info-icon" />

              <div>

                <h3>Microsoft Teams</h3>

                <span>sabihsiddi@outlook.com</span>

              </div>

            </div>

            <div className="social-links">

              <a href="https://github.com/siddiquisabih">
                <FaGithub />
              </a>

              <a href="https://www.linkedin.com/in/sabih-siddiqui-636018165/">
                <FaLinkedin />
              </a>

            </div>

          </motion.div>

          <motion.form
            initial={{ opacity: 0, x: 80 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: .7 }}
            className="contact-form"
          >

            <input
              type="text"
              placeholder="Your Name"
            />

            <input
              type="email"
              placeholder="Email Address"
            />

            <textarea
              rows="6"
              placeholder="Write your message..."
            ></textarea>

            <button>

              <FaPaperPlane />

              Send Message

            </button>

          </motion.form>

        </div>

      </div>

    </section>
  );
}