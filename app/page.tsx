import {
  Github,
  Instagram,
  Linkedin,
  Mail,
  Send,
  ArrowDown,
  Download,
} from "lucide-react";
import Link from "next/link";
import { portfolio } from "@/data/portfolio";
import AboutMe from "./components/about-me";
import CallMe from "./components/call-me";
import ContactForm from "./components/contact-form";
import ExperienceTimeline from "./components/experience-timeline";
import Navbar from "./components/navbar";
import PortfolioEffects from "./components/portfolio-effects";
import ProfileImage from "./components/profile-Image";
import ProjectGallery from "./components/project-gallery";
import Reveal from "./components/reveal";
import TechStack from "./components/tech-stack";
import TypingAnimation from "./components/typing-animation";

const socialLinks = [
  { label: "GitHub", href: portfolio.socials.github, icon: Github },
  {
    label: "LinkedIn",
    href: portfolio.socials.linkedin,
    icon: Linkedin,
  },
  {
    label: "Instagram",
    href: portfolio.socials.instagram,
    icon: Instagram,
  },
  {
    label: "Telegram",
    href: `https://t.me/${portfolio.socials.telegramUsername}`,
    icon: Send,
  },
  {
    label: "Email",
    href: `mailto:${portfolio.contact.email}`,
    icon: Mail,
  },
];

const [firstName, ...lastName] = portfolio.identity.name.split(" ");
const frontendSkills =
  portfolio.skills.find((group) => group.category === "Frontend")?.items ?? [];
const backendSkills =
  portfolio.skills.find((group) => group.category === "Backend")?.items ?? [];

export default function Page() {
  return (
    <div className="portfolio-shell min-h-screen">
      <PortfolioEffects />
      <Navbar />

      <main>
        <section id="home" className="hero-section scroll-mt-24">
          <div className="site-container hero-grid">
            <Reveal className="hero-copy">
              <h1 className="hero-title">
                Hi, I&apos;m
                <br />
                {firstName} <em>{lastName.join(" ")}</em>
              </h1>
              <p className="role-line">
                <span className="role-prefix">&gt;</span> <TypingAnimation />
              </p>
              <p className="hero-lead">{portfolio.identity.summary}</p>
              <div className="hero-actions">
                <Link
                  className="portfolio-button portfolio-button-primary"
                  href={portfolio.resumePath}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Download aria-hidden="true" />
                  View Resume
                </Link>
                <Link
                  className="portfolio-button portfolio-button-ghost"
                  href="#projects"
                >
                  View Projects <ArrowDown aria-hidden="true" />
                </Link>
              </div>
              <div className="social-links" aria-label="Social profiles">
                {socialLinks.map(({ label, href, icon: Icon }) => (
                  <Link
                    key={label}
                    href={href}
                    target={href.startsWith("mailto:") ? undefined : "_blank"}
                    rel={
                      href.startsWith("mailto:")
                        ? undefined
                        : "noopener noreferrer"
                    }
                    aria-label={label}
                  >
                    <Icon aria-hidden="true" />
                  </Link>
                ))}
              </div>
            </Reveal>

            <Reveal className="hero-portrait">
              <div className="portrait-wrap">
                <div className="ethiopian-stripe" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                </div>
                <div className="portrait-frame">
                  <ProfileImage />
                </div>
                {frontendSkills.length > 0 && (
                  <span className="tech-chip chip-top">
                    {frontendSkills.slice(0, 2).join(" · ")}
                  </span>
                )}
                {backendSkills.length > 0 && (
                  <span className="tech-chip chip-right">
                    {backendSkills.slice(0, 2).join(" · ")}
                  </span>
                )}
                {backendSkills.length > 2 && (
                  <span className="tech-chip chip-left">
                    {backendSkills.slice(2, 4).join(" · ")}
                  </span>
                )}
              </div>
            </Reveal>
          </div>
        </section>

        <AboutMe />
        <ExperienceTimeline />

        <section id="projects" className="portfolio-section scroll-mt-24">
          <div className="site-container">
            <div className="section-heading">
              <p className="eyebrow">Selected work</p>
              <h2>Projects</h2>
              <p className="section-subtitle">
                A selection of applications and websites I&apos;ve built.
              </p>
            </div>
            <ProjectGallery />
          </div>
        </section>

        <section
          id="skills"
          className="portfolio-section section-alt scroll-mt-24"
        >
          <div className="site-container">
            <div className="section-heading">
              <p className="eyebrow">Toolbox</p>
              <h2>Technical skills</h2>
              <p className="section-subtitle">
                Technologies I use to design, build, and ship software.
              </p>
            </div>
            <TechStack />
          </div>
        </section>

        {/* <section id="education" className="portfolio-section scroll-mt-24">
          <div className="site-container">
            <div className="section-heading">
              <p className="eyebrow">Education</p>
              <h2>Academic background</h2>
            </div>
            <Reveal className="education-card">
              <div className="education-icon" aria-hidden="true">
                🎓
              </div>
              <div>
                <p className="education-degree">
                  {portfolio.identity.education.degree}
                </p>
                <h3>{portfolio.identity.education.field}</h3>
                <p className="education-school">
                  {portfolio.identity.education.institution}
                </p>
                <p className="education-detail">
                  {portfolio.identity.education.durationYears} years of
                  academic and practical training.{" "}
                  {portfolio.identity.education.details}
                </p>
              </div>
              <span className="education-duration">
                {portfolio.identity.education.durationYears} years
              </span>
            </Reveal>
          </div>
        </section> */}

        <section
          id="contact"
          className="portfolio-section contact-section scroll-mt-24"
        >
          <div className="site-container">
            <div className="section-heading">
              <p className="eyebrow">Contact</p>
              <h2>Let&apos;s build something together.</h2>
            </div>
            <div className="contact-layout">
              <Reveal className="contact-copy">
                <p className="section-subtitle">
                  Have a project, job opportunity, or technical inquiry? Get in
                  touch through the form or one of my profiles.
                </p>
                <div className="contact-methods">
                  <a href={`mailto:${portfolio.contact.email}`}>
                    <Mail aria-hidden="true" />
                    <span>
                      <small>Email</small>
                      {portfolio.contact.email}
                    </span>
                  </a>
                  <a
                    href={`https://t.me/${portfolio.socials.telegramUsername}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Send aria-hidden="true" />
                    <span>
                      <small>Telegram</small>@
                      {portfolio.socials.telegramUsername}
                    </span>
                  </a>
                  <a
                    href={portfolio.socials.github}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Github aria-hidden="true" />
                    <span>
                      <small>GitHub</small>
                      {portfolio.socials.github.split("/").pop()}
                    </span>
                  </a>
                  <a
                    href={portfolio.socials.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Linkedin aria-hidden="true" />
                    <span>
                      <small>LinkedIn</small>Connect with me
                    </span>
                  </a>
                </div>
              </Reveal>
              <ContactForm />
            </div>
          </div>
        </section>

        <CallMe />
      </main>

      <footer className="portfolio-footer">
        <div className="site-container footer-inner">
          <span>
            © {new Date().getFullYear()} {portfolio.identity.name}.
          </span>
          <span className="footer-note">
            Built with care in {portfolio.identity.country}
          </span>
        </div>
      </footer>
    </div>
  );
}
