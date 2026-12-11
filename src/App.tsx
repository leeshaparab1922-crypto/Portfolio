/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { FormEvent, useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { ScrubVideo } from './components/ScrubVideo';
import {
  ABOUT_PARAGRAPHS,
  EDUCATION,
  EXPERIENCE,
  PERSONAL_INFO,
  PROJECTS,
  SKILL_CATEGORIES,
} from './data/portfolio';
import { useTypewriter } from './hooks/useTypewriter';

export default function App() {
  const { displayed, done } = useTypewriter(PERSONAL_INFO.heroHeadline, {
    speed: 38,
    startDelay: 600,
  });
  const [pillsVisible, setPillsVisible] = useState(false);
  const [selectedSkillCategory, setSelectedSkillCategory] =
    useState<string>('all');
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactMessage, setContactMessage] = useState('');
  const [formSubmitted, setFormSubmitted] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setPillsVisible(true);
    }, 400);
    return () => window.clearTimeout(timer);
  }, []);

  const visibleSkillCategories =
    selectedSkillCategory === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === selectedSkillCategory);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PERSONAL_INFO.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 1800);
    } catch {
      // Clipboard API unavailable in non-secure contexts
    }
  };

  const handleContactSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!contactName.trim() || !contactEmail.trim() || !contactMessage.trim()) {
      return;
    }
    setFormSubmitted(true);
  };

  return (
    <div className="relative min-h-screen w-full text-white overflow-x-hidden">
      <ScrubVideo />

      <Navbar />

      {/* HERO SECTION */}
      <section
        id="home"
        className="relative z-[1] h-screen flex flex-col justify-end pb-12 md:justify-center md:pb-0 px-5 sm:px-8 md:px-10 overflow-hidden"
      >
        <div className="max-w-xl relative z-10">
          <p className="text-[13px] sm:text-[14px] tracking-[0.18em] text-white/90 mb-2 select-none drop-shadow-[0_1px_6px_rgba(0,0,0,0.35)]">
            {PERSONAL_INFO.heroKicker}
          </p>

          <h1 className="font-heading text-[clamp(32px,6vw,58px)] leading-[1.06] tracking-tight text-white mb-3 drop-shadow-[0_1px_8px_rgba(0,0,0,0.35)]">
            {PERSONAL_INFO.heroHeading}
          </h1>

          <p className="text-white mb-4 text-[clamp(18px,4vw,26px)] leading-[1.35] font-normal min-h-[38px] drop-shadow-[0_1px_6px_rgba(0,0,0,0.35)]">
            {displayed}
            {!done && (
              <span
                aria-hidden="true"
                className="inline-block w-[2px] h-[1.1em] bg-white align-middle ml-[2px] animate-cursor-blink"
              />
            )}
          </p>

          <p className="text-[15px] sm:text-[18px] leading-[1.5] text-white/95 mb-5 sm:mb-6 drop-shadow-[0_1px_6px_rgba(0,0,0,0.35)]">
            {PERSONAL_INFO.heroDescription}
          </p>

          <div
            className={`flex flex-wrap gap-y-1 transition-[opacity,transform] duration-[400ms] ease-[ease] ${
              pillsVisible
                ? 'opacity-100 translate-y-0'
                : 'opacity-0 translate-y-[8px]'
            }`}
          >
            <a
              href="#projects"
              className="inline-flex items-center justify-center bg-white text-black border border-black/10 rounded-full text-[13px] sm:text-[15px] px-4 sm:px-5 py-[0.3em] mx-[0.2em] mb-[0.4em] whitespace-nowrap hover:bg-black hover:text-white transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Explore My Work
            </a>

            <a
              href="#contact"
              className="inline-flex items-center justify-center text-white bg-transparent border border-white rounded-full text-[13px] sm:text-[15px] px-4 sm:px-5 py-[0.3em] mx-[0.2em] mb-[0.4em] whitespace-nowrap hover:bg-white hover:text-black transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Let&apos;s Connect
            </a>
          </div>
        </div>
      </section>

      <div className="relative z-10 bg-[#FAFAF7] text-[#222222]">
        {/* ABOUT & EDUCATION SECTION */}
        <section
          id="about"
          className="border-t border-[#E2E2DC] px-5 sm:px-8 md:px-10 py-20 sm:py-28"
        >
          <div className="max-w-6xl mx-auto">
            <p className="text-[13px] text-[#666660] tracking-wide mb-3">
              01. About
            </p>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
              <div className="lg:col-span-6">
                <h2 className="font-heading text-[clamp(28px,4vw,42px)] leading-[1.15] tracking-tight text-[#222222] mb-3">
                  {PERSONAL_INFO.name}
                </h2>
                <p className="text-[15px] sm:text-[17px] text-[#555550] mb-7">
                  {PERSONAL_INFO.professionalTitle}
                </p>

                <div className="space-y-4 text-[15px] sm:text-[16px] leading-[1.65] text-[#333330] max-w-2xl">
                  {ABOUT_PARAGRAPHS.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-6">
                <h3 className="text-[13px] tracking-wide text-[#666660] mb-4">
                  Education
                </h3>
                <div className="space-y-4">
                  {EDUCATION.map((item) => (
                    <div
                      key={item.degree}
                      className="border border-[#E2E2DC] rounded-2xl bg-[#F0F0EC] p-6"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2 mb-2">
                        <h4 className="font-heading text-[18px] sm:text-[20px] text-[#222222]">
                          {item.degree}
                        </h4>
                        <span className="text-[13px] text-[#666660] whitespace-nowrap shrink-0 tabular-nums">
                          {item.detail}
                        </span>
                      </div>
                      <p className="text-[14px] sm:text-[15px] text-[#555550]">
                        {item.institution}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* TECHNICAL SKILLS SECTION */}
        <section
          id="skills"
          className="relative z-10 border-t border-[#E2E2DC] px-5 sm:px-8 md:px-10 py-20 sm:py-28"
        >
          <div className="max-w-6xl mx-auto">
            <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-10">
              <div>
                <p className="text-[13px] text-[#666660] tracking-wide mb-3">
                  02. Technical Skills
                </p>
                <h2 className="font-heading text-[clamp(28px,4vw,42px)] leading-[1.15] tracking-tight text-[#222222]">
                  Capabilities &amp; Stack
                </h2>
              </div>

              <div
                role="tablist"
                aria-label="Filter skills by category"
                className="flex flex-wrap gap-2"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={selectedSkillCategory === 'all'}
                  onClick={() => setSelectedSkillCategory('all')}
                  className={`rounded-full text-[13px] px-4 py-1.5 border transition-colors duration-200 whitespace-nowrap cursor-pointer ${
                    selectedSkillCategory === 'all'
                      ? 'bg-[#222222] text-[#FAFAF7] border-[#222222]'
                      : 'bg-transparent text-[#555550] border-[#D6D6CF] hover:border-[#222222] hover:text-[#222222]'
                  }`}
                >
                  All
                </button>
                {SKILL_CATEGORIES.map((category) => (
                  <button
                    key={category.id}
                    type="button"
                    role="tab"
                    aria-selected={selectedSkillCategory === category.id}
                    onClick={() => setSelectedSkillCategory(category.id)}
                    className={`rounded-full text-[13px] px-4 py-1.5 border transition-colors duration-200 whitespace-nowrap cursor-pointer ${
                      selectedSkillCategory === category.id
                        ? 'bg-[#222222] text-[#FAFAF7] border-[#222222]'
                        : 'bg-transparent text-[#555550] border-[#D6D6CF] hover:border-[#222222] hover:text-[#222222]'
                    }`}
                  >
                    {category.title}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {visibleSkillCategories.map((category, idx) => (
                <div
                  key={category.id}
                  className="border border-[#E2E2DC] rounded-2xl bg-[#F0F0EC] p-6 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-baseline justify-between gap-4 mb-5">
                      <h3 className="font-heading text-[19px] sm:text-[21px] text-[#222222]">
                        {category.title}
                      </h3>
                      <span className="text-[12px] text-[#777770] tabular-nums">
                        0{idx + 1}
                      </span>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {category.skills.map((skill) => (
                        <span
                          key={skill}
                          className="inline-flex items-center rounded-full border border-[#DCDCD5] bg-[#FAFAF7] px-3.5 py-1 text-[13px] sm:text-[14px] text-[#222222] hover:bg-[#222222] hover:text-[#FAFAF7] hover:border-[#222222] transition-colors duration-200"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* PROJECTS SECTION */}
        <section
          id="projects"
          className="relative z-10 border-t border-[#E2E2DC] px-5 sm:px-8 md:px-10 py-20 sm:py-28"
        >
          <div className="max-w-6xl mx-auto">
            <p className="text-[13px] text-[#666660] tracking-wide mb-3">
              03. Projects
            </p>
            <h2 className="font-heading text-[clamp(28px,4vw,42px)] leading-[1.15] tracking-tight text-[#222222] mb-10">
              Selected Work
            </h2>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {PROJECTS.map((project, index) => (
                <article
                  key={project.id}
                  className={`border border-[#E2E2DC] rounded-2xl bg-[#F0F0EC] p-6 sm:p-8 flex flex-col justify-between ${
                    index === 0 ? 'lg:col-span-2' : ''
                  }`}
                >
                  <div>
                    <p className="text-[13px] text-[#666660] mb-2">
                      {project.category}
                    </p>
                    <h3 className="font-heading text-[24px] sm:text-[30px] tracking-tight text-[#222222] mb-3">
                      {project.title}
                    </h3>
                    <p className="text-[15px] sm:text-[16px] leading-[1.6] text-[#333330] max-w-3xl mb-6">
                      {project.description}
                    </p>

                    <div className="mb-6">
                      <h4 className="text-[12px] tracking-wide text-[#666660] mb-3">
                        Key Features
                      </h4>
                      <ul
                        className={`grid gap-2 text-[14px] sm:text-[15px] text-[#333330] ${
                          index === 0 ? 'sm:grid-cols-2' : 'grid-cols-1'
                        }`}
                      >
                        {project.keyFeatures.map((feature) => (
                          <li
                            key={feature}
                            className="flex items-start gap-2.5 leading-[1.45]"
                          >
                            <span
                              aria-hidden="true"
                              className="text-[#888880] select-none"
                            >
                              —
                            </span>
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="pt-5 border-t border-[#DCDCD5] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="inline-flex items-center rounded-full border border-[#DCDCD5] bg-[#FAFAF7] px-3 py-0.5 text-[12px] sm:text-[13px] text-[#333330]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center gap-2.5 shrink-0">
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 bg-[#222222] text-[#FAFAF7] border border-[#222222] rounded-full text-[13px] px-4 py-1.5 whitespace-nowrap hover:bg-transparent hover:text-[#222222] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#222222]"
                      >
                        <svg
                          width="14"
                          height="14"
                          viewBox="0 0 24 24"
                          fill="currentColor"
                          aria-hidden="true"
                        >
                          <path d="M12 0.297C5.37 0.297 0 5.67 0 12.297c0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
                        </svg>
                        <span>GitHub</span>
                      </a>

                      {project.liveDemoUrl && (
                        <a
                          href={project.liveDemoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-[#222222] bg-transparent border border-[#222222] rounded-full text-[13px] px-4 py-1.5 whitespace-nowrap hover:bg-[#222222] hover:text-[#FAFAF7] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#222222]"
                        >
                          <span>Live Demo</span>
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* EXPERIENCE & INTERNSHIPS SECTION */}
        <section
          id="experience"
          className="relative z-10 border-t border-[#E2E2DC] px-5 sm:px-8 md:px-10 py-20 sm:py-28"
        >
          <div className="max-w-6xl mx-auto">
            <p className="text-[13px] text-[#666660] tracking-wide mb-3">
              04. Experience &amp; Internships
            </p>
            <h2 className="font-heading text-[clamp(28px,4vw,42px)] leading-[1.15] tracking-tight text-[#222222] mb-10">
              Programs &amp; Internships
            </h2>

            <div className="relative pl-6 sm:pl-8 border-l border-[#D6D6CF] space-y-6">
              {EXPERIENCE.map((item, index) => (
                <article
                  key={item.id}
                  className="relative border border-[#E2E2DC] rounded-2xl bg-[#F0F0EC] p-6 sm:p-8 hover:border-[#C2C2BA] transition-colors duration-200"
                >
                  <span
                    aria-hidden="true"
                    className="absolute -left-[31px] sm:-left-[39px] top-8 w-2.5 h-2.5 rounded-full bg-[#222222] border-2 border-[#FAFAF7]"
                  />
                  <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2 mb-3">
                    <div>
                      <span className="text-[12px] text-[#777770] tabular-nums block mb-1">
                        0{index + 1}
                      </span>
                      <h3 className="font-heading text-[22px] sm:text-[26px] text-[#222222] tracking-tight">
                        {item.organization}
                      </h3>
                    </div>
                    {item.meta && (
                      <span className="text-[13px] text-[#666660] tabular-nums whitespace-nowrap shrink-0">
                        {item.meta}
                      </span>
                    )}
                  </div>

                  <p className="text-[15px] text-[#222222] mb-3">{item.label}</p>
                  <p className="text-[15px] sm:text-[16px] leading-[1.65] text-[#444440] max-w-3xl">
                    {item.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* CONTACT SECTION */}
        <section
          id="contact"
          className="relative z-10 border-t border-[#E2E2DC] px-5 sm:px-8 md:px-10 py-20 sm:py-28"
        >
          <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-6">
              <p className="text-[13px] text-[#666660] tracking-wide mb-3">
                05. Contact
              </p>
              <h2 className="font-heading text-[clamp(28px,4vw,42px)] leading-[1.15] tracking-tight text-[#222222] mb-8">
                {PERSONAL_INFO.contactCta}
              </h2>

              <div className="divide-y divide-[#E2E2DC] border-t border-b border-[#E2E2DC] text-[15px]">
                <div className="py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                  <span className="text-[#666660]">Email</span>
                  <div className="flex items-center gap-3">
                    <a
                      href={`mailto:${PERSONAL_INFO.email}`}
                      className="text-[#222222] underline underline-offset-4 hover:opacity-70 transition-opacity"
                    >
                      {PERSONAL_INFO.email}
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="rounded-full border border-[#D4D4CE] bg-[#F0F0EC] px-2.5 py-0.5 text-[12px] text-[#222222] hover:bg-[#222222] hover:text-[#FAFAF7] hover:border-[#222222] transition-colors duration-200 cursor-pointer"
                    >
                      {copiedEmail ? 'Copied' : 'Copy'}
                    </button>
                  </div>
                </div>

                <div className="py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                  <span className="text-[#666660]">LinkedIn</span>
                  <a
                    href={PERSONAL_INFO.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#222222] underline underline-offset-4 hover:opacity-70 transition-opacity"
                  >
                    {PERSONAL_INFO.linkedinLabel}
                  </a>
                </div>

                <div className="py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                  <span className="text-[#666660]">GitHub</span>
                  <a
                    href={PERSONAL_INFO.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#222222] underline underline-offset-4 hover:opacity-70 transition-opacity"
                  >
                    {PERSONAL_INFO.githubLabel}
                  </a>
                </div>

                <div className="py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                  <span className="text-[#666660]">Location</span>
                  <span className="text-[#222222]">{PERSONAL_INFO.location}</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="border border-[#E2E2DC] rounded-2xl bg-[#F0F0EC] p-6 sm:p-8">
                <h3 className="font-heading text-[20px] sm:text-[22px] text-[#222222] mb-2">
                  Send a message
                </h3>
                <p className="text-[14px] text-[#555550] mb-6">
                  Reach out about internships, AI engineering projects, or
                  full-stack collaboration.
                </p>

                {formSubmitted ? (
                  <div className="rounded-xl border border-[#DCDCD5] bg-[#FAFAF7] p-5 text-[15px] leading-relaxed text-[#222222]">
                    <p className="mb-3">
                      Thanks, {contactName}. Your message has been recorded for{' '}
                      {PERSONAL_INFO.name}.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setFormSubmitted(false);
                        setContactName('');
                        setContactEmail('');
                        setContactMessage('');
                      }}
                      className="inline-flex items-center justify-center rounded-full border border-[#222222] px-4 py-1.5 text-[13px] text-[#222222] hover:bg-[#222222] hover:text-[#FAFAF7] transition-colors duration-200 cursor-pointer"
                    >
                      Send another note
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleContactSubmit} className="space-y-4">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-[13px] text-[#555550] mb-1.5"
                      >
                        Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={contactName}
                        onChange={(e) => setContactName(e.target.value)}
                        placeholder="Your name"
                        className="w-full rounded-xl border border-[#D4D4CE] bg-[#FAFAF7] px-4 py-2.5 text-[14px] text-[#222222] placeholder:text-[#888880] focus:outline-none focus:border-[#222222] transition-colors"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-[13px] text-[#555550] mb-1.5"
                      >
                        Email
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={contactEmail}
                        onChange={(e) => setContactEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="w-full rounded-xl border border-[#D4D4CE] bg-[#FAFAF7] px-4 py-2.5 text-[14px] text-[#222222] placeholder:text-[#888880] focus:outline-none focus:border-[#222222] transition-colors"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block text-[13px] text-[#555550] mb-1.5"
                      >
                        Message
                      </label>
                      <textarea
                        id="contact-message"
                        required
                        rows={4}
                        value={contactMessage}
                        onChange={(e) => setContactMessage(e.target.value)}
                        placeholder="Share your message or opportunity..."
                        className="w-full rounded-xl border border-[#D4D4CE] bg-[#FAFAF7] px-4 py-2.5 text-[14px] text-[#222222] placeholder:text-[#888880] focus:outline-none focus:border-[#222222] transition-colors resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      className="inline-flex items-center justify-center bg-[#222222] text-[#FAFAF7] border border-[#222222] rounded-full text-[14px] px-6 py-2 hover:bg-transparent hover:text-[#222222] transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#222222]"
                    >
                      Send Message
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* FOOTER */}
        <footer className="relative z-10 border-t border-[#E2E2DC] px-5 sm:px-8 md:px-10 py-8">
          <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[13px] text-[#666660]">
            <div className="flex items-center gap-2">
              <span className="font-heading text-[#222222]">
                {PERSONAL_INFO.name}
              </span>
              <span aria-hidden="true">·</span>
              <span>{PERSONAL_INFO.location}</span>
            </div>

            <nav
              aria-label="Footer navigation"
              className="flex flex-wrap gap-x-5 gap-y-2"
            >
              <a
                href="#home"
                className="hover:text-[#222222] transition-colors"
              >
                Home
              </a>
              <a
                href="#about"
                className="hover:text-[#222222] transition-colors"
              >
                About
              </a>
              <a
                href="#skills"
                className="hover:text-[#222222] transition-colors"
              >
                Skills
              </a>
              <a
                href="#projects"
                className="hover:text-[#222222] transition-colors"
              >
                Projects
              </a>
              <a
                href="#experience"
                className="hover:text-[#222222] transition-colors"
              >
                Experience
              </a>
              <a
                href="#contact"
                className="hover:text-[#222222] transition-colors"
              >
                Contact
              </a>
            </nav>
          </div>
        </footer>
      </div>
    </div>
  );
}
