"use client";

import { useEffect, useState } from "react";

export default function HeroSection() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Trigger entrance animation
    const timer = setTimeout(() => setIsVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const scrollDown = () => {
    window.scrollTo({
      top: window.innerHeight,
      behavior: "smooth",
    });
  };

  return (
    <section className="hero-section" id="hero-section">
      {/* Background - Video or Image */}
      <div className="hero-bg" id="hero-bg">
        {/* 
          Video background placeholder — replace the <img> with a <video> tag 
          when the actual video file is provided:
          
          <video autoPlay muted loop playsInline className="hero-bg-media">
            <source src="/hero-video.mp4" type="video/mp4" />
          </video>
        */}
        <video
          src="/hero.mp4"
          autoPlay
          muted
          loop
          playsInline
          className="hero-bg-media blur-[10px] scale-[1.02]"
          aria-hidden="true"
        />
        {/* Subtle overlay for text readability */}
        <div className="hero-overlay" />
      </div>

      {/* Content */}
      <div className={`hero-content ${isVisible ? "visible" : ""}`} id="hero-content">
        <h1 className="hero-title" id="hero-title">
          Alleline&rsquo;s
          <br />
          XR Design
          <br />
          Portfolio
        </h1>
      </div>

      {/* Scroll Down Button */}
      <button
        className={`scroll-down-btn ${isVisible ? "visible" : ""}`}
        id="scroll-down-btn"
        onClick={scrollDown}
        aria-label="Scroll down to content"
      >
        <svg
          width="48"
          height="48"
          viewBox="0 0 48 48"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <circle
            cx="24"
            cy="24"
            r="22"
            stroke="white"
            strokeWidth="2"
            fill="none"
          />
          <path
            d="M16 25L24 33L32 25"
            stroke="white"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M24 15V31"
            stroke="white"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        </svg>
      </button>
    </section>
  );
}
