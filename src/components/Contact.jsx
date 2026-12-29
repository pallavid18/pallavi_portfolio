import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Mail, Phone, Send } from "lucide-react";
import { fadeUp, viewportOnce } from "../animations/motionVariants";
import { profile } from "../data/portfolioData";
import { GitHubIcon, LinkedInIcon } from "./SocialIcons";

const initialValues = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

function validateForm(values) {
  const errors = {};
  if (!values.name.trim()) {
    errors.name = "Please enter your name.";
  }
  if (!values.email.trim()) {
    errors.email = "Please enter your email address.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = "Please enter a valid email address.";
  }
  if (!values.subject.trim()) {
    errors.subject = "Please enter a subject.";
  }
  if (values.message.trim().length < 10) {
    errors.message = "Please enter a message of at least 10 characters.";
  }
  return errors;
}

export default function Contact() {
  const reduce = useReducedMotion();
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (field) => (event) => {
    const nextValue = event.target.value;
    setValues((prev) => ({ ...prev, [field]: nextValue }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (submitted) setSubmitted(false);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const nextErrors = validateForm(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;
    setSubmitted(true);
    setValues(initialValues);
  };

  return (
    <section className="section section-alt" id="contact">
      <div className="container">
        <motion.div
          className="contact-compact-grid"
          variants={fadeUp}
          initial={reduce ? false : "hidden"}
          whileInView={reduce ? undefined : "show"}
          viewport={viewportOnce}
        >
          <div className="contact-lead-col">
            <span className="eyebrow-mono">Contact</span>
            <h2 className="contact-display">
              Let&apos;s build something <span className="hero-accent">reliable.</span>
            </h2>
            <p className="contact-lede">
              Open to Java Full-Stack Developer internships and entry-level roles in{" "}
              {profile.location} — {profile.relocation.toLowerCase()}.
            </p>

            <a className="email-hero-link" href={`mailto:${profile.email}`}>
              <span>{profile.email}</span>
              <ArrowUpRight size={18} aria-hidden="true" />
            </a>

            <ul className="contact-direct-list">
              <li>
                <a href={profile.phoneHref}>
                  <Phone size={15} aria-hidden="true" />
                  <span>{profile.phone}</span>
                </a>
              </li>
              <li>
                <a href={profile.github} target="_blank" rel="noreferrer">
                  <GitHubIcon size={15} />
                  <span>github.com/pallavid18</span>
                </a>
              </li>
              <li>
                <a href={profile.linkedin} target="_blank" rel="noreferrer">
                  <LinkedInIcon size={15} />
                  <span>linkedin.com/in/pallavidhope</span>
                </a>
              </li>
              <li>
                <a href={`mailto:${profile.email}`}>
                  <Mail size={15} aria-hidden="true" />
                  <span>Email directly</span>
                </a>
              </li>
            </ul>
          </div>

          <form className="editorial-form" onSubmit={handleSubmit} noValidate>
            <div className="form-row-two">
              <label className="line-field">
                <span>Name</span>
                <input
                  type="text"
                  name="name"
                  autoComplete="name"
                  placeholder="Your name"
                  value={values.name}
                  onChange={handleChange("name")}
                  aria-invalid={Boolean(errors.name)}
                />
                {errors.name ? (
                  <span className="error" role="alert">
                    {errors.name}
                  </span>
                ) : null}
              </label>

              <label className="line-field">
                <span>Email</span>
                <input
                  type="email"
                  name="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  value={values.email}
                  onChange={handleChange("email")}
                  aria-invalid={Boolean(errors.email)}
                />
                {errors.email ? (
                  <span className="error" role="alert">
                    {errors.email}
                  </span>
                ) : null}
              </label>
            </div>

            <label className="line-field">
              <span>Subject</span>
              <input
                type="text"
                name="subject"
                placeholder="Java Full-Stack Opportunity"
                value={values.subject}
                onChange={handleChange("subject")}
                aria-invalid={Boolean(errors.subject)}
              />
              {errors.subject ? (
                <span className="error" role="alert">
                  {errors.subject}
                </span>
              ) : null}
            </label>

            <label className="line-field">
              <span>Message</span>
              <textarea
                name="message"
                placeholder="Share a brief note about the role or team..."
                value={values.message}
                onChange={handleChange("message")}
                aria-invalid={Boolean(errors.message)}
              />
              {errors.message ? (
                <span className="error" role="alert">
                  {errors.message}
                </span>
              ) : null}
            </label>

            <div className="form-footer-row">
              <button className="btn-champagne" type="submit">
                <Send size={15} aria-hidden="true" />
                Send Message
              </button>
            </div>

            {/* {submitted ? (
              <p className="success" role="status">
                Message validated. Since this static site has no backend server, please also email{" "}
                <a href={`mailto:${profile.email}`} style={{ textDecoration: "underline" }}>
                  {profile.email}
                </a>
                .
              </p>
            ) : (
              <p className="form-note">
                Frontend validation active; actual form delivery requires a configured email/backend
                service.
              </p>
            )} */}
          </form>
        </motion.div>
      </div>
    </section>
  );
}
