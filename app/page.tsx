"use client";

import { useEffect, useRef } from "react";
import { useApp } from "./context";
import {
  personalInfo,
  projects,
  skills,
  socialLinks,
  navItems,
} from "./data/portfolio";

export default function Home() {
  const { lang, theme, setLang, setTheme, t } = useApp();
  const revealRefs = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -50px 0px" }
    );

    revealRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => observer.disconnect();
  }, []);

  const addToRefs = (el: HTMLElement | null, index: number) => {
    revealRefs.current[index] = el;
  };

  const toggleTheme = () => setTheme(theme === "dark" ? "light" : "dark");

  return (
    <div className="relative">
      {/* Noise overlay */}
      <div className="noise-overlay" />

      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 glass" style={{ background: "var(--nav-bg)" }}>
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <span className="font-cormorant text-2xl font-semibold tracking-tight">
            {personalInfo.name.split(" ").map(n => n[0]).join("")}
            <span className="text-accent-cyan">.</span>
          </span>

          <div className="flex items-center gap-6">
            {/* Language Toggle */}
            <div className="flex items-center glass rounded-full p-1">
              <button
                onClick={() => setLang("en")}
                className={`lang-btn px-3 py-1 text-xs tracking-wide rounded-full transition-all ${lang === "en" ? "active bg-bg-elevated" : "text-text-muted hover:text-text-primary"}`}
              >
                EN
              </button>
              <button
                onClick={() => setLang("zh")}
                className={`lang-btn px-3 py-1 text-xs tracking-wide rounded-full transition-all ${lang === "zh" ? "active bg-bg-elevated" : "text-text-muted hover:text-text-primary"}`}
              >
                中文
              </button>
            </div>

            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="theme-toggle w-9 h-9 flex items-center justify-center glass rounded-full"
              aria-label="Toggle theme"
            >
              {theme === "dark" ? (
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              ) : (
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                </svg>
              )}
            </button>

            {/* Nav Links */}
            <div className="flex gap-8">
              {navItems.map((item) => (
                <a
                  key={item.key}
                  href={`#${item.key}`}
                  className="text-sm text-text-secondary hover:text-text-primary transition-colors duration-300 tracking-wide uppercase"
                >
                  {t(item.labelKey)}
                </a>
              ))}
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center relative overflow-hidden">
        {/* Background gradient orbs */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full blur-3xl opacity-20" style={{ background: "radial-gradient(circle, #00e5ff 0%, transparent 70%)" }} />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full blur-3xl opacity-15" style={{ background: "radial-gradient(circle, #ff3366 0%, transparent 70%)" }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full blur-3xl opacity-10" style={{ background: "radial-gradient(circle, #ffd700 0%, transparent 70%)" }} />

        <div className="relative z-10 text-center px-6">
          <div className="mb-6">
            <span className="inline-block px-4 py-1.5 glass rounded-full text-xs tracking-[0.3em] uppercase text-text-secondary mb-8">
              {personalInfo.title[lang]}
            </span>
          </div>

          <h1 className="font-cormorant text-7xl md:text-9xl font-light mb-6 leading-none tracking-tight">
            <span className="gradient-text">{personalInfo.name}</span>
          </h1>

          <p className="text-xl md:text-2xl text-text-secondary max-w-2xl mx-auto mb-12 font-light leading-relaxed">
            {personalInfo.description[lang].join(" ")}
          </p>

          <div className="flex items-center justify-center gap-4">
            <a
              href="#work"
              className="px-8 py-3 bg-text-primary text-bg-primary rounded-full font-medium text-sm tracking-wide hover:opacity-90 transition-opacity"
            >
              {t("hero.viewWork")}
            </a>
            <a
              href="#contact"
              className="px-8 py-3 glass rounded-full font-medium text-sm tracking-wide hover:bg-elevated transition-colors"
            >
              {t("hero.getInTouch")}
            </a>
          </div>

          {/* Scroll indicator */}
          <div className="absolute bottom-12 left-1/2 -translate-x-1/2 float">
            <div className="w-6 h-10 rounded-full border-2 border-text-muted flex items-start justify-center p-2">
              <div className="w-1 h-2 bg-text-muted rounded-full" />
            </div>
          </div>
        </div>
      </section>

      {/* Marquee divider */}
      <div className="py-8 border-y section-divider overflow-hidden">
        <div className="flex whitespace-nowrap marquee-track">
          {[...Array(2)].map((_, i) => (
            <span key={i} className="flex items-center gap-12 px-6 text-text-muted text-sm tracking-widest uppercase">
              <span>{t("marquee.design")}</span>
              <span className="text-accent-cyan">●</span>
              <span>{t("marquee.develop")}</span>
              <span className="text-accent-coral">●</span>
              <span>{t("marquee.deploy")}</span>
              <span className="text-accent-gold">●</span>
              <span>{t("marquee.design")}</span>
              <span className="text-accent-cyan">●</span>
              <span>{t("marquee.develop")}</span>
              <span className="text-accent-coral">●</span>
              <span>{t("marquee.deploy")}</span>
              <span className="text-accent-gold">●</span>
            </span>
          ))}
        </div>
      </div>

      {/* About Section */}
      <section id="about" className="py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="text-accent-cyan text-xs tracking-[0.3em] uppercase mb-4 block">{t("about.label")}</span>
              <h2
                ref={(el) => addToRefs(el, 0)}
                className="font-cormorant text-5xl md:text-6xl font-light mb-8 leading-tight reveal"
              >
                {t("about.title1")}<br />
                <span className="text-text-secondary">{t("about.title2")}</span>
              </h2>
              <div className="space-y-6 text-text-secondary leading-relaxed">
                <p ref={(el) => addToRefs(el, 1)} className="reveal delay-1">
                  {t("about.p1")}
                </p>
                <p ref={(el) => addToRefs(el, 2)} className="reveal delay-2">
                  {t("about.p2")}
                </p>
              </div>
              <div ref={(el) => addToRefs(el, 3)} className="flex gap-12 mt-12 reveal delay-3">
                <div>
                  <div className="font-cormorant text-5xl font-semibold text-accent-cyan">{personalInfo.stats.projectsShipped}</div>
                  <div className="text-text-muted text-sm mt-1">{t("about.projects")}</div>
                </div>
                <div>
                  <div className="font-cormorant text-5xl font-semibold text-accent-coral">{personalInfo.stats.yearsExperience}</div>
                  <div className="text-text-muted text-sm mt-1">{t("about.years")}</div>
                </div>
                <div>
                  <div className="font-cormorant text-5xl font-semibold text-accent-gold">{personalInfo.stats.usersReached}</div>
                  <div className="text-text-muted text-sm mt-1">{t("about.users")}</div>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="aspect-[4/5] rounded-2xl overflow-hidden glass glow-cyan relative">
                <div className="absolute inset-0 bg-gradient-to-br from-accent-cyan/20 via-transparent to-accent-coral/20" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-32 h-32 rounded-full bg-gradient-to-br from-accent-cyan to-accent-coral mx-auto mb-6 flex items-center justify-center">
                      <span className="font-cormorant text-5xl text-bg-primary font-semibold">{personalInfo.initials}</span>
                    </div>
                    <div className="space-y-1">
                      <div className="w-48 h-2 bg-text-muted/30 rounded mx-auto" />
                      <div className="w-32 h-2 bg-text-muted/20 rounded mx-auto" />
                    </div>
                  </div>
                </div>
              </div>
              {/* Decorative elements */}
              <div className="absolute -bottom-6 -right-6 w-24 h-24 border border-accent-cyan/30 rounded-xl -z-10" />
              <div className="absolute -top-6 -left-6 w-16 h-16 border border-accent-coral/30 rounded-xl -z-10" />
            </div>
          </div>
        </div>
      </section>

      {/* Work Section */}
      <section id="work" className="py-32 px-6 bg-bg-surface">
        <div className="max-w-7xl mx-auto">
          <div className="mb-16">
            <span className="text-accent-coral text-xs tracking-[0.3em] uppercase mb-4 block">{t("work.label")}</span>
            <h2
              ref={(el) => addToRefs(el, 4)}
              className="font-cormorant text-5xl md:text-6xl font-light reveal"
            >
              {t("work.title")}
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <article
                key={project.title}
                ref={(el) => addToRefs(el, 5 + index)}
                className="project-card glass rounded-2xl p-8 reveal"
                style={{ background: "var(--card-bg)", transitionDelay: `${index * 0.1}s` }}
              >
                <div className="flex items-center justify-between mb-6">
                  <span
                    className="text-xs tracking-widest uppercase"
                    style={{ color: project.accent }}
                  >
                    {project.year}
                  </span>
                  <svg
                    className="w-5 h-5 text-text-muted"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 17L17 7M17 7H7M17 7V17" />
                  </svg>
                </div>

                <h3 className="font-cormorant text-3xl font-medium mb-4">{project.title}</h3>
                <p className="text-text-secondary text-sm leading-relaxed mb-6">
                  {project.description[lang]}
                </p>

                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 text-xs rounded-full border border-text-muted/30 text-text-muted"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div
                  className="h-0.5 mt-8 rounded-full"
                  style={{ background: `linear-gradient(90deg, ${project.accent}, transparent)` }}
                />
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16">
            <div>
              <span className="text-accent-gold text-xs tracking-[0.3em] uppercase mb-4 block">{t("skills.label")}</span>
              <h2
                ref={(el) => addToRefs(el, 9)}
                className="font-cormorant text-5xl md:text-6xl font-light mb-8 reveal"
              >
                {t("skills.title")}
              </h2>
              <p ref={(el) => addToRefs(el, 10)} className="text-text-secondary leading-relaxed reveal delay-1">
                {t("skills.desc")}
              </p>
            </div>

            <div
              ref={(el) => addToRefs(el, 11)}
              className="flex flex-wrap gap-3 content-start reveal delay-2"
            >
              {skills.map((skill, index) => (
                <span
                  key={skill}
                  className="skill-tag px-4 py-2 glass rounded-lg text-sm text-text-secondary cursor-default"
                  style={{ animationDelay: `${index * 0.05}s` }}
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-32 px-6 bg-bg-surface">
        <div className="max-w-3xl mx-auto text-center">
          <span className="text-accent-cyan text-xs tracking-[0.3em] uppercase mb-4 block">{t("contact.label")}</span>
          <h2
            ref={(el) => addToRefs(el, 12)}
            className="font-cormorant text-5xl md:text-7xl font-light mb-6 reveal"
          >
            {t("contact.title")}<br />{t("contact.title2")}
          </h2>
          <p ref={(el) => addToRefs(el, 13)} className="text-text-secondary text-lg mb-12 reveal delay-1">
            {t("contact.desc")}
          </p>

          <form ref={(el) => addToRefs(el, 14)} className="space-y-6 text-left reveal delay-2">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs tracking-wider uppercase text-text-muted mb-2">{t("contact.name")}</label>
                <input
                  type="text"
                  className="w-full px-4 py-3 bg-bg-primary rounded-lg border border-glass-border text-text-primary placeholder-text-muted focus:outline-none focus:border-accent-cyan transition-colors"
                  placeholder={t("contact.placeholder.name")}
                />
              </div>
              <div>
                <label className="block text-xs tracking-wider uppercase text-text-muted mb-2">{t("contact.email")}</label>
                <input
                  type="email"
                  className="w-full px-4 py-3 bg-bg-primary rounded-lg border border-glass-border text-text-primary placeholder-text-muted focus:outline-none focus:border-accent-cyan transition-colors"
                  placeholder={t("contact.placeholder.email")}
                />
              </div>
            </div>
            <div>
              <label className="block text-xs tracking-wider uppercase text-text-muted mb-2">{t("contact.subject")}</label>
              <input
                type="text"
                className="w-full px-4 py-3 bg-bg-primary rounded-lg border border-glass-border text-text-primary placeholder-text-muted focus:outline-none focus:border-accent-cyan transition-colors"
                placeholder={t("contact.placeholder.subject")}
              />
            </div>
            <div>
              <label className="block text-xs tracking-wider uppercase text-text-muted mb-2">{t("contact.message")}</label>
              <textarea
                rows={5}
                className="w-full px-4 py-3 bg-bg-primary rounded-lg border border-glass-border text-text-primary placeholder-text-muted focus:outline-none focus:border-accent-cyan transition-colors resize-none"
                placeholder={t("contact.placeholder.message")}
              />
            </div>
            <button
              type="submit"
              className="w-full py-4 bg-text-primary text-bg-primary rounded-lg font-medium text-sm tracking-wide hover:opacity-90 transition-opacity"
            >
              {t("contact.send")}
            </button>
          </form>

          <div ref={(el) => addToRefs(el, 15)} className="mt-16 pt-16 border-t section-divider reveal delay-3">
            <div className="flex justify-center gap-8">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  className="text-text-muted hover:text-accent-cyan transition-colors text-sm tracking-wide"
                >
                  {social.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 text-center">
        <p className="text-text-muted text-sm">
          {t("footer.copyright")}
        </p>
      </footer>
    </div>
  );
}
