"use client";

import { useState, useEffect } from "react";
import { Moon, Sun, Figma, Linkedin, Twitter } from "lucide-react";
import PageLoader from "../components/PageLoader";

export default function Portfolio() {
  const [isDark, setIsDark] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const [showLoader, setShowLoader] = useState(true);

  useEffect(() => {
    setMounted(true);
    const isDarkMode = localStorage.getItem("darkMode") === "true";
    setIsDark(isDarkMode);
    if (isDarkMode) {
      document.documentElement.classList.add("dark");
    }
  }, []);

  const handleLoadComplete = () => {
    setShowLoader(false);
    setIsLoaded(true);
  };

  const toggleDarkMode = () => {
    const newDarkMode = !isDark;
    setIsDark(newDarkMode);
    localStorage.setItem("darkMode", String(newDarkMode));
    if (newDarkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  };

  if (!mounted) return null;

  return (
    <>
      {showLoader && <PageLoader onLoadComplete={handleLoadComplete} />}
      <div
        className={`min-h-screen bg-background text-foreground transition-colors duration-300 ${
          showLoader ? "overflow-hidden" : ""
        }`}
      >
        {/* Floating Sidebar */}
        <div
          className={`fixed right-6 bottom-6 flex flex-col gap-4 z-50 transition-all duration-700 ${
            isLoaded ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8"
          }`}
        >
          {/* Social Icons */}
          <div className="flex flex-col gap-3 bg-card border border-border rounded-full p-4 shadow-lg backdrop-blur-sm hover:shadow-xl transition-shadow duration-300">
            <a
              href="https://www.linkedin.com/in/harsh-vaghela-281024254?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-full hover:bg-accent hover:text-accent-foreground transition-all duration-300 transform hover:scale-110"
              aria-label="LinkedIn"
            >
              <Linkedin size={20} fill="currentColor" />
            </a>
            <a
              href="https://x.com/HarshVaghela25?t=etmoPvgR615sLb2QuRFsNw&s=09"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-full hover:bg-accent hover:text-accent-foreground transition-all duration-300 transform hover:scale-110"
              aria-label="Twitter"
            >
              <Twitter size={20} fill="currentColor" />
            </a>
            <button
              onClick={toggleDarkMode}
              className="p-2 rounded-full hover:bg-accent hover:text-accent-foreground transition-all duration-300 transform border-t border-border pt-3 mt-1"
              aria-label="Toggle dark mode"
            >
              {isDark ? <Sun size={20} /> : <Moon size={20} />}
            </button>
          </div>
        </div>

        {/* Main Content */}
        <main className="max-w-2xl mx-auto px-6 py-12 md:py-20">
          {/* Hero Section */}
          <section
            className={`mb-16 md:mb-24 transition-all duration-700 ${
              isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <div className="space-y-6">
              <div>
                <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-2">
                  Harsh Vaghela
                </h1>
                <p className="text-lg text-muted-foreground">UI/UX Designer</p>
              </div>
              <p className="text-base md:text-lg text-muted-foreground leading-relaxed max-w-xl">
                I craft beautiful, minimal digital experiences that blend
                thoughtful design with clean code. Passionate about creating
                interfaces that are both elegant and functional.
              </p>
            </div>
          </section>

          {/* About Section */}
          <section
            className={`mb-16 md:mb-24 transition-all duration-700 delay-100 ${
              isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <h2 className="text-2xl font-semibold mb-6 tracking-tight">
              About
            </h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                I’m Harsh Vaghela, a UI/UX Designer passionate about crafting
                intuitive and visually refined digital experiences. I focus on
                creating designs that balance aesthetics with usability turning
                complex ideas into simple, meaningful interactions that users
                love.
              </p>
            </div>
          </section>

          {/* Skills Section */}
          <section
            className={`mb-16 md:mb-24 transition-all duration-700 delay-200 ${
              isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <h2 className="text-2xl font-semibold mb-6 tracking-tight">
              Skills
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {[
                "HTML",
                "CSS",
                "JavaScript",
                "Figma",
                "Bootstrap",
                "Notion",
                "Arc",
                "Webflow",
              ].map((skill, index) => (
                <div
                  key={skill}
                  className={`px-4 py-3 bg-card border border-border rounded-lg text-center hover:bg-accent hover:text-accent-foreground transition-all duration-300 transform hover:scale-105 ${
                    isLoaded ? "opacity-100 scale-100" : "opacity-0 scale-95"
                  }`}
                  style={{
                    transitionDelay: isLoaded ? `${300 + index * 50}ms` : "0ms",
                  }}
                >
                  <span className="text-sm font-medium">{skill}</span>
                </div>
              ))}
            </div>
          </section>

          {/* Services Section */}
          <section
            className={`mb-16 md:mb-24 transition-all duration-700 delay-300 ${
              isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <h2 className="text-2xl font-semibold mb-6 tracking-tight">
              Services
            </h2>
            <div className="grid gap-6 md:grid-cols-1">
              {[
                {
                  title: "Mobile Design",
                  description:
                    "Creating intuitive and engaging mobile experiences that work seamlessly across all devices and platforms.",
                },
                {
                  title: "Web Design",
                  description:
                    "Designing beautiful, responsive websites that combine aesthetic appeal with optimal user experience.",
                },
                {
                  title: "Design System",
                  description:
                    "Building comprehensive design systems that ensure consistency and scalability across all digital products.",
                },
              ].map((service, index) => (
                <div
                  key={service.title}
                  className={`p-6 bg-card border border-border rounded-lg hover:bg-accent/5 transition-all duration-300 transform hover:scale-[1.02] ${
                    isLoaded
                      ? "opacity-100 translate-y-0"
                      : "opacity-0 translate-y-8"
                  }`}
                  style={{
                    transitionDelay: isLoaded
                      ? `${400 + index * 100}ms`
                      : "0ms",
                  }}
                >
                  <h3 className="text-lg font-semibold mb-3">
                    {service.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {service.description}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Experience Section */}
          <section
            className={`mb-16 md:mb-24 transition-all duration-700 delay-400 ${
              isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <h2 className="text-2xl font-semibold mb-6 tracking-tight">
              Experience
            </h2>
            <div className="space-y-8">
              <div className="pb-8 border-b border-border">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-2">
                  <h3 className="text-lg font-semibold">UI UX Designer</h3>
                  <span className="text-sm text-muted-foreground mt-1 md:mt-0">
                    2025 - Present
                  </span>
                </div>
                <p className="text-sm text-accent mb-4">Code theorem</p>
                <div className="space-y-3 text-muted-foreground leading-relaxed">
                  <p>
                    At Codetheore, I collaborate with a team of designers and
                    developers to craft modern, user-focused digital
                    experiences. My work spans UI/UX design, brand identity, and
                    interactive prototypes, helping clients turn ideas into
                    impactful products.
                  </p>
                  <a
                    href="https://codetheorem.co"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center px-4 py-2 text-sm bg-primary text-primary-foreground rounded-lg hover:opacity-90 transition-opacity duration-300 font-medium w-fit mt-4"
                  >
                    Visit Website
                  </a>
                </div>
              </div>
            </div>
          </section>

          {/* Work Section */}
          <section
            className={`mb-16 md:mb-24 transition-all duration-700 delay-500 ${
              isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <h2 className="text-2xl font-semibold mb-6 tracking-tight">
              Selected Work
            </h2>
            <div className="space-y-8">
              {[
                {
                  title: "LUVO Ring Website",
                  description:
                    "A smart ring website showcasing innovative wearable technology with sleek design and intuitive user experience.",
                  tags: ["Web Design", "UI/UX", "Smart Tech"],
                },
                {
                  title: "Adventure Pro",
                  description:
                    "A backpack website designed for travelers, featuring product showcases and adventure-focused branding.",
                  tags: ["E-commerce", "Travel", "Product Design"],
                },
                {
                  title: "Danish Wellness",
                  description:
                    "A wellness product website promoting health and lifestyle products with clean, modern aesthetics.",
                  tags: ["Wellness", "Product Design", "Branding"],
                },
                {
                  title: "NCT Care",
                  description:
                    "A mobile application designed for truck management and logistics, providing comprehensive fleet solutions.",
                  tags: ["Mobile App", "Logistics", "UI/UX"],
                },
                {
                  title: "NFC Fitness",
                  description:
                    "A Progressive Web Application (PWA) for fitness enthusiasts with modern web technologies and responsive design.",
                  tags: ["PWA", "Fitness", "Web App"],
                },
                {
                  title: "Khanbhan Board Design",
                  description:
                    "Creative board design project showcasing visual design skills and brand identity development.",
                  tags: ["Visual Design", "Branding", "Creative"],
                },
                {
                  title: "Time Tracker Dashboard",
                  description:
                    "A comprehensive dashboard for time management and productivity tracking with intuitive data visualization.",
                  tags: ["Dashboard", "Productivity", "Data Viz"],
                },
                {
                  title: "Crypto App",
                  description:
                    "Cryptocurrency application with real-time data, trading features, and modern financial interface design.",
                  tags: ["Fintech", "Mobile App", "Crypto"],
                },
                {
                  title: "Co-Working Application",
                  description:
                    "A collaborative workspace application facilitating remote work and team communication with seamless UX.",
                  tags: ["Collaboration", "Workspace", "SaaS"],
                },
                {
                  title: "Ecommerce Landing Page",
                  description:
                    "High-converting landing page design for e-commerce with optimized user flow and conversion-focused elements.",
                  tags: ["E-commerce", "Landing Page", "Conversion"],
                },
              ].map((project, index) => (
                <div
                  key={index}
                  className="pb-8 border-b border-border last:border-b-0 hover:opacity-70 transition-opacity duration-300 cursor-pointer"
                >
                  <h3 className="text-lg font-semibold mb-2">
                    {project.title}
                  </h3>
                  <p className="text-muted-foreground mb-4">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs px-3 py-1 rounded-full bg-accent text-accent-foreground"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Contact Section */}
          <section
            className={`mb-12 transition-all duration-700 delay-600 ${
              isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <h2 className="text-2xl font-semibold mb-6 tracking-tight text-center">
              Get in Touch
            </h2>
            <p className="text-muted-foreground mb-6 text-center">
              Have a project in mind? Let's create something amazing together.
            </p>
          </section>

          {/* Footer */}
          <footer
            className={`pt-12 border-t border-border text-center text-sm text-muted-foreground transition-all duration-700 delay-700 ${
              isLoaded ? "opacity-100" : "opacity-0"
            }`}
          >
            <div className="space-y-4">
              <a
                href="https://x.com/HarshVaghela25?t=etmoPvgR615sLb2QuRFsNw&s=09"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block text-primary hover:text-primary/80 transition-colors duration-300 font-medium"
              >
                Let's meet in Twitter
              </a>
              <p>© 2025 Harsh Vaghela. All rights reserved.</p>
            </div>
          </footer>
        </main>
      </div>
    </>
  );
}
