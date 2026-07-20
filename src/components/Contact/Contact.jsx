import "./Contact.css";
import { motion } from "framer-motion";
import {
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaGithub,
  FaLinkedin,
  FaPaperPlane,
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

                <span>youremail@gmail.com</span>

              </div>

            </div>

            <div className="info-card">

              <FaPhone className="info-icon" />

              <div>

                <h3>Phone</h3>

                <span>+92 XXX XXXXXXX</span>

              </div>

            </div>

            <div className="info-card">

              <FaMapMarkerAlt className="info-icon" />

              <div>

                <h3>Location</h3>

                <span>Pakistan</span>

              </div>

            </div>

            <div className="social-links">

              <a href="#">
                <FaGithub />
              </a>

              <a href="#">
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