"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, CheckCircle, Download, Mail, Menu, Moon, Send, Sun, X } from "lucide-react";

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [projectFilter, setProjectFilter] = useState("All");
  const [contactStatus, setContactStatus] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const savedTheme = window.localStorage.getItem("theme");
    const preferredTheme = savedTheme || (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
    document.documentElement.setAttribute("data-theme", preferredTheme);
    document.documentElement.classList.add("has-js");

    const revealElements = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      revealElements.forEach((element) => element.classList.add("active"));
      return () => document.documentElement.classList.remove("has-js");
    }

    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("active");
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -80px 0px" },
    );
    revealElements.forEach((element) => revealObserver.observe(element));

    return () => {
      revealObserver.disconnect();
      document.documentElement.classList.remove("has-js");
    };
  }, []);

  const toggleTheme = () => {
    const currentTheme = document.documentElement.getAttribute("data-theme");
    const newTheme = currentTheme === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", newTheme);
    window.localStorage.setItem("theme", newTheme);
  };

  const navigationLinks = [
    { label: "About", href: "#about" },
    { label: "Education", href: "#education" },
    { label: "Skills", href: "#skills" },
    { label: "Projects", href: "#projects" },
    { label: "Coursework", href: "#experience" },
    { label: "Resume", href: "/resume" },
  ];

  const projects = [
    {
      tag: "Final Semester",
      title: "Project & Seminar",
      category: "Design",
      desc: "Completed a final-semester project and seminar as part of the Mechanical Engineering diploma at Aligarh Muslim University. Earned an A grade.",
    },
    {
      tag: "Coursework",
      title: "Automobile Engineering",
      category: "Automotive",
      desc: "Studied automotive engineering topics as part of the diploma curriculum, building a foundation in vehicle systems and their mechanical principles.",
    },
    {
      tag: "Coursework",
      title: "Hydraulics & Pneumatics Systems",
      category: "Fluid Power",
      desc: "Built foundational knowledge of fluid-power systems and their role in operating industrial machinery through mechanical engineering coursework.",
    },
  ];

  const projectFilters = ["All", "Design", "Automotive", "Fluid Power"];

  const handleContactSubmit = async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    setContactStatus(null);
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      const result = await response.json();

      if (!response.ok) {
        setContactStatus({ type: "error", message: result.error || "Your message could not be sent." });
        return;
      }

      form.reset();
      setContactStatus({ type: "success", message: result.message });
    } catch {
      setContactStatus({
        type: "error",
        message: "We could not reach the server. Please email ali.abbas263210@gmail.com instead.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main id="main-content" className="min-h-screen">
      <a href="#main-content" className="skip-link">Skip to content</a>
      {/* Background Orbs */}
      <div className="fixed top-[-100px] right-[-100px] w-[400px] h-[400px] bg-[var(--primary-glow)] rounded-full blur-[80px] -z-10 opacity-50 pointer-events-none"></div>
      <div className="fixed bottom-[-100px] left-[-100px] w-[300px] h-[300px] bg-purple-500/15 rounded-full blur-[80px] -z-10 opacity-50 pointer-events-none"></div>

      {/* Navigation */}
      <nav aria-label="Main navigation" className="fixed top-0 w-full bg-[var(--nav-bg)] backdrop-blur-md border-b border-[var(--card-border)] z-50">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-4 flex justify-between items-center">
          <a href="#home" className="font-outfit text-2xl font-extrabold tracking-tight" aria-label="Ali Abbas home">
            Ali<span className="text-primary">Abbas</span>.
          </a>
          <div className="hidden md:flex gap-8 items-center">
            {navigationLinks.map((item) => (
              <a key={item.href} href={item.href} className="font-medium text-sm relative group">
                {item.label}
                <span className="absolute -bottom-1.5 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full"></span>
              </a>
            ))}
            <button type="button" onClick={toggleTheme} aria-label="Toggle color theme" className="theme-toggle w-10 h-10 rounded-full flex items-center justify-center glass hover:scale-110 transition-transform">
              <Sun className="theme-icon-sun" size={20} aria-hidden="true" />
              <Moon className="theme-icon-moon" size={20} aria-hidden="true" />
            </button>
          </div>
          <button
            type="button"
            className="mobile-menu-toggle md:hidden w-10 h-10 rounded-full flex items-center justify-center glass"
            onClick={() => setMobileMenuOpen((isOpen) => !isOpen)}
            aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
          >
            {mobileMenuOpen ? <X size={21} aria-hidden="true" /> : <Menu size={21} aria-hidden="true" />}
          </button>
        </div>
        {mobileMenuOpen && (
          <div id="mobile-navigation" className="md:hidden border-t border-[var(--card-border)] px-5 py-4">
            <div className="mx-auto max-w-[1200px] flex flex-col gap-1">
              {navigationLinks.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="rounded-lg px-3 py-2.5 font-medium hover:bg-[var(--primary-glow)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item.label}
                </a>
              ))}
              <button type="button" onClick={toggleTheme} className="theme-toggle mt-2 flex items-center gap-3 rounded-lg px-3 py-2.5 text-left font-medium hover:bg-[var(--primary-glow)]">
                <Sun className="theme-icon-sun" size={20} aria-hidden="true" />
                <Moon className="theme-icon-moon" size={20} aria-hidden="true" />
                Toggle color theme
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="max-w-[1200px] mx-auto px-5 sm:px-8 pt-28 md:pt-32 pb-16 min-h-screen flex items-center">
        <div className="flex flex-col-reverse md:flex-row items-center gap-12 md:gap-16 w-full">
          <div className="flex-1 text-center md:text-left reveal">
            <span className="inline-block px-4 py-1.5 bg-[var(--primary-glow)] text-primary rounded-full font-semibold text-sm mb-6 border border-primary">
              Hello, Welcome to my Portfolio
            </span>
            <h1 className="font-outfit text-5xl md:text-6xl font-extrabold mb-4 tracking-tighter">
              I&apos;m Ali Abbas.
            </h1>
            <h2 className="text-2xl text-[var(--text-muted)] font-normal mb-8">
              Mechanical Engineering Graduate
            </h2>
            <p className="text-[var(--text-muted)] text-lg mb-10 max-w-[550px] mx-auto md:mx-0">
              First Division Mechanical Engineering graduate from Aligarh Muslim University, with academic strengths in machine design, automobile engineering, and manufacturing.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <a href="/Ali_Abbas_Resume.pdf" download className="btn btn-primary">
                <Download size={18} className="mr-2" aria-hidden="true" /> Download Resume
              </a>
              <a href="#contact" className="btn btn-outline">
                <Mail size={18} className="mr-2" aria-hidden="true" /> Contact Me
              </a>
            </div>
          </div>
          <div className="flex-1 flex justify-center relative hero-glow reveal">
            <Image
              src="/PHOTO.jpeg"
              alt="Portrait of Ali Abbas"
              width={400}
              height={500}
              className="rounded-2xl border-4 border-[var(--card-bg)] shadow-2xl object-cover aspect-[4/5] transition-transform duration-500 hover:-translate-y-3"
              priority
              sizes="(max-width: 768px) 80vw, 400px"
            />
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="max-w-[1200px] mx-auto px-5 sm:px-8 py-16 md:py-24">
        <div className="text-center mb-16 reveal">
          <h2 className="font-outfit text-4xl font-extrabold mb-4 tracking-tight">About Me</h2>
          <div className="w-16 h-1 bg-primary mx-auto rounded-full"></div>
        </div>
        <div className="glass max-w-[900px] mx-auto text-center p-6 sm:p-12 rounded-2xl reveal hover:border-primary transition-colors duration-300">
          <p className="text-lg mb-4">I am a detail-oriented Mechanical Engineer who completed my Diploma in Engineering from the Faculty of Engineering & Technology at Aligarh Muslim University (AMU). My studies in mathematics and physical sciences led me to a strong interest in engineering.</p>
          <p className="text-lg mb-4">Throughout my academic journey, I developed a deep interest in Machine Design, Hydraulics & Pneumatics, and Automobile Engineering. My coursework provided me with extensive hands-on experience in workshop practices, manufacturing technologies, and automobile labs.</p>
          <p className="text-lg">I am highly motivated to apply my academic knowledge to real-world engineering challenges, whether in design, manufacturing, or automotive sectors.</p>
        </div>
      </section>

      {/* Education Section */}
      <section id="education" className="max-w-[1200px] mx-auto px-5 sm:px-8 py-16 md:py-24">
        <div className="text-center mb-16 reveal">
          <h2 className="font-outfit text-4xl font-extrabold mb-4 tracking-tight">Education</h2>
          <div className="w-16 h-1 bg-primary mx-auto rounded-full"></div>
        </div>

        <div className="relative max-w-[900px] mx-auto">
          {/* Timeline Line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-transparent via-[var(--text-muted)] to-transparent md:-translate-x-1/2"></div>

          {/* Item 1 */}
          <div className="relative flex flex-col md:flex-row w-full mb-12 reveal">
            <div className="md:w-1/2 md:pr-12 md:text-right pl-12 md:pl-0">
              <div className="glass p-8 rounded-2xl hover:border-primary transition-colors">
                <h3 className="font-outfit text-xl font-bold mb-1">Diploma in Mechanical Engineering</h3>
                <h4 className="text-primary font-medium mb-3">Aligarh Muslim University (AMU)</h4>
                <p className="text-sm text-[var(--text-muted)] mb-2">Completed: June 2023 | Final Semester: 2022-23</p>
                <p className="text-sm text-[var(--text-muted)] mb-4"><strong>Top Grades:</strong> Machine Design (A+), Automobile Engineering (A), Project & Seminar (A).</p>
                <div className="flex flex-wrap gap-2 justify-start md:justify-end">
                  <span className="bg-[var(--primary-glow)] text-primary px-3 py-1 rounded-full text-xs font-bold border border-primary">CGPA: 7.993 / 10</span>
                  <span className="bg-transparent text-primary px-3 py-1 rounded-full text-xs font-bold border border-primary">First Division</span>
                </div>
              </div>
            </div>
            {/* Timeline Dot */}
            <div className="absolute left-4 md:left-1/2 top-8 w-5 h-5 bg-[var(--bg-color)] border-4 border-primary rounded-full -translate-x-1/2 shadow-[0_0_10px_var(--primary-glow)]"></div>
            <div className="hidden md:block md:w-1/2"></div>
          </div>

          {/* Item 2 */}
          <div className="relative flex flex-col md:flex-row-reverse w-full reveal">
            <div className="w-full pl-12 md:w-1/2 md:pl-12 md:text-left">
              <div className="glass p-8 rounded-2xl hover:border-primary transition-colors">
                <h3 className="font-outfit text-xl font-bold mb-1">High School (Class 10)</h3>
                <h4 className="text-primary font-medium mb-3">Urban Public Inter College, Aligarh (UP Board)</h4>
                <p className="text-sm text-[var(--text-muted)] mb-2">Completed: June 2020 | Exam Held: February 2020</p>
                <p className="text-sm text-[var(--text-muted)] mb-4"><strong>Key Subjects:</strong> Mathematics (A2), Science (A2), English (A2), Drawing (B1).</p>
                <div className="flex flex-wrap gap-2">
                  <span className="bg-[var(--primary-glow)] text-primary px-3 py-1 rounded-full text-xs font-bold border border-primary">Grade: A2 in Core Subjects</span>
                </div>
              </div>
            </div>
            {/* Timeline Dot */}
            <div className="absolute left-4 md:left-1/2 top-8 w-5 h-5 bg-[var(--bg-color)] border-4 border-primary rounded-full -translate-x-1/2 shadow-[0_0_10px_var(--primary-glow)]"></div>
            <div className="hidden md:block md:w-1/2"></div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="max-w-[1200px] mx-auto px-5 sm:px-8 py-16 md:py-24">
        <div className="text-center mb-16 reveal">
          <h2 className="font-outfit text-4xl font-extrabold mb-4 tracking-tight">Technical Skills</h2>
          <div className="w-16 h-1 bg-primary mx-auto rounded-full"></div>
        </div>
        <div className="flex flex-wrap justify-center gap-4 max-w-[800px] mx-auto reveal">
          {[
            { name: "AutoCAD", highlight: true },
            { name: "Machine Design" },
            { name: "Automobile Engineering" },
            { name: "Hydraulics & Pneumatics" },
            { name: "Production Technology" },
            { name: "Manufacturing Technology" },
            { name: "Workshop Practice" },
            { name: "Technical Drawing" },
          ].map((skill, i) => (
            <div
              key={i}
              className={`glass px-6 py-3 rounded-xl font-semibold text-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_10px_20px_var(--primary-glow)] ${
                skill.highlight ? "border-primary text-primary bg-[var(--primary-glow)]" : "hover:border-primary hover:text-primary"
              }`}
            >
              {skill.name}
            </div>
          ))}
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="max-w-[1200px] mx-auto px-5 sm:px-8 py-16 md:py-24">
        <div className="text-center mb-16 reveal">
          <h2 className="font-outfit text-4xl font-extrabold mb-4 tracking-tight">Academic Projects</h2>
          <div className="w-16 h-1 bg-primary mx-auto rounded-full"></div>
        </div>
        <div className="flex flex-wrap justify-center gap-3 mb-10 reveal" role="group" aria-label="Filter academic projects">
          {projectFilters.map((filter) => (
            <button
              key={filter}
              type="button"
              onClick={() => setProjectFilter(filter)}
              aria-pressed={projectFilter === filter}
              className={`rounded-full border px-4 py-2 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                projectFilter === filter
                  ? "border-primary bg-primary text-white"
                  : "border-[var(--card-border)] glass hover:border-primary hover:text-primary"
              }`}
            >
              {filter}
            </button>
          ))}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((proj) => (
            <div key={proj.title} hidden={projectFilter !== "All" && projectFilter !== proj.category} className="glass p-8 rounded-2xl relative overflow-hidden group hover:border-primary hover:-translate-y-2 transition-all duration-300">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <span className="text-xs font-bold text-primary uppercase tracking-wider mb-2 block">{proj.tag}</span>
              <h3 className="font-outfit text-xl font-bold mb-3">{proj.title}</h3>
              <p className="text-[var(--text-muted)] text-sm mb-6 flex-grow">{proj.desc}</p>
              <span className="inline-flex items-center gap-2 text-sm font-semibold text-primary">
                <CheckCircle size={16} aria-hidden="true" /> Academic experience
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Coursework and practical foundation */}
      <section id="experience" className="max-w-[1200px] mx-auto px-5 sm:px-8 py-16 md:py-24">
        <div className="text-center mb-16 reveal">
          <h2 className="font-outfit text-4xl font-extrabold mb-4 tracking-tight">Engineering Foundation</h2>
          <div className="w-16 h-1 bg-primary mx-auto rounded-full"></div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 reveal">

          <div>
            <h3 className="font-outfit text-xl font-bold text-primary mb-6">Manufacturing & Workshop</h3>
            <div className="glass p-6 rounded-2xl">
              <p className="text-sm text-[var(--text-muted)]">Coursework in manufacturing technology, production technology, and workshop practice developed a foundation in how mechanical parts are made and measured.</p>
            </div>
          </div>

          <div>
            <h3 className="font-outfit text-xl font-bold text-primary mb-6">Mechanical Design & Systems</h3>
            <div className="glass p-6 rounded-2xl">
              <p className="text-sm text-[var(--text-muted)]">Studies in machine design, automobile engineering, hydraulics, and pneumatics support an interest in practical mechanical problem-solving.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="bg-[var(--card-bg)] border-t border-[var(--card-border)] pt-16 md:pt-20 pb-10 px-5 sm:px-8 mt-16 text-center backdrop-blur-md">
        <div className="reveal">
          <h2 className="font-outfit text-4xl font-extrabold mb-4 tracking-tight">Let&apos;s Connect</h2>
          <p className="text-[var(--text-muted)] text-lg mb-8 max-w-lg mx-auto">I am currently open to entry-level engineering roles, internships, and trainee positions.</p>

          <a href="mailto:ali.abbas263210@gmail.com" className="text-2xl font-bold inline-block border-b-2 border-transparent hover:border-primary transition-colors mb-8">
            ali.abbas263210@gmail.com
          </a>

          <form onSubmit={handleContactSubmit} className="glass max-w-2xl mx-auto mb-8 rounded-2xl p-6 sm:p-8 text-left">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <label className="block text-sm font-semibold" htmlFor="contact-name">
                Name
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  maxLength={80}
                  required
                  className="mt-2 w-full rounded-lg border border-[var(--card-border)] bg-[var(--bg-color)] px-4 py-3 font-normal"
                />
              </label>
              <label className="block text-sm font-semibold" htmlFor="contact-email">
                Email
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  maxLength={254}
                  required
                  className="mt-2 w-full rounded-lg border border-[var(--card-border)] bg-[var(--bg-color)] px-4 py-3 font-normal"
                />
              </label>
            </div>
            <label className="mt-5 block text-sm font-semibold" htmlFor="contact-message">
              Message
              <textarea
                id="contact-message"
                name="message"
                rows={5}
                minLength={10}
                maxLength={3000}
                required
                className="mt-2 w-full resize-y rounded-lg border border-[var(--card-border)] bg-[var(--bg-color)] px-4 py-3 font-normal"
              />
            </label>
            <label className="sr-only" aria-hidden="true">
              Leave this field empty
              <input name="website" type="text" tabIndex={-1} autoComplete="off" />
            </label>
            <div className="mt-5 flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-xs text-[var(--text-muted)]">Your name, email, and message are stored so Ali can reply. Please don&apos;t include sensitive information.</p>
              <button type="submit" className="btn btn-primary btn-send px-6" disabled={isSubmitting} aria-busy={isSubmitting}>
                <Send size={17} aria-hidden="true" />
                <span>{isSubmitting ? "Sending..." : "Send message"}</span>
                {!isSubmitting && <ArrowRight size={16} aria-hidden="true" />}
              </button>
            </div>
            {contactStatus && (
              <p className={`mt-4 text-sm ${contactStatus.type === "success" ? "text-primary" : "text-red-500"}`} role="status" aria-live="polite">
                {contactStatus.message}
              </p>
            )}
          </form>

          <div className="flex flex-col items-center gap-6 mb-12">
            <a href="mailto:ali.abbas263210@gmail.com" className="btn btn-email">
              <span className="email-icon"><Mail size={18} aria-hidden="true" /></span>
              <span>Email directly</span>
              <ArrowUpRight className="email-arrow" size={17} aria-hidden="true" />
            </a>
            <a href="/resume" className="inline-flex items-center gap-2 font-semibold text-primary hover:underline">
              View résumé <ArrowRight size={16} aria-hidden="true" />
            </a>
          </div>

          <p className="text-sm text-[var(--text-muted)]">
            &copy; {new Date().getFullYear()} Ali Abbas. Built with Next.js & Tailwind CSS.
          </p>
        </div>
      </footer>
    </main>
  );
}