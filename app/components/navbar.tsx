"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ThemeToggle } from "@/components/theme-toggle";
import { portfolio } from "@/data/portfolio";

const navigation = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const updateNavigation = () => {
      setIsScrolled(window.scrollY > 20);
      let current = "";
      for (const { href } of navigation) {
        const section = document.querySelector<HTMLElement>(href);
        if (section && section.getBoundingClientRect().top <= 150) {
          current = href;
        }
      }
      setActiveSection(current);
    };

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };

    window.addEventListener("scroll", updateNavigation, { passive: true });
    window.addEventListener("keydown", closeOnEscape);
    updateNavigation();
    return () => {
      window.removeEventListener("scroll", updateNavigation);
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, []);

  const closeMenu = () => setIsOpen(false);

  return (
    <header className={`portfolio-nav ${isScrolled ? "nav-scrolled" : ""}`}>
      <div className="site-container nav-inner">
        <Link className="brand" href="#home" onClick={closeMenu}>
          <span className="brand-mark">
            {portfolio.identity.name.charAt(0)}
          </span>
          <span>
            {portfolio.identity.name.split(" ")[0]}
            <span className="brand-period">.</span>
          </span>
        </Link>

        <nav
          id="primary-navigation"
          className={`nav-links ${isOpen ? "nav-links-open" : ""}`}
          aria-label="Primary navigation"
        >
          {navigation.map(({ label, href }) => (
            <Link
              key={href}
              href={href}
              className={activeSection === href ? "nav-link-active" : ""}
              aria-current={activeSection === href ? "location" : undefined}
              onClick={closeMenu}
            >
              {label}
            </Link>
          ))}
        </nav>

        <div className="nav-actions">
          <ThemeToggle />
          <button
            type="button"
            className="icon-button mobile-menu-button"
            onClick={() => setIsOpen((open) => !open)}
            aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={isOpen}
            aria-controls="primary-navigation"
          >
            {isOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
        </div>
      </div>
    </header>
  );
}
