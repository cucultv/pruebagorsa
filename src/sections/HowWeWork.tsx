import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const steps = [
  {
    num: '01',
    title: 'Nos escribes por WhatsApp',
    desc: 'Cuéntanos en dos líneas qué te preocupa. "Necesito un gerente de planta", "Me demandaron", "La STPS me mandó una multa". Respondemos en minutos, no en días.',
  },
  {
    num: '02',
    title: 'Platicamos veinte minutos (gratis)',
    desc: 'Videollamada o audio de WhatsApp. Te escuchamos, entendemos y te decimos honestamente si podemos ayudarte, directo y sin compromiso.',
  },
  {
    num: '03',
    title: 'Te damos una propuesta clara',
    desc: 'Proceso real, precio real, tiempo real, sin letras chiquitas. Si es reclutamiento, te decimos cuánto cuesta y en cuánto tiempo tienes al especialista.',
  },
  {
    num: '04',
    title: 'Empezamos y te mantenemos informado',
    desc: 'No desaparecemos, te escribimos con avances. Si surge algo, te avisamos antes de que sea un problema. Eso es blindaje: prevenir, no reacción.',
  },
];

const WHATSAPP_URL = 'https://wa.me/5210000000000';

export default function HowWeWork() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from(headerRef.current, {
        y: 40,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 80%' },
      });

      cardsRef.current.forEach((card, i) => {
        if (card) {
          gsap.from(card, {
            y: 60,
            opacity: 0,
            duration: 0.7,
            delay: 0.15 * i,
            ease: 'power3.out',
            scrollTrigger: { trigger: sectionRef.current, start: 'top 75%' },
          });

          const numEl = card.querySelector('.step-num');
          if (numEl) {
            gsap.from(numEl, {
              scale: 0.5,
              opacity: 0,
              duration: 0.5,
              delay: 0.15 * i + 0.2,
              ease: 'back.out(1.7)',
              scrollTrigger: { trigger: sectionRef.current, start: 'top 75%' },
            });
          }
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="bg-[#F5F5F5] w-full"
      style={{ padding: 'clamp(60px, 8vh, 120px) clamp(20px, 5vw, 80px)' }}
    >
      <div className="max-w-[1280px] mx-auto">
        <div ref={headerRef} className="text-center mb-16">
          <h2
            className="font-heading font-bold text-gorsa-dark leading-tight"
            style={{ fontSize: 'clamp(28px, 4vw, 48px)' }}
          >
            Cómo trabajamos
          </h2>
          <p className="font-body text-base md:text-lg text-[#333333] max-w-[700px] mx-auto mt-4 leading-relaxed">
            Es simple, no pedimos quince reuniones, cientos de correos, ni un diagnóstico de tres meses.{' '}
            <em className="text-gorsa-dark font-medium not-italic" style={{ fontStyle: 'italic' }}>
              Tu tiempo es valioso.
            </em>
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-8">
          {steps.map((step, i) => (
            <div
              key={step.num}
              ref={(el) => { cardsRef.current[i] = el; }}
              className="relative bg-white rounded-2xl p-8 shadow-[0_4px_24px_rgba(0,0,0,0.06)] hover:-translate-y-1 hover:shadow-[0_12px_40px_rgba(0,0,0,0.1)] transition-all duration-300"
            >
              <span
                className="step-num absolute top-4 right-6 font-heading font-extrabold text-gorsa-light/30 leading-none select-none"
                style={{ fontSize: '64px' }}
              >
                {step.num}
              </span>
              <h3 className="font-heading font-bold text-gorsa-dark text-lg mt-12 relative z-10">
                {step.title}
              </h3>
              <p className="font-body text-sm text-[#555555] leading-relaxed mt-3 relative z-10">
                {step.desc}
              </p>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 bg-gorsa-remate text-gorsa-dark font-heading font-bold text-base rounded-lg hover:bg-[#FFD633] hover:-translate-y-0.5 hover:shadow-[0_8px_25px_rgba(255,188,0,0.35)] transition-all duration-300"
          >
            Inicia tu consulta ahora
          </a>
        </div>
      </div>
    </section>
  );
}
