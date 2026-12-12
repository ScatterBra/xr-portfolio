"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

type ProjectSectionProps = {
  id: string;
  title: string;
  description: string;
  // Omit until the project has a video; a dark gradient fills in meanwhile
  videoSrc?: string;
  playbackRate?: number;
  // Gaussian blur radius in px for the background video (hero uses 10)
  blur?: number;
  // Content of the slide-in "Learn More" panel; omit until the project has one
  details?: ReactNode;
  // Turn off on the last section, where there is nothing further to scroll to
  showScrollDown?: boolean;
};

export default function ProjectSection({ id, title, description, videoSrc, playbackRate = 1, blur = 0, details, showScrollDown = true }: ProjectSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [isDetailsOpen, setIsDetailsOpen] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    // defaultPlaybackRate survives the reset that happens when the video reloads
    video.defaultPlaybackRate = playbackRate;
    video.playbackRate = playbackRate;
  }, [playbackRate]);

  // Lock vertical scroll when details overlay is open
  useEffect(() => {
    if (isDetailsOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isDetailsOpen]);

  const scrollDown = () => {
    window.scrollTo({
      top: window.scrollY + window.innerHeight,
      behavior: "smooth",
    });
  };

  return (
    <section className="hero-section" id={id} ref={sectionRef}>
      {/* Background - Video Placeholder */}
      <div className="hero-bg" id={`${id}-bg`}>
        {videoSrc ? (
          <video
            ref={videoRef}
            src={videoSrc}
            autoPlay
            muted
            loop
            playsInline
            className="hero-bg-media"
            // Slight scale-up hides the soft transparent edge the blur creates
            style={blur > 0 ? { filter: `blur(${blur}px)`, scale: "1.02" } : undefined}
            aria-hidden="true"
          />
        ) : (
          <div className="hero-bg-media bg-[radial-gradient(ellipse_at_70%_30%,#3a3a3a_0%,#141414_60%,#0a0a0a_100%)]" aria-hidden="true" />
        )}
        <div className="hero-overlay" />
      </div>

      {/* Content */}
      <div className={`project-content ${isVisible ? "visible" : ""}`} id={`${id}-content`}>
        <h1 className="project-title" id={`${id}-title`}>
          {title}
        </h1>
        <p className="project-desc" id={`${id}-desc`}>
          {description}
        </p>
        <button className="project-btn" id={`${id}-btn`} onClick={() => details && setIsDetailsOpen(true)}>
          Learn More
        </button>
      </div>

      {/* Scroll Down Button */}
      {showScrollDown && (
      <button
        className={`scroll-down-btn ${isVisible ? "visible" : ""}`}
        id={`${id}-scroll-down-btn`}
        onClick={scrollDown}
        aria-label="Scroll down to next content"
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
      )}

      {/* Slide-in Interface */}
      {details && (
        <div
          className={`fixed inset-0 z-[200] bg-[#FEF9E7] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] flex flex-col ${isDetailsOpen ? "translate-x-0" : "translate-x-full"
            }`}
          aria-hidden={!isDetailsOpen}
        >
          <div className="p-8 md:p-12 shrink-0">
            <button
              onClick={() => setIsDetailsOpen(false)}
              className="group inline-flex transition-transform hover:-translate-x-2"
              aria-label={`Go back to ${title}`}
            >
              <svg
                width="48"
                height="48"
                viewBox="0 0 48 48"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="rotate-90 drop-shadow-sm"
              >
                <circle
                  cx="24"
                  cy="24"
                  r="22"
                  stroke="black"
                  strokeWidth="2"
                  fill="none"
                />
                <path
                  d="M16 25L24 33L32 25"
                  stroke="black"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M24 15V31"
                  stroke="black"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
              </svg>
            </button>
          </div>

          {details}
        </div>
      )}
    </section>
  );
}
