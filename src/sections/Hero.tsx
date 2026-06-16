import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import ParticleNetwork from './ParticleNetwork';

const WHATSAPP_URL = 'https://wa.me/5210000000000';

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const labelRef = useRef<HTMLParagraphElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const chevronRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tl = gsap.timeline({ delay: 0.3 });

    if (labelRef.current) {
      tl.to(labelRef.current, { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' });
    }

    if (headlineRef.current) {
      const words = headlineRef.current.querySelectorAll('.word');
      tl.to(words, { opacity: 1, y: 0, duration: 0.5, stagger: 0.05, ease: 'power3.out' }, '-=0.3');
    }

    if (subtitleRef.current) {
      tl.to(subtitleRef.current, { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' }, '-=0.2');
    }

    if (ctaRef.current) {
      tl.to(ctaRef.current, { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' }, '-=0.3');
    }

    if (chevronRef.current) {
      tl.to(chevronRef.current, { opacity: 1, duration: 0.5 }, '-=0.2');
    }

    const handleScroll = () => {
      if (chevronRef.current) {
        chevronRef.current.style.opacity = window.scrollY > 100 ? '0' : '1';
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      tl.kill();
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const headlineWords = 'Blindamos tu empresa contra lo que'.split(' ');
  const headlineWords2 = 'a defender.'.split(' ');

  return (
    <section
      id="inicio"
      ref={sectionRef}
      className="relative w-full overflow-hidden"
      style={{ height: '100vh', minHeight: '600px' }}
    >
      {/* Particle Network Background */}
      <ParticleNetwork />

      {/* Gradient Overlay */}
      <div
        className="absolute inset-0 z-[2]"
        style={{
          background: 'linear-gradient(160deg, rgba(255,255,255,0.85) 0%, rgba(245,250,252,0.75) 40%, rgba(230,242,248,0.65) 100%)',
        }}
      />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full px-5 md:px-10 text-center">
        <p
          ref={labelRef}
          className="font-body text-xs md:text-sm font-medium text-gorsa-remate uppercase tracking-[0.15em] mb-6 opacity-0 translate-y-4"
        >
          Consultoría en Recursos Humanos y Blindaje Legal
        </p>

        <h1
          ref={headlineRef}
          className="font-heading font-extrabold text-gorsa-dark max-w-[900px] leading-[1.05] tracking-tight"
          style={{ fontSize: 'clamp(36px, 6vw, 72px)' }}
        >
          <span className="inline-flex flex-wrap justify-center gap-x-[0.3em]">
            {headlineWords.map((word, i) => (
              <span key={i} className="word inline-block opacity-0 translate-y-5">
                {word}
              </span>
            ))}
            <em className="word inline-block opacity-0 translate-y-5 text-gorsa-light italic font-extrabold">
              nadie te enseñó
            </em>
            {headlineWords2.map((word, i) => (
              <span key={`2-${i}`} className="word inline-block opacity-0 translate-y-5">
                {word}
              </span>
            ))}
          </span>
        </h1>

        <p
          ref={subtitleRef}
          className="font-body text-base md:text-lg lg:text-xl text-gorsa-dark/70 max-w-[600px] mt-6 leading-relaxed opacity-0 translate-y-4"
        >
          Reclutamiento de personal, consultoría en recursos humanos y capacitación, blindaje legal laboral.
        </p>

        <div
          ref={ctaRef}
          className="flex flex-col sm:flex-row items-center gap-4 mt-10 opacity-0 translate-y-4"
        >
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 bg-gorsa-remate text-gorsa-dark font-heading font-bold text-base rounded-lg hover:bg-[#FFD633] hover:-translate-y-0.5 hover:shadow-[0_8px_25px_rgba(255,188,0,0.35)] transition-all duration-300"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
            </svg>
            Escríbenos por WhatsApp
          </a>
          <a
            href="#servicios"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector('#servicios')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="inline-flex items-center px-8 py-4 border-2 border-gorsa-dark/80 text-gorsa-dark font-heading font-bold text-base rounded-lg hover:bg-gorsa-dark hover:text-white hover:-translate-y-0.5 transition-all duration-300"
          >
            Conoce nuestros servicios
          </a>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div
        ref={chevronRef}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 opacity-0 transition-opacity duration-300"
      >
        <svg
          className="animate-bounce-chevron"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="rgba(16,74,111,0.4)"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </div>
    </section>
  );
}
