import { useEffect, useState } from 'react';

const navLinks = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Servicios', href: '#servicios' },
  { label: 'Nosotros', href: '#nosotros' },
  { label: 'FAQ', href: '#faq' },
];

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-[12px] shadow-[0_2px_20px_rgba(0,0,0,0.08)]'
          : 'bg-white/90'
      }`}
      style={{ height: '72px' }}
    >
      <div className="max-w-[1280px] mx-auto h-full flex items-center justify-between px-5 md:px-10">
        {/* Logo - blue on white background */}
        <a href="#inicio" onClick={(e) => handleNavClick(e, '#inicio')} className="flex items-center">
          <img
            src="/assets/logo.png"
            alt="Gorsa Consulting"
            className="h-10 md:h-12 w-auto"
          />
        </a>

        {/* Desktop Nav - dark blue text on white */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className="relative font-body text-sm font-medium text-gorsa-dark/80 hover:text-gorsa-dark transition-colors duration-200 tracking-wide group"
            >
              {link.label}
              <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-gorsa-remate transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
            </a>
          ))}
        </div>

        {/* Mobile Hamburger - dark blue lines */}
        <button
          className="md:hidden flex flex-col gap-1.5 p-2"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Menu"
        >
          <span className={`block w-6 h-0.5 bg-gorsa-dark transition-all duration-300 ${mobileOpen ? 'rotate-45 translate-y-2' : ''}`} />
          <span className={`block w-6 h-0.5 bg-gorsa-dark transition-all duration-300 ${mobileOpen ? 'opacity-0' : ''}`} />
          <span className={`block w-6 h-0.5 bg-gorsa-dark transition-all duration-300 ${mobileOpen ? '-rotate-45 -translate-y-2' : ''}`} />
        </button>
      </div>

      {/* Mobile Menu - white bg, dark text */}
      <div
        className={`md:hidden absolute top-full left-0 w-full bg-white/98 backdrop-blur-xl transition-all duration-300 overflow-hidden shadow-lg ${
          mobileOpen ? 'max-h-80 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="flex flex-col p-6 gap-4">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className="font-body text-base font-medium text-gorsa-dark/80 hover:text-gorsa-dark transition-colors duration-200"
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
}
