import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const specialties = [
  'Coordinadores, supervisores y jefes de área',
  'Gerentes de operaciones, planta, ventas, proyectos o recursos humanos',
  'Desarrollo de software, arquitectura tecnológica y ciberseguridad',
  'Ciencia de datos, analítica avanzada e inteligencia artificial',
  'Ingeniería especializada (mecatrónica, biotecnología, energía)',
  'Contadores senior, analistas financieros, compradores estratégicos',
  'Project managers, brand managers, ejecutivos de cuentas',
  'Responsables de calidad, mantenimiento, almacén o logística',
  'Perfiles híbridos: tecnología + negocio',
];

const processSteps = [
  'Nos dices el perfil, el presupuesto salarial y la urgencia',
  'Buscamos activamente (no esperamos a que apliquen)',
  'Entrevistamos técnicamente a cada candidato',
  'Te presentamos solo los que cumplen',
  'Tú decides. Si no hay match, seguimos buscando.',
];

const legalServices = [
  'Revisión y redacción de contratos laborales',
  'Defensa en juicios laborales',
  'Asesoría ante auditorías del IMSS, STPS y SAT',
  'Preparación y defensa ante inspecciones de la STPS',
  'Verificación de cumplimiento REPSE',
  'Documentación de jornadas, vacaciones y prestaciones',
  'Despidos procedentes y finiquitos correctos',
  'Trabajo con sindicatos',
  'Respuesta rápida por WhatsApp para urgencias',
];

export default function Services() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const block1Ref = useRef<HTMLDivElement>(null);
  const block2Ref = useRef<HTMLDivElement>(null);
  const block3Ref = useRef<HTMLDivElement>(null);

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

      // Service Block 1: text left, image right
      if (block1Ref.current) {
        const text1 = block1Ref.current.querySelector('.service-text');
        const img1 = block1Ref.current.querySelector('.service-image');
        gsap.from(text1, {
          x: -60,
          opacity: 0,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: { trigger: block1Ref.current, start: 'top 80%' },
        });
        gsap.from(img1, {
          x: 60,
          opacity: 0,
          scale: 0.95,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: { trigger: block1Ref.current, start: 'top 80%' },
        });
      }

      // Service Block 2: image left, text right
      if (block2Ref.current) {
        const text2 = block2Ref.current.querySelector('.service-text');
        const img2 = block2Ref.current.querySelector('.service-image');
        gsap.from(text2, {
          x: 60,
          opacity: 0,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: { trigger: block2Ref.current, start: 'top 80%' },
        });
        gsap.from(img2, {
          x: -60,
          opacity: 0,
          scale: 0.95,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: { trigger: block2Ref.current, start: 'top 80%' },
        });
      }

      // Service Block 3: text left, image right
      if (block3Ref.current) {
        const text3 = block3Ref.current.querySelector('.service-text');
        const img3 = block3Ref.current.querySelector('.service-image');
        gsap.from(text3, {
          x: -60,
          opacity: 0,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: { trigger: block3Ref.current, start: 'top 80%' },
        });
        gsap.from(img3, {
          x: 60,
          opacity: 0,
          scale: 0.95,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: { trigger: block3Ref.current, start: 'top 80%' },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="servicios"
      ref={sectionRef}
      className="bg-white w-full relative overflow-hidden"
      style={{ padding: 'clamp(60px, 8vh, 120px) clamp(20px, 5vw, 80px)' }}
    >
      {/* Decorative blob */}
      <div
        className="absolute -bottom-60 -left-40 w-[600px] h-[600px] rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(41, 125, 161, 0.03) 0%, transparent 70%)',
        }}
      />

      <div className="max-w-[1280px] mx-auto relative z-10">
        {/* Section Header */}
        <div ref={headerRef} className="text-center mb-16">
          <p className="font-body text-xs font-medium text-gorsa-light uppercase tracking-[0.15em] mb-4">
            NUESTROS SERVICIOS
          </p>
          <h2
            className="font-heading font-bold text-gorsa-dark leading-tight"
            style={{ fontSize: 'clamp(28px, 4vw, 48px)' }}
          >
            ¿Qué te está quitando el sueño hoy?
          </h2>
          <p className="font-body text-sm md:text-base text-[#555555] max-w-[600px] mx-auto mt-4">
            Cada servicio nace para enfrentar y ayudarte a solucionar un{' '}
            <em className="text-gorsa-dark" style={{ fontStyle: 'italic' }}>problema real</em>{' '}
            que vemos todos los días.
          </p>
        </div>

        {/* Service Block 1: Reclutamiento - Text Left, Image Right */}
        <div ref={block1Ref} className="grid grid-cols-1 lg:grid-cols-[55%_45%] gap-10 lg:gap-16 items-start mb-24">
          <div className="service-text">
            <h3
              className="font-heading font-bold text-gorsa-dark leading-tight"
              style={{ fontSize: 'clamp(22px, 3vw, 32px)' }}
            >
              Reclutamiento de personal
            </h3>
            <p className="font-body text-base md:text-lg text-gorsa-dark font-medium mt-3 leading-relaxed">
              El personal que necesitas existe, solo hace falta saber dónde buscar.
            </p>
            <p className="font-body text-sm md:text-base text-[#333333] leading-relaxed mt-4">
              ¿Necesitas un coordinador, un jefe de área, un gerente, un desarrollador, un científico de datos o alguien que entienda de inteligencia artificial y no encuentras? No es que no existan. Es que no sabes dónde y cómo buscar y no tienes tiempo para entrevistar a quince personas.
            </p>

            <h4 className="font-heading font-bold text-gorsa-dark text-lg mt-6">
              ¿En qué perfiles nos especializamos?
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 mt-3">
              {specialties.map((s) => (
                <div key={s} className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 bg-gorsa-remate rounded-sm mt-2 flex-shrink-0" />
                  <span className="font-body text-sm text-[#555555] leading-relaxed">{s}</span>
                </div>
              ))}
            </div>

            <h4 className="font-heading font-bold text-gorsa-dark text-lg mt-6">
              ¿Cómo funciona?
            </h4>
            <ol className="mt-3 space-y-2">
              {processSteps.map((step, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="font-heading font-bold text-gorsa-light text-sm flex-shrink-0 w-5">
                    {i + 1}.
                  </span>
                  <span className="font-body text-sm text-[#555555] leading-relaxed">{step}</span>
                </li>
              ))}
            </ol>
          </div>
          <div className="service-image">
            <img
              src="/assets/img-recruitment.jpg"
              alt="Reclutamiento profesional"
              className="w-full rounded-2xl shadow-[0_20px_60px_rgba(16,74,111,0.12)] object-cover"
              style={{ aspectRatio: '16/10' }}
            />
          </div>
        </div>

        {/* Service Block 2: Blindaje Legal - Image Left, Text Right */}
        <div ref={block2Ref} className="grid grid-cols-1 lg:grid-cols-[45%_55%] gap-10 lg:gap-16 items-start mb-24">
          <div className="service-image order-2 lg:order-1">
            <img
              src="/assets/img-legal.jpg"
              alt="Blindaje legal laboral"
              className="w-full rounded-2xl shadow-[0_20px_60px_rgba(16,74,111,0.12)] object-cover"
              style={{ aspectRatio: '16/10' }}
            />
          </div>
          <div className="service-text order-1 lg:order-2">
            <h3
              className="font-heading font-bold text-gorsa-dark leading-tight"
              style={{ fontSize: 'clamp(22px, 3vw, 32px)' }}
            >
              Blindaje legal laboral
            </h3>
            <p className="font-body text-base md:text-lg text-gorsa-dark font-medium mt-3 leading-relaxed">
              No esperes a que te demanden o auditen, para revisar si estás protegido.
            </p>
            <p className="font-body text-sm md:text-base text-[#333333] leading-relaxed mt-4">
              El sistema laboral mexicano está diseñado para que el empresario se sienta en falta. Una cláusula mal redactada, un registro omitido, una jornada no documentada, una NOM ignorada, etc. Cualquier detalle puede costarte cientos de miles de pesos.
            </p>

            <h4 className="font-heading font-bold text-gorsa-dark text-lg mt-6">
              ¿Qué te podemos ofrecer?
            </h4>
            <ul className="mt-3 space-y-2">
              {legalServices.map((s) => (
                <li key={s} className="flex items-start gap-2">
                  <svg className="w-4 h-4 text-gorsa-light mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2.5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="font-body text-sm text-[#555555] leading-relaxed">{s}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Service Block 3: Capacitación - Text Left, Image Right */}
        <div ref={block3Ref} className="grid grid-cols-1 lg:grid-cols-[55%_45%] gap-10 lg:gap-16 items-start">
          <div className="service-text">
            <h3
              className="font-heading font-bold text-gorsa-dark leading-tight"
              style={{ fontSize: 'clamp(22px, 3vw, 32px)' }}
            >
              Capacitación en recursos humanos
            </h3>
            <p className="font-body text-base md:text-lg text-gorsa-dark font-medium mt-3 leading-relaxed">
              Tu equipo no necesita más teoría. Necesita entender dónde está y qué hacer.
            </p>
            <p className="font-body text-sm md:text-base text-[#333333] leading-relaxed mt-4">
              Ofrecemos pláticas, talleres y capacitaciones presenciales o virtuales para empresarios, equipos y directivos de Pymes sobre temas laborales reales. Cada plática incluye material digital, plantillas descargables.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-6">
              {/* Blindaje Legal-Laboral */}
              <div>
                <h4 className="font-heading font-bold text-gorsa-dark text-base border-b-2 border-gorsa-remate pb-1 inline-block">
                  Blindaje Legal-Laboral
                </h4>
                <ul className="mt-3 space-y-1.5">
                  {[
                    'Contratos que protegen, no que expongan',
                    'Cómo despedir sin que te demanden',
                    'IMSS, SAT y STPS: lo que sí te pueden multar',
                    'La NOM-035 sin pánico para Pymes',
                    'STPS y REPSE: cómo no paralizar tu empresa',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="w-1 h-1 bg-gorsa-remate rounded-full mt-2 flex-shrink-0" />
                      <span className="font-body text-sm text-[#555555] leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Gestión de Personas */}
              <div>
                <h4 className="font-heading font-bold text-gorsa-dark text-base border-b-2 border-gorsa-remate pb-1 inline-block">
                  Gestión de Personas
                </h4>
                <ul className="mt-3 space-y-1.5">
                  {[
                    'Cómo liderar a la generación que no tolera lo que tú toleraste',
                    'Tu equipo no necesita motivación, necesita claridad',
                    'Cómo manejar al empleado difícil sin que te demande',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="w-1 h-1 bg-gorsa-remate rounded-full mt-2 flex-shrink-0" />
                      <span className="font-body text-sm text-[#555555] leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Contratación Inteligente */}
            <div className="mt-6">
              <h4 className="font-heading font-bold text-gorsa-dark text-base border-b-2 border-gorsa-remate pb-1 inline-block">
                Contratación Inteligente
              </h4>
              <ul className="mt-3 space-y-1.5">
                {[
                  'Contrata bien la primera vez: entrevistas que no mienten',
                  'Onboarding que retiene: qué hacer los primeros 90 días',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="w-1 h-1 bg-gorsa-remate rounded-full mt-2 flex-shrink-0" />
                    <span className="font-body text-sm text-[#555555] leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contexto Actual */}
            <div className="mt-6">
              <h4 className="font-heading font-bold text-gorsa-dark text-base border-b-2 border-gorsa-remate pb-1 inline-block">
                Contexto Actual
              </h4>
              <ul className="mt-3 space-y-1.5">
                {[
                  'TikTok, derechos laborales y tu empresa',
                  'IA en tu empresa: cuándo invertir y cuándo no',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="w-1 h-1 bg-gorsa-remate rounded-full mt-2 flex-shrink-0" />
                    <span className="font-body text-sm text-[#555555] leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="service-image">
            <img
              src="/assets/img-training.jpg"
              alt="Capacitación en recursos humanos"
              className="w-full rounded-2xl shadow-[0_20px_60px_rgba(16,74,111,0.12)] object-cover"
              style={{ aspectRatio: '16/10' }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
