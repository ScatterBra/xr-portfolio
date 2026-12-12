"use client";

import { useEffect, useState } from "react";

export default function ResumeSection() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );
    const el = document.getElementById("resume");
    if (el) observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="resume"
      className={`relative w-full bg-[#FEF9E7] transition-all duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] ${isVisible ? "opacity-100" : "opacity-0 translate-y-12"}`}
    >
      <div className="max-w-[1440px] mx-auto w-full flex flex-col md:flex-row relative">

        {/* Left: Identity */}
        <div className="w-full md:w-1/2 flex flex-col px-8 md:px-16 lg:px-24 py-16 md:py-32">
          <div className="w-full max-w-sm mx-auto md:mx-0">
            <div className="mb-8">
              <h2 className="text-4xl md:text-5xl lg:text-5xl xl:text-6xl font-light tracking-tighter text-black uppercase leading-tight mb-2" style={{ fontFamily: "var(--font-jetbrains)" }}>
                Alleline He
              </h2>
              <p className="text-black/50 text-sm md:text-base mb-6" style={{ fontFamily: "var(--font-jetbrains)" }}>
                Rundong He / R-wun-dong Huh /
              </p>
              <div className="flex flex-col gap-2 text-black/80 text-sm md:text-base" style={{ fontFamily: "var(--font-jetbrains)" }}>
                <a href="mailto:rundong9@illinois.edu" className="hover:opacity-60 transition-opacity">rundong9@illinois.edu</a>
                <a href="mailto:rundonghe168@gmail.com" className="hover:opacity-60 transition-opacity">rundonghe168@gmail.com</a>
              </div>
            </div>
            <div className="relative w-full aspect-[4/5] overflow-hidden rounded-2xl shadow-xl">
              <img
                src="/rundong.JPG"
                alt="Portrait of Alleline He"
                className="absolute inset-0 w-full h-full object-cover"
              />
            </div>

          </div>
        </div>

        {/* Right: Scrolling Content */}
        <div className="w-full md:w-1/2 px-8 md:pr-16 lg:pr-24 py-8 md:py-32 flex flex-col pb-32">

          {/* Section: Education */}
          <div className="mb-24">
            <div className="flex items-center gap-4 mb-12">
              <h3 className="text-2xl md:text-3xl text-black font-light tracking-tight uppercase" style={{ fontFamily: "var(--font-jetbrains)" }}>Education</h3>
              <div className="h-[1px] flex-1 bg-black/20"></div>
            </div>

            <div className="flex flex-col gap-12">
              <div className="group">
                <p className="text-black/50 text-sm mb-2" style={{ fontFamily: "var(--font-jetbrains)" }}>2026 &mdash; Present</p>
                <h4 className="text-xl md:text-2xl text-black font-medium mb-1 leading-tight" style={{ fontFamily: "var(--font-jetbrains)" }}>University of Illinois Urbana-Champaign</h4>
                <p className="text-black/60 mb-1" style={{ fontFamily: "var(--font-serif)" }}>Master of Computer Science</p>
                <p className="text-black/60 mb-1" style={{ fontFamily: "var(--font-serif)" }}>Immersive Computing | Computer Graphics Track</p>
                <p className="text-black/60 mb-4" style={{ fontFamily: "var(--font-serif)" }}>Minor in Game Study & Design</p>
                <p className="text-black/80 leading-relaxed max-w-xl" style={{ fontFamily: "var(--font-serif)" }}>
                  Focused on computer graphics, computer vision, human-computer interaction, and comprehensive game development.
                </p>
              </div>

              <div className="group">
                <p className="text-black/50 text-sm mb-2" style={{ fontFamily: "var(--font-jetbrains)" }}>2024 &mdash; 2026</p>
                <h4 className="text-xl md:text-2xl text-black font-medium mb-1 leading-tight" style={{ fontFamily: "var(--font-jetbrains)" }}>Stony Brook University</h4>
                <p className="text-black/60 mb-4" style={{ fontFamily: "var(--font-serif)" }}>Bachelor of Science in Information Science</p>
                <p className="text-black/80 leading-relaxed max-w-xl" style={{ fontFamily: "var(--font-serif)" }}>
                  Graduated with <span className="font-medium">magna cum laude</span>, focusing on data science and statistics. Engaged in thesis research on machine learning and its applications.
                </p>
              </div>
            </div>
          </div>

          {/* Section: Skills */}
          <div>
            <div className="flex items-center gap-4 mb-12">
              <h3 className="text-2xl md:text-3xl text-black font-light tracking-tight uppercase" style={{ fontFamily: "var(--font-jetbrains)" }}>Skills</h3>
              <div className="h-[1px] flex-1 bg-black/20"></div>
            </div>

            <div className="flex flex-col gap-8">

              <div className="group border-t border-black/10 pt-6">
                <h4 className="text-sm md:text-base text-black font-medium mb-4 uppercase tracking-widest" style={{ fontFamily: "var(--font-jetbrains)" }}>Engineering</h4>
                <div className="flex flex-wrap gap-3">
                  {['C++', 'Python', 'DirectX', 'OpenGL'].map(skill => (
                    <span key={skill} className="px-4 py-2 rounded-full border border-black/20 text-black/80 text-sm hover:bg-black hover:text-[#FEF9E7] transition-colors duration-300 cursor-default" style={{ fontFamily: "var(--font-jetbrains)" }}>
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="group border-t border-black/10 pt-6">
                <h4 className="text-sm md:text-base text-black font-medium mb-4 uppercase tracking-widest" style={{ fontFamily: "var(--font-jetbrains)" }}>Design Tooling</h4>
                <div className="flex flex-wrap gap-3">
                  {['Blender', 'Unreal Engine', 'Unity'].map(skill => (
                    <span key={skill} className="px-4 py-2 rounded-full border border-black/20 text-black/80 text-sm hover:bg-black hover:text-[#FEF9E7] transition-colors duration-300 cursor-default" style={{ fontFamily: "var(--font-jetbrains)" }}>
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
