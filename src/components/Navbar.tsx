import { Fragment, useEffect, useState } from 'react';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
] as const;

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > window.innerHeight * 0.85);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && menuOpen) {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [menuOpen]);

  const handleLinkClick = () => {
    setMenuOpen(false);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-30 px-5 sm:px-8 py-4 sm:py-5 flex justify-between items-center gap-6 transition-colors duration-200 ${
          scrolled && !menuOpen
            ? 'bg-[#FAFAF7]/92 backdrop-blur-md border-b border-[#E2E2DC]'
            : 'bg-transparent'
        }`}
      >
        <a
          href="#home"
          onClick={handleLinkClick}
          className={`flex items-center gap-3 shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 ${
            scrolled && !menuOpen
              ? 'focus-visible:outline-[#222222]'
              : 'focus-visible:outline-white'
          }`}
        >
          <span
            className={`font-heading text-[21px] sm:text-[26px] tracking-tight whitespace-nowrap transition-colors duration-300 ${
              menuOpen
                ? 'text-black md:text-[#222222]'
                : scrolled
                  ? 'text-[#222222]'
                  : 'text-white drop-shadow-[0_1px_6px_rgba(0,0,0,0.35)]'
            }`}
          >
            Sanika Parab
          </span>
          <span
            className={`text-[25px] sm:text-[30px] select-none tracking-[-0.02em] leading-none transition-colors duration-300 ${
              menuOpen
                ? 'text-black md:text-[#222222]'
                : scrolled
                  ? 'text-[#222222]'
                  : 'text-white drop-shadow-[0_1px_6px_rgba(0,0,0,0.35)]'
            }`}
            aria-hidden="true"
          >
            ✳︎
          </span>
        </a>

        <nav
          aria-label="Primary"
          className={`hidden md:flex items-center text-[18px] lg:text-[23px] transition-colors duration-300 ${
            scrolled
              ? 'text-[#222222]'
              : 'text-white drop-shadow-[0_1px_6px_rgba(0,0,0,0.35)]'
          }`}
        >
          {NAV_LINKS.map((item, index) => (
            <Fragment key={item.label}>
              <a
                href={item.href}
                className="hover:opacity-60 transition-opacity whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current"
              >
                {item.label}
              </a>
              {index < NAV_LINKS.length - 1 && (
                <span className="whitespace-pre" aria-hidden="true">
                  ,{' '}
                </span>
              )}
            </Fragment>
          ))}
        </nav>

        <a
          href="#contact"
          className={`hidden md:inline-block text-[18px] lg:text-[23px] underline underline-offset-2 hover:opacity-60 transition-opacity whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 ${
            scrolled
              ? 'text-[#222222] focus-visible:outline-[#222222]'
              : 'text-white drop-shadow-[0_1px_6px_rgba(0,0,0,0.35)] focus-visible:outline-white'
          }`}
        >
          Contact
        </a>

        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          className="md:hidden flex flex-col justify-center items-center gap-[5px] p-2 -mr-2 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          <span
            className={`block w-6 h-[2px] transition-all duration-300 ${
              menuOpen
                ? 'bg-black translate-y-[7px] rotate-45'
                : scrolled
                  ? 'bg-[#222222]'
                  : 'bg-white'
            }`}
          />
          <span
            className={`block w-6 h-[2px] transition-all duration-300 ${
              menuOpen
                ? 'bg-black opacity-0'
                : scrolled
                  ? 'bg-[#222222] opacity-100'
                  : 'bg-white opacity-100'
            }`}
          />
          <span
            className={`block w-6 h-[2px] transition-all duration-300 ${
              menuOpen
                ? 'bg-black -translate-y-[7px] -rotate-45'
                : scrolled
                  ? 'bg-[#222222]'
                  : 'bg-white'
            }`}
          />
        </button>
      </header>

      <div
        aria-hidden={!menuOpen}
        className={`fixed inset-0 z-20 md:hidden bg-white/95 backdrop-blur-sm flex flex-col justify-center items-start px-8 gap-7 transition-opacity duration-300 ${
          menuOpen
            ? 'opacity-100 pointer-events-auto'
            : 'opacity-0 pointer-events-none'
        }`}
      >
        {NAV_LINKS.map((item) => (
          <a
            key={item.label}
            href={item.href}
            tabIndex={menuOpen ? 0 : -1}
            onClick={handleLinkClick}
            className="text-[30px] font-medium text-black hover:opacity-60 transition-opacity"
          >
            {item.label}
          </a>
        ))}
        <a
          href="#contact"
          tabIndex={menuOpen ? 0 : -1}
          onClick={handleLinkClick}
          className="text-[30px] font-medium text-black underline underline-offset-4 hover:opacity-60 transition-opacity"
        >
          Contact
        </a>
      </div>
    </>
  );
}
