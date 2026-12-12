"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useEffect } from "react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isCollapsed, setIsCollapsed] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY >= window.innerHeight - 50) {
        setIsCollapsed(true);
      } else {
        setIsCollapsed(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    setMenuOpen(false);
    const targetElement = document.getElementById(targetId);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: "smooth" });
      window.history.pushState(null, "", `#${targetId}`);
    }
  };

  return (
    <nav className={`navbar ${isCollapsed ? "collapsed" : ""}`} id="main-navbar">
      <div className="navbar-inner">
        {/* Logo */}
        <Link href="/" className="navbar-logo" id="navbar-logo">
          <Image
            src="/logo-icon.svg"
            alt="Boring Inc. Logo"
            width={48}
            height={48}
            priority
            className="logo-image"
          />
        </Link>

        {/* Desktop Navigation Links */}
        <ul className="navbar-links" id="navbar-links-desktop">
          <li>
            <a href="#project-section" className="navbar-link" id="nav-projects" onClick={(e) => handleNavClick(e, "project-section")}>
              Projects
            </a>
          </li>
          <li>
            <a href="#resume" className="navbar-link" id="nav-resume" onClick={(e) => handleNavClick(e, "resume")}>
              Resume
            </a>
          </li>

        </ul>

        {/* Mobile Menu Toggle */}
        <button
          className="navbar-toggle"
          id="navbar-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation menu"
        >
          <span className={`hamburger ${menuOpen ? "open" : ""}`}>
            <span></span>
            <span></span>
            <span></span>
          </span>
        </button>
      </div>

      {/* Mobile Navigation */}
      <div className={`navbar-mobile ${menuOpen ? "active" : ""}`} id="navbar-mobile">
        <ul>
          <li>
            <a
              href="#project-section"
              className="navbar-link"
              onClick={(e) => handleNavClick(e, "project-section")}
            >
              Projects
            </a>
          </li>
          <li>
            <a
              href="#resume"
              className="navbar-link"
              onClick={(e) => handleNavClick(e, "resume")}
            >
              Resume
            </a>
          </li>

        </ul>
      </div>
    </nav>
  );
}
