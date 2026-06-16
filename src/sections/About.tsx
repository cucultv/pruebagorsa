import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface StatItemProps {
  value: string;
  label: string;
  delay: number;
}

function StatItem({ value, label, delay }: StatItemProps) {
  const numberRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!numberRef.current) return;

    const isNumeric = /^[0-9]+/.test(value);
    if (isNumeric) {
      const numericPart = parseInt(value.match(/^[0-9]+/)?.[0] || '0', 10);
      const suffix = value.replace(/^[0-9]+/, '');
      const obj = { val: 0 };

      gsap.to(obj, {
        val: numericPart,
        duration: 1.5,
        delay,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: numberRef.current,
          start: 'top 75%',
          once: true,
        },
        onUpdate: () => {
          if (numberRef.current) {
            numberRef.current.textContent = Math.round(obj.val) + suffix;
          }
        },
      });
    }
  }, [value, delay]);

  return (
    <div className="text-center">
      <span
        ref={numberRef}
        className="block font-heading font-extrabold text-gorsa-remate"
        style={{ fontSize: 'clamp(36px, 4vw, 48px)' }}
      >
        {value}
      </span>
      <span className="block font-body text-sm text-white/70 mt-2">{label}</span>
    </div>
  );
}

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const introRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from(introRef.current, {
        y: 40,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 80%' },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const stats = [
    { value: '18+', label: 'Años de experiencia' },
    { value: '195+', label: 'Empresas protegidas' },
    { value: 'Mexicana', label: 'Empresa 100% mexicana' },
    { value: '<60 min', label: 'Respuesta en menos de 60 min' },
  ];

  return (
    <section
      id="nosotros"
      ref={sectionRef}
      className="bg-gorsa-dark w-full"
      style={{ padding: 'clamp(60px, 8vh, 100px) clamp(20px, 5vw, 80px)' }}
    >
      <div className="max-w-[1280px] mx-auto">
        <p
          ref={introRef}
          className="font-body text-base md:text-lg lg:text-xl text-white/90 text-center max-w-[800px] mx-auto leading-relaxed"
        >
          Gorsa Consulting existe con el único objetivo de ser una solución para empresas que están cansadas de sentirse solas frente al IMSS, el SAT, la STPS y las demandas laborales.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mt-12">
          {stats.map((stat, i) => (
            <StatItem key={stat.label} value={stat.value} label={stat.label} delay={0.15 * i} />
          ))}
        </div>
      </div>
    </section>
  );
}
