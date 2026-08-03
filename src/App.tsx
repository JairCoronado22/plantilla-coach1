import { FormEvent, ReactNode, useMemo, useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Globe2,
  Instagram,
  Linkedin,
  Mail,
  Menu,
  Play,
  Star,
  TrendingUp,
  Users,
  X,
} from "lucide-react";
import { articles, clients, process, profile, services, stats } from "./data/site";

const navItems = [
  ["Inicio", "#inicio"],
  ["Sobre mí", "#sobre-mi"],
  ["Servicios", "#servicios"],
  ["Proceso", "#proceso"],
  ["Insights", "#insights"],
] as const;

function scrollTo(hash: string) {
  document.querySelector(hash)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeStep, setActiveStep] = useState(2);
  const [videoOpen, setVideoOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);

  const activeProcess = useMemo(() => process[activeStep], [activeStep]);

  function submitContact(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") || "");
    const email = String(data.get("email") || "");
    const message = String(data.get("message") || "");
    const subject = encodeURIComponent(`Consulta de marca personal — ${name || "Nuevo contacto"}`);
    const body = encodeURIComponent(`Nombre: ${name}\nCorreo: ${email}\n\n${message}`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  }

  return (
    <div className="min-h-screen bg-[#d9d4f4] text-ink selection:bg-purple-200 selection:text-purple-900">
      <main className="mx-auto max-w-[1480px] overflow-hidden bg-white shadow-[0_30px_90px_rgba(66,42,118,0.16)] xl:rounded-b-[34px]">
        <section id="inicio" className="relative overflow-hidden bg-[#17151c] text-white">
          <div className="absolute inset-0">
            <img
              src="/assets/hero.webp"
              alt="Valeria Soto, estratega de marca personal"
              className="h-full w-full object-cover object-[72%_28%] opacity-70 md:object-[68%_35%]"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black via-black/[0.70] to-purple-900/[0.25]" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_24%,rgba(141,85,231,.42),transparent_28%)]" />
          </div>

          <header className="relative z-30 px-4 pt-5 sm:px-7 lg:px-12">
            <div className="mx-auto flex max-w-[1320px] items-center justify-between rounded-full border border-white/[0.15] bg-black/[0.25] px-4 py-3 backdrop-blur-xl sm:px-6">
              <button className="group flex items-center gap-3" onClick={() => scrollTo("#inicio")}>
                <span className="grid h-9 w-9 place-items-center rounded-full border border-white/[0.25] bg-white/[0.10] text-sm font-bold">VS</span>
                <span className="font-display text-sm font-semibold tracking-tight sm:text-base">V/S Studio</span>
              </button>

              <nav className="hidden items-center gap-6 text-sm text-white/[0.78] lg:flex">
                {navItems.map(([label, href]) => (
                  <button key={href} className="transition hover:text-white" onClick={() => scrollTo(href)}>
                    {label}
                  </button>
                ))}
              </nav>

              <button
                onClick={() => setContactOpen(true)}
                className="hidden items-center gap-2 rounded-full border border-white/[0.25] bg-white/[0.10] px-5 py-2.5 text-sm font-semibold transition hover:bg-white hover:text-black sm:flex"
              >
                Agenda una sesión <ArrowRight size={16} />
              </button>

              <button
                className="grid h-10 w-10 place-items-center rounded-full border border-white/[0.20] bg-white/[0.10] lg:hidden"
                onClick={() => setMenuOpen(true)}
                aria-label="Abrir menú"
              >
                <Menu size={19} />
              </button>
            </div>
          </header>

          <div className="relative z-10 mx-auto flex min-h-[760px] max-w-[1320px] flex-col justify-center px-5 pb-28 pt-24 sm:px-8 lg:min-h-[820px] lg:px-12 lg:pt-20">
            <div className="max-w-[760px]">
              <span className="mb-5 inline-flex rounded-full border border-white/[0.18] bg-white/[0.08] px-4 py-2 text-xs font-semibold uppercase tracking-[.22em] text-white/[0.72] backdrop-blur">
                Personal Branding · Executive Presence
              </span>
              <h1 className="max-w-[760px] font-display text-[clamp(3.15rem,8.2vw,7.4rem)] font-extrabold leading-[.92] tracking-[-.065em]">
                Tu marca no necesita más ruido.
                <span className="block text-purple-300">Necesita dirección.</span>
              </h1>
              <p className="mt-7 max-w-[600px] text-base leading-7 text-white/[0.70] sm:text-lg">
                Acompaño a profesionales, líderes y fundadores a convertir experiencia en posicionamiento,
                visibilidad y oportunidades reales.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <button onClick={() => setContactOpen(true)} className="btn-light">
                  Solicitar diagnóstico <ArrowRight size={17} />
                </button>
                <button onClick={() => scrollTo("#sobre-mi")} className="btn-ghost-dark">
                  Conocer mi enfoque
                </button>
              </div>
            </div>
          </div>

          <div className="relative z-20 border-t border-white/[0.12] bg-black/[0.25] backdrop-blur-md">
            <div className="mx-auto grid max-w-[1320px] grid-cols-2 gap-px lg:grid-cols-4">
              {stats.map((stat, idx) => {
                const icons = [Users, TrendingUp, Star, Globe2];
                const Icon = icons[idx];
                return (
                  <div key={stat.label} className="flex min-h-[112px] items-center gap-4 border-white/[0.10] px-5 py-5 odd:border-r lg:border-r lg:last:border-r-0 sm:px-8">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-white/[0.15] bg-white/[0.07]">
                      <Icon size={17} />
                    </span>
                    <div>
                      <strong className="block font-display text-2xl text-white sm:text-3xl">{stat.value}</strong>
                      <span className="text-xs leading-4 text-white/[0.55] sm:text-sm">{stat.label}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <section className="bg-gradient-to-b from-purple-50 to-white px-5 py-16 sm:px-8 lg:px-12">
          <div className="mx-auto max-w-[1320px] text-center">
            <p className="mb-8 font-display text-xl font-semibold text-purple-600 sm:text-2xl">Clientes y colaboraciones</p>
            <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-5 sm:gap-x-12">
              {clients.map((client) => (
                <span key={client} className="text-sm font-bold tracking-[.12em] text-black/[0.30] transition hover:text-purple-600 sm:text-base">
                  {client}
                </span>
              ))}
            </div>
          </div>
        </section>

        <section id="sobre-mi" className="scroll-mt-24 bg-white px-5 py-24 sm:px-8 lg:px-12 lg:py-32">
          <div className="mx-auto grid max-w-[1320px] gap-14 lg:grid-cols-[1.05fr_.95fr] lg:items-end">
            <div>
              <SectionEyebrow>Sobre mí</SectionEyebrow>
              <h2 className="section-title max-w-[780px]">
                Estrategia para que tu nombre se convierta en una <span>marca reconocible.</span>
              </h2>
              <p className="mt-7 max-w-[680px] text-base leading-7 text-black/[0.58] sm:text-lg">
                Soy Valeria Soto, estratega de marca personal. Durante los últimos 9 años he trabajado con
                ejecutivos, consultores, creativos y fundadores que tenían experiencia, pero no una narrativa clara
                para comunicarla.
              </p>
              <p className="mt-4 max-w-[680px] text-base leading-7 text-black/[0.58] sm:text-lg">
                Mi enfoque une posicionamiento, contenido y presencia digital para construir una marca que se sienta
                auténtica, se entienda rápido y abra conversaciones correctas.
              </p>
              <button onClick={() => setContactOpen(true)} className="btn-purple mt-9">
                Conversemos <ArrowRight size={17} />
              </button>
            </div>

            <div className="grid gap-4 sm:grid-cols-[1.15fr_.85fr]">
              <div className="overflow-hidden rounded-[28px] bg-purple-100 shadow-card">
                <img src="/assets/hero.webp" alt="Valeria Soto" className="h-[430px] w-full object-cover object-top" />
              </div>
              <div className="flex flex-col gap-4">
                <div className="overflow-hidden rounded-[28px] bg-black shadow-card">
                  <img src="/assets/book.webp" alt="Libro sobre estrategia de marca" className="h-[205px] w-full object-cover opacity-90" />
                </div>
                <div className="flex min-h-[205px] flex-col justify-between rounded-[28px] border border-black/[0.07] bg-[#f8f6fb] p-6 shadow-card">
                  <span className="text-xs font-semibold uppercase tracking-[.18em] text-purple-600">Enfoque</span>
                  <p className="font-display text-2xl font-bold leading-tight">Claridad antes que volumen. Relevancia antes que alcance.</p>
                  <span className="text-sm text-black/[0.45]">Estrategia · narrativa · visibilidad</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="servicios" className="scroll-mt-24 bg-[#faf9fb] px-5 py-24 sm:px-8 lg:px-12 lg:py-28">
          <div className="mx-auto max-w-[1320px]">
            <div className="mb-12 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
              <div>
                <SectionEyebrow>Servicios</SectionEyebrow>
                <h2 className="section-title max-w-[680px]">Servicios de marca personal <span>diseñados alrededor de ti.</span></h2>
              </div>
              <p className="max-w-[360px] text-sm leading-6 text-black/[0.50] sm:text-base">
                Sesiones puntuales y procesos de acompañamiento para construir una marca con criterio y consistencia.
              </p>
            </div>

            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
              {services.map((service) => (
                <article
                  key={service.title}
                  className={`group overflow-hidden rounded-[26px] border p-4 transition duration-300 hover:-translate-y-1 hover:shadow-soft ${
                    service.featured
                      ? "border-purple-500 bg-purple-600 text-white"
                      : "border-black/[0.07] bg-white"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className={`rounded-full border px-3 py-1 text-xs ${service.featured ? "border-white/[0.25] text-white/[0.80]" : "border-black/[0.10] text-black/[0.45]"}`}>
                      {service.number}
                    </span>
                    <span className={`grid h-9 w-9 place-items-center rounded-full border ${service.featured ? "border-white/[0.20] bg-white text-purple-700" : "border-black/[0.08]"}`}>
                      <ArrowRight size={15} />
                    </span>
                  </div>
                  <h3 className={`mt-5 font-display text-2xl font-bold leading-tight ${service.featured ? "text-white" : "text-ink"}`}>{service.title}</h3>
                  <p className={`mt-3 min-h-[72px] text-sm leading-6 ${service.featured ? "text-white/[0.68]" : "text-black/[0.50]"}`}>{service.text}</p>
                  <div className="mt-5 overflow-hidden rounded-[20px]">
                    <img src={service.image} alt="" className="h-52 w-full object-cover transition duration-500 group-hover:scale-105" />
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="proceso" className="scroll-mt-24 bg-white px-5 py-24 sm:px-8 lg:px-12 lg:py-32">
          <div className="mx-auto max-w-[1320px]">
            <div className="mb-12 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <SectionEyebrow>Proceso</SectionEyebrow>
                <h2 className="section-title max-w-[630px]"><span>Mi proceso,</span> simplificado.</h2>
              </div>
              <button onClick={() => setContactOpen(true)} className="btn-purple self-start lg:self-auto">Ver disponibilidad <ArrowRight size={16} /></button>
            </div>

            <div className="grid gap-8 lg:grid-cols-[.9fr_1.1fr] lg:items-stretch">
              <div className="space-y-3">
                {process.map((item, idx) => {
                  const isActive = idx === activeStep;
                  return (
                    <button
                      key={item.title}
                      onClick={() => setActiveStep(idx)}
                      className={`w-full rounded-[18px] border px-5 py-5 text-left transition ${
                        isActive ? "border-ink bg-ink text-white shadow-card" : "border-black/[0.07] bg-white hover:border-purple-200 hover:bg-purple-50/[0.40]"
                      }`}
                    >
                      <span className="flex items-start justify-between gap-5">
                        <span>
                          <strong className={`block font-display text-base sm:text-lg ${isActive ? "text-white" : "text-ink"}`}>{item.title}</strong>
                          {isActive && <span className="mt-2 block max-w-[520px] text-sm leading-6 text-white/[0.62]">{item.text}</span>}
                        </span>
                        <span className={`mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-full border ${isActive ? "border-white/[0.18] bg-white text-black" : "border-black/[0.10]"}`}>
                          <ChevronRight size={15} />
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="relative min-h-[480px] overflow-hidden rounded-[30px] bg-black shadow-soft">
                <img src="/assets/identity.webp" alt="Proceso de estrategia de marca" className="absolute inset-0 h-full w-full object-cover opacity-75" />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/[0.20] to-purple-700/[0.15]" />
                <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
                  <span className="text-xs font-semibold uppercase tracking-[.18em] text-purple-300">Paso {activeStep + 1}</span>
                  <h3 className="mt-2 max-w-[520px] font-display text-3xl font-bold text-white sm:text-4xl">{activeProcess.title}</h3>
                  <p className="mt-3 max-w-[560px] text-sm leading-6 text-white/[0.65] sm:text-base">{activeProcess.text}</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-gradient-to-b from-purple-100 via-purple-50 to-white px-5 py-24 sm:px-8 lg:px-12 lg:py-28">
          <div className="mx-auto max-w-[1120px]">
            <button
              onClick={() => setVideoOpen(true)}
              className="group relative block w-full overflow-hidden rounded-[32px] bg-black text-left shadow-soft"
            >
              <img src="/assets/laptop.webp" alt="Behind the scenes de estrategia de marca" className="h-[360px] w-full object-cover opacity-75 transition duration-500 group-hover:scale-[1.02] sm:h-[520px]" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/[0.85] via-black/[0.10] to-transparent" />
              <span className="absolute left-1/2 top-1/2 grid h-20 w-20 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-white/[0.20] bg-white/[0.90] text-black shadow-xl transition group-hover:scale-110">
                <Play size={26} fill="currentColor" />
              </span>
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6 sm:p-9">
                <div>
                  <span className="text-xs uppercase tracking-[.18em] text-white/[0.55]">Behind the strategy</span>
                  <p className="mt-2 max-w-[560px] font-display text-2xl font-bold text-white sm:text-4xl">Cómo convierto experiencia profesional en una marca con dirección.</p>
                </div>
                <span className="hidden rounded-full border border-white/[0.20] px-4 py-2 text-sm text-white/[0.80] sm:block">Ver presentación</span>
              </div>
            </button>
          </div>
        </section>

        <section id="insights" className="scroll-mt-24 bg-white px-5 py-24 sm:px-8 lg:px-12 lg:py-28">
          <div className="mx-auto max-w-[1320px]">
            <div className="mb-12 text-center">
              <SectionEyebrow>Insights</SectionEyebrow>
              <h2 className="section-title mx-auto max-w-[760px]">Ideas y estrategias para construir <span>una marca que se recuerde.</span></h2>
            </div>
            <div className="grid gap-5 md:grid-cols-3">
              {articles.map((article) => (
                <article key={article.title} className="group rounded-[24px] border border-black/[0.07] bg-white p-4 shadow-card transition hover:-translate-y-1">
                  <div className="overflow-hidden rounded-[18px]">
                    <img src={article.image} alt="" className="h-56 w-full object-cover transition duration-500 group-hover:scale-105" />
                  </div>
                  <span className="mt-5 block text-xs font-semibold uppercase tracking-[.14em] text-black/[0.35]">{article.date}</span>
                  <h3 className="mt-2 font-display text-xl font-bold leading-tight sm:text-2xl">{article.title}</h3>
                  <button className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-purple-700">Leer insight <ArrowRight size={15} /></button>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="overflow-hidden bg-white px-5 pb-0 pt-24 sm:px-8 lg:px-12 lg:pt-28">
          <div className="mx-auto max-w-[1320px] border-t border-black/[0.10] pt-9">
            <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
              <nav className="flex flex-wrap gap-x-7 gap-y-3 text-sm text-black/[0.52]">
                {navItems.map(([label, href]) => (
                  <button key={href} onClick={() => scrollTo(href)} className="hover:text-purple-700">{label}</button>
                ))}
              </nav>
              <a href={`mailto:${profile.email}`} className="inline-flex items-center gap-2 text-sm font-semibold"><Mail size={16} /> {profile.email}</a>
            </div>

            <div className="mt-12 flex items-end gap-4 overflow-hidden border-b border-black/[0.10] pb-5">
              <h2 className="whitespace-nowrap font-display text-[clamp(5rem,17vw,14rem)] font-extrabold leading-[.75] tracking-[-.085em] text-black">Valeria</h2>
              <span className="whitespace-nowrap font-display text-[clamp(5rem,17vw,14rem)] font-extrabold leading-[.75] tracking-[-.085em] text-black/[0.18]">Soto</span>
            </div>

            <div className="flex flex-col gap-5 py-7 text-xs text-black/[0.45] sm:flex-row sm:items-center sm:justify-between">
              <span>© 2026 Valeria Soto Studio</span>
              <div className="flex items-center gap-4">
                <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={17} /></a>
                <a href={profile.instagram} target="_blank" rel="noreferrer" aria-label="Instagram"><Instagram size={17} /></a>
                <span>{profile.location}</span>
              </div>
            </div>
          </div>
        </section>
      </main>

      {menuOpen && (
        <div className="fixed inset-0 z-50 bg-black/[0.65] p-4 backdrop-blur-sm lg:hidden" onClick={() => setMenuOpen(false)}>
          <div className="ml-auto w-full max-w-sm rounded-[28px] bg-white p-5 shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between">
              <strong className="font-display text-lg">V/S Studio</strong>
              <button className="grid h-10 w-10 place-items-center rounded-full border border-black/[0.10]" onClick={() => setMenuOpen(false)} aria-label="Cerrar menú"><X size={18} /></button>
            </div>
            <nav className="mt-7 grid gap-2">
              {navItems.map(([label, href]) => (
                <button key={href} className="flex items-center justify-between rounded-2xl px-4 py-4 text-left font-medium hover:bg-purple-50" onClick={() => { scrollTo(href); setMenuOpen(false); }}>
                  {label} <ChevronRight size={16} />
                </button>
              ))}
            </nav>
            <button className="btn-purple mt-5 w-full" onClick={() => { setMenuOpen(false); setContactOpen(true); }}>Solicitar diagnóstico <ArrowRight size={16} /></button>
          </div>
        </div>
      )}

      {videoOpen && (
        <Modal onClose={() => setVideoOpen(false)}>
          <div className="overflow-hidden rounded-[24px] bg-black">
            <div className="relative">
              <img src="/assets/laptop.webp" alt="Presentación de marca" className="h-[300px] w-full object-cover opacity-70 sm:h-[460px]" />
              <div className="absolute inset-0 grid place-items-center">
                <span className="grid h-20 w-20 place-items-center rounded-full bg-white text-black"><Play size={28} fill="currentColor" /></span>
              </div>
            </div>
            <div className="p-6 text-white sm:p-8">
              <span className="text-xs uppercase tracking-[.18em] text-purple-300">Video demo</span>
              <h3 className="mt-2 font-display text-2xl font-bold sm:text-3xl">Behind the strategy</h3>
              <p className="mt-3 max-w-2xl text-sm leading-6 text-white/[0.60]">Este bloque está preparado para reemplazarse por un video real de YouTube, Vimeo o una pieza de presentación del profesional.</p>
            </div>
          </div>
        </Modal>
      )}

      {contactOpen && (
        <Modal onClose={() => setContactOpen(false)}>
          <div className="grid overflow-hidden rounded-[26px] bg-white md:grid-cols-[.8fr_1.2fr]">
            <div className="bg-ink p-7 text-white sm:p-9">
              <span className="text-xs font-semibold uppercase tracking-[.18em] text-purple-300">Contacto</span>
              <h3 className="mt-3 font-display text-3xl font-bold text-white">Cuéntame qué quieres construir.</h3>
              <p className="mt-4 text-sm leading-6 text-white/[0.58]">El formulario abre tu cliente de correo con el mensaje listo. Es una solución 100% frontend.</p>
              <ul className="mt-7 space-y-3 text-sm text-white/[0.70]">
                <li className="flex items-center gap-2"><CheckCircle2 size={16} className="text-purple-300" /> Respuesta en 1–2 días hábiles</li>
                <li className="flex items-center gap-2"><CheckCircle2 size={16} className="text-purple-300" /> Sesiones online</li>
                <li className="flex items-center gap-2"><CheckCircle2 size={16} className="text-purple-300" /> Latinoamérica</li>
              </ul>
            </div>
            <form onSubmit={submitContact} className="p-7 sm:p-9">
              <div className="grid gap-4">
                <label className="field-label">Nombre<input name="name" required className="field-input" placeholder="Tu nombre" /></label>
                <label className="field-label">Correo<input name="email" type="email" required className="field-input" placeholder="tu@correo.com" /></label>
                <label className="field-label">¿Qué necesitas?<textarea name="message" required className="field-input min-h-32 resize-none" placeholder="Cuéntame brevemente sobre tu objetivo..." /></label>
              </div>
              <button type="submit" className="btn-purple mt-5 w-full">Preparar mensaje <Mail size={16} /></button>
            </form>
          </div>
        </Modal>
      )}
    </div>
  );
}

function SectionEyebrow({ children }: { children: ReactNode }) {
  return (
    <div className="mb-4 flex items-center gap-3 text-xs font-semibold uppercase tracking-[.16em] text-black/[0.50]">
      <span className="h-px w-8 bg-black/[0.45]" /> {children}
    </div>
  );
}

function Modal({ children, onClose }: { children: ReactNode; onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-[70] grid place-items-center overflow-y-auto bg-black/[0.65] p-4 backdrop-blur-sm" onClick={onClose}>
      <div className="relative w-full max-w-4xl" onClick={(e) => e.stopPropagation()}>
        <button onClick={onClose} className="absolute right-3 top-3 z-10 grid h-10 w-10 place-items-center rounded-full bg-white/[0.90] text-black shadow" aria-label="Cerrar">
          <X size={18} />
        </button>
        {children}
      </div>
    </div>
  );
}

export default App;
