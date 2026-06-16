import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Problem() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const bodyRefs = useRef<(HTMLParagraphElement | null)[]>([]);
  const quoteRef = useRef<HTMLQuoteElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from(headingRef.current, {
        y: 40,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 80%' },
      });

      bodyRefs.current.forEach((p, i) => {
        if (p) {
          gsap.from(p, {
            y: 30,
            opacity: 0,
            duration: 0.7,
            delay: 0.12 * (i + 1),
            ease: 'power3.out',
            scrollTrigger: { trigger: sectionRef.current, start: 'top 80%' },
          });
        }
      });

      gsap.from(quoteRef.current, {
        x: -40,
        opacity: 0,
        duration: 0.9,
        delay: 0.4,
        ease: 'power3.out',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 80%' },
      });

      gsap.from(imageRef.current, {
        x: 60,
        opacity: 0,
        duration: 0.9,
        delay: 0.3,
        ease: 'power3.out',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 80%' },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative bg-white overflow-hidden"
      style={{ padding: 'clamp(60px, 8vh, 120px) clamp(20px, 5vw, 80px)' }}
    >
      {/* Decorative blob */}
      <div
        className="absolute -top-40 -right-40 w-[500px] h-[500px] rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(41, 125, 161, 0.04) 0%, transparent 70%)',
        }}
      />

      <div className="max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-[55%_45%] gap-10 lg:gap-16 items-center">
        {/* Text Column */}
        <div>
          <h2
            ref={headingRef}
            className="font-heading font-bold text-gorsa-dark leading-tight"
            style={{ fontSize: 'clamp(28px, 4vw, 48px)' }}
          >
            El pequeño y mediano empresario está solo, y el sistema lo sabe.
          </h2>

          <p
            ref={(el) => { bodyRefs.current[0] = el; }}
            className="font-body text-sm md:text-base text-[#333333] leading-relaxed mt-5"
          >
            Contratar y tener empleados se ha convertido en un riesgo legal. Despedir, en una apuesta y cumplir con cada normativa del IMSS, el SAT y la STPS se siente como caminar sobre vidrio. No es que no quieras hacer las cosas bien, es que nadie te enseñó cómo.
          </p>

          <p
            ref={(el) => { bodyRefs.current[1] = el; }}
            className="font-body text-sm md:text-base text-[#333333] leading-relaxed mt-4"
          >
            Mientras tanto, la STPS o el IMSS puede tocar tu puerta mañana sin avisar. Un inspector puede sellar tu empresa, revisar tus registros y multarte por una NOM o ley que ni siquiera sabías que te aplicaba. No tienes abogado de planta o no tienes departamento de recursos humanos.
          </p>

          <p
            ref={(el) => { bodyRefs.current[2] = el; }}
            className="font-body text-sm md:text-base text-[#333333] leading-relaxed mt-4"
          >
            Tus empleados, por su parte, aprenden sobre leyes laborales y demandar en redes sociales. Los influencers laborales venden resentimiento como si fuera justicia. Y tú, que solo querías emprender y hacer crecer tu empresa, terminas sintiéndote como el enemigo para el estado y de tus empleados.
          </p>

          <blockquote
            ref={quoteRef}
            className="mt-7 pl-5 border-l-[3px] border-gorsa-remate font-body text-base md:text-lg text-gorsa-dark italic leading-relaxed"
          >
            No debería ser así. No tienes que arriesgar tu patrimonio por no saber algo que nunca te explicaron.
          </blockquote>
        </div>

        {/* Image Column */}
        <div ref={imageRef} className="relative">
          <img
            src="/assets/img-problem.jpg"
            alt="Empresario preocupado ante documentos legales"
            className="w-full rounded-2xl shadow-[0_20px_60px_rgba(16,74,111,0.15)] object-cover"
            style={{ aspectRatio: '16/10' }}
          />
        </div>
      </div>
    </section>
  );
}
