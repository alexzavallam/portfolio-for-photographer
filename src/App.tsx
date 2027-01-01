import { useState, useEffect } from "react";

const GALLERY = [
  {
    id: 1,
    category: "Retrato",
    src: "https://images.unsplash.com/photo-1440589473619-3cde28941638?w=800&h=1100&fit=crop&auto=format",
    alt: "Mujer con labial rojo, luz dramática",
    aspect: "tall",
  },
  {
    id: 2,
    category: "Editorial",
    src: "https://images.unsplash.com/photo-1669651970700-9ed6098002d5?w=800&h=600&fit=crop&auto=format",
    alt: "Persona en vestido blanco, luz etérea",
    aspect: "wide",
  },
  {
    id: 3,
    category: "Paisaje",
    src: "https://images.unsplash.com/photo-1637449536946-22ba04e457a9?w=800&h=600&fit=crop&auto=format",
    alt: "Campo brumoso con árboles al fondo",
    aspect: "wide",
  },
  {
    id: 4,
    category: "Retrato",
    src: "https://images.unsplash.com/photo-1563170446-9c3c0622d8a9?w=800&h=1100&fit=crop&auto=format",
    alt: "Mujer con ojos azules, retrato íntimo",
    aspect: "tall",
  },
  {
    id: 5,
    category: "Paisaje",
    src: "https://images.unsplash.com/photo-1658568448683-94f0ed046df6?w=800&h=1100&fit=crop&auto=format",
    alt: "Sendero con árboles, atmósfera otoñal",
    aspect: "tall",
  },
  {
    id: 6,
    category: "Editorial",
    src: "https://images.unsplash.com/photo-1611367540736-b1b38aff784b?w=800&h=600&fit=crop&auto=format",
    alt: "Mujer con top amarillo, luz natural",
    aspect: "wide",
  },
  {
    id: 7,
    category: "Retrato",
    src: "https://images.unsplash.com/photo-1658336842029-b24b44a1e75f?w=800&h=1100&fit=crop&auto=format",
    alt: "Persona con cabello rojo, expresión intensa",
    aspect: "tall",
  },
  {
    id: 8,
    category: "Editorial",
    src: "https://images.unsplash.com/photo-1695114584354-13e1910d491b?w=800&h=600&fit=crop&auto=format",
    alt: "Figura solitaria ante edificio nocturno",
    aspect: "wide",
  },
  {
    id: 9,
    category: "Paisaje",
    src: "https://images.unsplash.com/photo-1464973184257-e8780a4bb226?w=1200&h=600&fit=crop&auto=format",
    alt: "Panorámica de montaña al atardecer",
    aspect: "wide",
  },
];

const CATEGORIES = ["Todos", "Retrato", "Editorial", "Paisaje"];

export default function App() {
  const [active, setActive] = useState("Todos");
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const filtered = active === "Todos" ? GALLERY : GALLERY.filter((g) => g.category === active);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <div className="min-h-full bg-[#0c0b09] text-[#f0ebe3] overflow-x-hidden">

      {/* ── NAV ── */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled ? "bg-[#0c0b09]/90 backdrop-blur-sm border-b border-[#2a2724]" : ""
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 h-16 flex items-center justify-between">
          <a href="#" className="font-['Fraunces'] text-lg tracking-wide text-[#f0ebe3]">
            Alex&nbsp;Zavalla
          </a>
          <nav className="hidden md:flex items-center gap-10 text-sm tracking-widest uppercase text-[#8a8278]">
            {["Galería", "Sobre mí", "Contacto"].map((l) => (
              <a
                key={l}
                href={`#${l.toLowerCase().replace(" ", "-")}`}
                className="hover:text-[#f0ebe3] transition-colors duration-200"
              >
                {l}
              </a>
            ))}
          </nav>
          <button
            className="md:hidden text-[#8a8278] hover:text-[#f0ebe3]"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Menú"
          >
            <svg width="22" height="16" viewBox="0 0 22 16" fill="none">
              <line x1="0" y1="1" x2="22" y2="1" stroke="currentColor" strokeWidth="1.5" />
              <line x1="0" y1="8" x2="22" y2="8" stroke="currentColor" strokeWidth="1.5" />
              <line x1="0" y1="15" x2="22" y2="15" stroke="currentColor" strokeWidth="1.5" />
            </svg>
          </button>
        </div>
        {menuOpen && (
          <div className="md:hidden bg-[#0c0b09] border-t border-[#2a2724] px-6 py-6 flex flex-col gap-5 text-sm tracking-widest uppercase text-[#8a8278]">
            {["Galería", "Sobre mí", "Contacto"].map((l) => (
              <a
                key={l}
                href={`#${l.toLowerCase().replace(" ", "-")}`}
                onClick={() => setMenuOpen(false)}
                className="hover:text-[#f0ebe3] transition-colors"
              >
                {l}
              </a>
            ))}
          </div>
        )}
      </header>

      {/* ── HERO ── */}
      <section className="relative h-screen min-h-[600px] flex items-end overflow-hidden">
        <div className="absolute inset-0 bg-[#141310]">
          <img
            src="https://images.unsplash.com/photo-1729281528419-6670ea94bc49?w=1600&h=1100&fit=crop&auto=format"
            alt="Retrato cinematográfico, mujer en luz suave"
            className="w-full h-full object-cover opacity-60"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0c0b09] via-[#0c0b09]/30 to-transparent" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 pb-20 w-full">
          <p className="text-xs tracking-[0.3em] uppercase text-[#c4a46b] mb-4">
            Fotografía · Filmmaking · Narrativa visual
          </p>
          <h1
            className="font-['Fraunces'] font-light text-[clamp(3rem,9vw,8rem)] leading-[0.95] tracking-tight text-[#f0ebe3]"
            style={{ fontStyle: "italic" }}
          >
            La luz<br />que permanece
          </h1>
          <p className="mt-6 text-[#8a8278] text-sm tracking-wide max-w-xs">
            Un espacio en desarrollo para reunir fotografía, proyectos audiovisuales y experimentación visual.
          </p>

          <div className="mt-12 flex items-center gap-3 text-[#8a8278]">
            <div className="w-8 h-px bg-[#c4a46b]" />
            <span className="text-xs tracking-widest uppercase">Desplazar</span>
          </div>
        </div>

        {/* side label */}
        <div className="absolute right-8 top-1/2 -translate-y-1/2 hidden lg:flex flex-col items-center gap-3">
          <div className="w-px h-16 bg-[#2a2724]" />
          <span
            className="text-[10px] tracking-[0.25em] uppercase text-[#8a8278]"
            style={{ writingMode: "vertical-lr" }}
          >
            Alexis Zavalla · Portfolio
          </span>
          <div className="w-px h-16 bg-[#2a2724]" />
        </div>
      </section>

      {/* ── GALLERY ── */}
      <section id="galería" className="max-w-7xl mx-auto px-6 md:px-12 py-28">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          <div>
            <p className="text-xs tracking-[0.3em] uppercase text-[#c4a46b] mb-3">Imágenes de referencia</p>
            <h2 className="font-['Fraunces'] font-light text-[clamp(2rem,5vw,4rem)] leading-none">
              Selección
            </h2>
          </div>
          <div className="flex gap-1 flex-wrap">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setActive(cat)}
                className={`px-4 py-2 text-xs tracking-widest uppercase transition-all duration-200 border ${
                  active === cat
                    ? "border-[#c4a46b] text-[#c4a46b] bg-[#c4a46b]/5"
                    : "border-[#2a2724] text-[#8a8278] hover:border-[#8a8278] hover:text-[#f0ebe3]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="columns-1 sm:columns-2 lg:columns-3 gap-3 space-y-3">
          {filtered.map((img) => (
            <div
              key={img.id}
              className="break-inside-avoid overflow-hidden bg-[#141310] group cursor-pointer"
            >
              <div className="relative overflow-hidden">
                <img
                  src={img.src}
                  alt={img.alt}
                  className="w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  style={{ aspectRatio: img.aspect === "tall" ? "4/5" : "3/2" }}
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-500" />
                <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300 bg-gradient-to-t from-black/80 to-transparent">
                  <span className="text-xs tracking-widest uppercase text-[#c4a46b]">
                    {img.category}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── ABOUT ── */}
      <section id="sobre-mí" className="border-t border-[#2a2724] py-28">
        <div className="max-w-7xl mx-auto px-6 md:px-12 grid md:grid-cols-[5fr_7fr] gap-16 items-center">
          <div className="relative">
            <div className="bg-[#141310] overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1736262709302-63248af6b05e?w=700&h=900&fit=crop&auto=format"
                alt="Fotógrafo en ambiente oscuro y cinematográfico"
                className="w-full object-cover"
                style={{ aspectRatio: "7/9" }}
              />
            </div>
            <div
              className="absolute -bottom-6 -right-6 w-32 h-32 border border-[#c4a46b]/30 hidden md:block"
              aria-hidden
            />
          </div>

          <div className="md:pl-8">
            <p className="text-xs tracking-[0.3em] uppercase text-[#c4a46b] mb-5">Sobre mí</p>
            <h2 className="font-['Fraunces'] font-light text-[clamp(1.75rem,4vw,3.25rem)] leading-[1.1] mb-8">
              Creo imágenes que duran
              <em className="block not-italic text-[#8a8278]">más que el momento.</em>
            </h2>
            <div className="space-y-4 text-[#8a8278] text-sm leading-relaxed max-w-md">
              <p>
                Trabajo entre fotografía, filmmaking y tecnología. Me interesa construir relatos visuales
                con una mirada editorial y conectar la creatividad con herramientas digitales.
              </p>
              <p>
                Este portafolio se encuentra en desarrollo. Las imágenes actuales son referencias visuales
                de muestra y deben sustituirse por fotografías propias antes de presentar el sitio
                como una selección de trabajos realizados.
              </p>
            </div>

            <div className="mt-12 grid grid-cols-3 gap-6 border-t border-[#2a2724] pt-10">
              {[
                ["Foto", "Fotografía"],
                ["Film", "Filmmaking"],
                ["Tech", "Tecnología"],
              ].map(([n, l]) => (
                <div key={l}>
                  <p className="font-['Fraunces'] text-3xl font-light text-[#c4a46b]">{n}</p>
                  <p className="text-xs text-[#8a8278] mt-1 leading-snug">{l}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── SERVICES ── */}
      <section className="border-t border-[#2a2724] py-28 bg-[#0f0e0c]">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <p className="text-xs tracking-[0.3em] uppercase text-[#c4a46b] mb-5">Áreas de interés</p>
          <h2 className="font-['Fraunces'] font-light text-[clamp(1.75rem,4vw,3rem)] mb-16 max-w-lg leading-snug">
            Cada proyecto, una colaboración
          </h2>

          <div className="grid md:grid-cols-3 gap-px bg-[#2a2724]">
            {[
              {
                title: "Retrato Editorial",
                desc: "Sesiones íntimas o de alta producción para publicaciones, marcas personales y artistas.",
                index: "01",
              },
              {
                title: "Fotografía de Moda",
                desc: "Campaña, lookbook o contenido de temporada. Trabajo con equipos de dirección de arte o aporto concepto propio.",
                index: "02",
              },
              {
                title: "Paisaje & Arquitectura",
                desc: "Larga exposición, golden hour y localizaciones remotas. Para proyectos editoriales, inmobiliaria de lujo o coleccionismo.",
                index: "03",
              },
            ].map((s) => (
              <div key={s.index} className="bg-[#0f0e0c] p-8 md:p-10 group hover:bg-[#141310] transition-colors duration-300">
                <span className="text-xs tracking-widest text-[#2a2724] font-['Fraunces'] italic group-hover:text-[#c4a46b] transition-colors">
                  {s.index}
                </span>
                <h3 className="font-['Fraunces'] font-light text-xl mt-6 mb-4 text-[#f0ebe3]">
                  {s.title}
                </h3>
                <p className="text-sm text-[#8a8278] leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CONTACT ── */}
      <section id="contacto" className="border-t border-[#2a2724] py-28">
        <div className="max-w-7xl mx-auto px-6 md:px-12 grid md:grid-cols-[1fr_1fr] gap-20">
          <div>
            <p className="text-xs tracking-[0.3em] uppercase text-[#c4a46b] mb-5">Contacto</p>
            <h2 className="font-['Fraunces'] font-light text-[clamp(1.75rem,4vw,3rem)] leading-snug mb-8">
              Hablemos de tu proyecto
            </h2>
            <p className="text-sm text-[#8a8278] max-w-xs leading-relaxed mb-12">
              Este formulario es una demostración de interfaz. El envío de mensajes todavía no está conectado.
            </p>

            <div className="space-y-5 text-sm">
              {[
                ["GitHub", "github.com/alexzavallam"],
              ].map(([label, val]) => (
                <div key={label} className="flex gap-6 items-baseline">
                  <span className="text-[#8a8278] text-xs tracking-widest uppercase w-20">{label}</span>
                  <span className="text-[#f0ebe3]">{val}</span>
                </div>
              ))}
            </div>
          </div>

          <div>
            {sent ? (
              <div className="h-full flex flex-col justify-center">
                <div className="w-10 h-px bg-[#c4a46b] mb-6" />
                <p className="font-['Fraunces'] italic text-2xl text-[#f0ebe3] mb-3">
                  Vista previa completada.
                </p>
                <p className="text-sm text-[#8a8278]">
                  Esta es solo una demostración: el formulario no envía ni almacena mensajes. Puedes contactarme mediante GitHub.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                {[
                  { id: "name", label: "Nombre", type: "text", placeholder: "Tu nombre" },
                  { id: "email", label: "Email", type: "email", placeholder: "tu@email.com" },
                ].map((f) => (
                  <div key={f.id}>
                    <label htmlFor={f.id} className="block text-xs tracking-widest uppercase text-[#8a8278] mb-2">
                      {f.label}
                    </label>
                    <input
                      id={f.id}
                      type={f.type}
                      required
                      placeholder={f.placeholder}
                      value={formData[f.id as "name" | "email"]}
                      onChange={(e) => setFormData({ ...formData, [f.id]: e.target.value })}
                      className="w-full bg-transparent border-b border-[#2a2724] py-3 text-sm text-[#f0ebe3] placeholder-[#3a3732] outline-none focus:border-[#c4a46b] transition-colors duration-200"
                    />
                  </div>
                ))}
                <div>
                  <label htmlFor="contact-message" className="block text-xs tracking-widest uppercase text-[#8a8278] mb-2">
                    Mensaje
                  </label>
                  <textarea
                    id="contact-message"
                    required
                    rows={4}
                    placeholder="Cuéntame sobre tu proyecto..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full bg-transparent border-b border-[#2a2724] py-3 text-sm text-[#f0ebe3] placeholder-[#3a3732] outline-none focus:border-[#c4a46b] transition-colors duration-200 resize-none"
                  />
                </div>
                <button
                  type="submit"
                  className="mt-4 inline-flex items-center gap-4 text-sm tracking-widest uppercase text-[#c4a46b] hover:text-[#f0ebe3] transition-colors group"
                >
                  Enviar mensaje
                  <span className="block w-8 h-px bg-current group-hover:w-14 transition-all duration-300" />
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="border-t border-[#2a2724] py-8">
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-[#3a3732] tracking-widest uppercase">
          <span>© Alexis Zavalla · Portfolio en desarrollo</span>
          <span className="font-['Fraunces'] italic text-[#8a8278] normal-case tracking-normal text-sm">
            La luz que permanece
          </span>
        </div>
      </footer>
    </div>
  );
}
