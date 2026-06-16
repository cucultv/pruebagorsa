import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const faqs = [
  {
    q: '¿Por qué Gorsa?',
    a: 'Porque también somos empresarios. Entendemos el miedo y los problemas actuales en México.',
  },
  {
    q: '¿Solo trabajan con empresas grandes?',
    a: 'No. De hecho, preferimos trabajar con Pymes. Nosotros existimos para el empresario que está creciendo y necesita protección, pero no puede contratar a un abogado de tiempo completo.',
  },
  {
    q: '¿Qué pasa si ya me demandaron?',
    a: 'Primero: respira. Segundo: escríbenos por WhatsApp. Analizamos tu caso, revisamos tus documentos y te decimos honestamente qué tan complejo es y cuánto puede costarte.',
  },
  {
    q: '¿Y si la STPS ya me mandó una inspección?',
    a: 'Escríbenos inmediatamente. No firmes nada que no entiendas. Mándanos la notificación por WhatsApp y te decimos qué hacer en las primeras 24 horas.',
  },
  {
    q: '¿Cuánto tiempo tardan en cubrir una vacante?',
    a: 'Depende del perfil, nicho, situación geográfica, pero en general siempre seremos transparentes contigo sobre los tiempos para que soluciones tu situación de falta de personal.',
  },
  {
    q: '¿Si ya todo es IA por qué no saltar a ello?',
    a: 'La inteligencia artificial no soluciona todo, y quien te diga lo contrario, te está vendiendo humo. Ya hay empresas prometiendo que con IA vas a despedir a la mitad de tu equipo y reducir costos. Es falso, la IA es una herramienta poderosa, pero sin la gente correcta que la implemente, sin procesos claros y sin estrategia, se convierte en un gasto enorme. Nosotros no te vendemos futurismo. Te conseguimos al especialista en inteligencia artificial que sí va a generar resultados en tu empresa. Porque la tecnología sin la gente adecuada es solo un servidor caro en la nube.',
  },
  {
    q: '¿Por qué WhatsApp y no correo o llamada?',
    a: 'Porque así funciona el mundo hoy. El correo electrónico se volvió lento, frío y fácil de ignorar, las llamadas interrumpen. WhatsApp es rápido, directo y permite enviar documentos, audios y hacer videollamadas sin cambiar de aplicación. Además, respondemos en minutos, no en días, aunque si gustas que nos comuniquemos totalmente por email, está perfecto para nosotros.',
  },
];

function FAQItem({ question, answer, isOpen, onClick }: { question: string; answer: string; isOpen: boolean; onClick: () => void }) {
  const answerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!answerRef.current) return;
    if (isOpen) {
      gsap.to(answerRef.current, {
        height: 'auto',
        duration: 0.4,
        ease: 'power2.out',
      });
    } else {
      gsap.to(answerRef.current, {
        height: 0,
        duration: 0.4,
        ease: 'power2.out',
      });
    }
  }, [isOpen]);

  return (
    <div className="border-b border-black/5">
      <button
        onClick={onClick}
        className="w-full flex items-center justify-between py-6 text-left hover:bg-[rgba(16,74,111,0.03)] transition-colors duration-200 px-2 -mx-2 rounded-lg"
      >
        <span className="font-heading font-semibold text-gorsa-dark text-base md:text-lg pr-4">
          {question}
        </span>
        <span
          className="flex-shrink-0 text-gorsa-light transition-transform duration-300"
          style={{ transform: isOpen ? 'rotate(45deg)' : 'rotate(0deg)' }}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
            <line x1="12" y1="5" x2="12" y2="19" />
            <line x1="5" y1="12" x2="19" y2="12" />
          </svg>
        </span>
      </button>
      <div ref={answerRef} className="overflow-hidden" style={{ height: 0 }}>
        <p className="font-body text-sm md:text-base text-[#555555] leading-relaxed pb-6 px-2">
          {answer}
        </p>
      </div>
    </div>
  );
}

export default function FAQ() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const itemsRef = useRef<HTMLDivElement>(null);
  const [openIndex, setOpenIndex] = useState<number | null>(null);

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

      if (itemsRef.current) {
        const items = itemsRef.current.querySelectorAll('.border-b');
        gsap.from(items, {
          y: 30,
          opacity: 0,
          duration: 0.6,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: { trigger: itemsRef.current, start: 'top 85%' },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="faq"
      ref={sectionRef}
      className="bg-[#F5F5F5] w-full"
      style={{ padding: 'clamp(60px, 8vh, 120px) clamp(20px, 5vw, 80px)' }}
    >
      <div className="max-w-[800px] mx-auto">
        <div ref={headerRef} className="text-center mb-12">
          <p className="font-body text-xs font-medium text-gorsa-light uppercase tracking-[0.15em] mb-4">
            PREGUNTAS FRECUENTES
          </p>
          <h2
            className="font-heading font-bold text-gorsa-dark leading-tight"
            style={{ fontSize: 'clamp(28px, 4vw, 48px)' }}
          >
            Respuestas directas.{' '}
            <em className="text-gorsa-dark" style={{ fontStyle: 'italic' }}>Sin letras chiquitas.</em>
          </h2>
        </div>

        <div ref={itemsRef}>
          {faqs.map((faq, i) => (
            <FAQItem
              key={i}
              question={faq.q}
              answer={faq.a}
              isOpen={openIndex === i}
              onClick={() => setOpenIndex(openIndex === i ? null : i)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
