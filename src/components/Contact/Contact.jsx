
import "./Contact.css";
import { useState } from "react";
import emailjs from "@emailjs/browser";
import { motion } from "framer-motion";
import {
  FaEnvelope,
  FaPhone,
  FaGithub,
  FaLinkedin,
  FaPaperPlane,
  FaMicrosoft,
} from "react-icons/fa";

export default function Contact() {
  const [isSending, setIsSending] = useState(false);
  const [status, setStatus] = useState({
    type: "",
    message: "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    const form = e.currentTarget;

    setIsSending(true);
    setStatus({ type: "", message: "" });

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey) {
      setStatus({
        type: "error",
        message: "Email service is not configured yet.",
      });
      setIsSending(false);
      return;
    }

    try {
      await emailjs.sendForm(serviceId, templateId, form, {
        publicKey,
      });

      form.reset();

      setStatus({
        type: "success",
        message: "Your message has been sent successfully!",
      });
    } catch (error) {
      console.error("Email sending failed:", error);

      setStatus({
        type: "error",
        message: "Message could not be sent. Please try again.",
      });
    } finally {
      setIsSending(false);
    }
  };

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
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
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
              <a
                href="https://github.com/siddiquisabih"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
              >
                <FaGithub />
              </a>

              <a
                href="https://www.linkedin.com/in/sabih-siddiqui-636018165/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
              >
                <FaLinkedin />
              </a>
            </div>
          </motion.div>

          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: 80 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="contact-form"
          >
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              autoComplete="name"
              maxLength="100"
              required
            />

            <input
              type="email"
              name="email"
              placeholder="Email Address"
              autoComplete="email"
              maxLength="150"
              required
            />

            <textarea
              name="message"
              rows="6"
              placeholder="Write your message..."
              maxLength="5000"
              required
            />

            {status.message && (
              <p
                className={`contact-status ${status.type}`}
                role="status"
              >
                {status.message}
              </p>
            )}

            <button type="submit" disabled={isSending}>
              <FaPaperPlane />
              {isSending ? "Sending..." : "Send Message"}
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
