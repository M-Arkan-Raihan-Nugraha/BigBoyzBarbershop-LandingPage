import { useState, useEffect } from "react";

/* ─────────────────────────── DATA ─────────────────────────── */

const SERVICES = {
  hair: [
    {
      name: "Big Boyz Package",
      price: "IDR 80.000",
      desc: "Haircut, hairwash, hot towel, styling",
      image: "/images/bigboyz-package.png",
      popular: true,
    },
    {
      name: "Long Hair Package",
      price: "IDR 90.000",
      desc: "Long haircut, hairwash, hot towel, styling",
      image: "/images/longhair-package.png",
      popular: false,
    },
    {
      name: "Wash & Style",
      price: "IDR 25.000",
      desc: "Hairwash dan styling",
      image: "/images/wash-style.png",
      popular: false,
    },
  ],
  grooming: [
    {
      name: "Shaving",
      price: "IDR 30.000",
      desc: "Shaving beard + hot towel",
      image: "/images/shaving.png",
      popular: false,
    },
    {
      name: "Head Massage",
      price: "IDR 40.000",
      desc: "20 menit relaksasi",
      image: "/images/head-massage.png",
      popular: false,
    },
  ],
  coloring: [
    {
      name: "Hair Tattoo",
      price: "IDR 30.000 / sisi",
      desc: "Desain eksklusif di sisi rambut",
      image: "/images/hair-tatto.png",
      popular: false,
    },
    {
      name: "Toning",
      price: "IDR 80.000",
      desc: "Menutupi uban – black & dark brown",
      image: "/images/toning.png",
      popular: false,
    },
    {
      name: "Basic Color",
      price: "IDR 200.000",
      desc: "Pewarnaan dasar profesional",
      image: "/images/basic-color.png",
      popular: false,
    },
    {
      name: "Fashion Color",
      price: "IDR 400.000 – 600.000",
      desc: "Warna fashion premium ekspresif",
      image: "/images/fashion-color.png",
      popular: true,
    },
  ],
};

const NAV_LINKS = [
  { label: "Home", href: "#hero" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Location", href: "#location" },
  { label: "Contact", href: "#contact" },
];

/* ─────────────────────────── COMPONENTS ─────────────────────────── */

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-black/95 backdrop-blur-md border-b border-white/10 shadow-2xl"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <a href="#hero" className="flex items-center gap-3 group">
          <div className="w-10 h-10 flex items-center justify-center rounded overflow-hidden shadow-lg group-hover:scale-110 transition-transform duration-300">
            <img src="/images/logo.jpg" alt="Big Boyz" className="w-full h-full object-cover" />
          </div>
          <div>
            <div className="font-oswald font-bold text-white text-base leading-none tracking-widest uppercase">
              Big Boyz
            </div>
            <div className="text-[10px] text-[#C8102E] font-oswald tracking-[0.3em] uppercase leading-none mt-0.5">
              Barbershop
            </div>
          </div>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="hover-underline font-oswald text-sm tracking-widest text-gray-300 hover:text-white uppercase transition-colors duration-300"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* CTA */}
        <a
          href="https://wa.me/6287775931666"
          target="_blank"
          rel="noopener noreferrer"
          className="hidden md:flex items-center gap-2 bg-[#C8102E] hover:bg-[#9B0B22] text-white font-oswald text-sm tracking-widest uppercase px-5 py-2.5 transition-all duration-300 hover:shadow-lg hover:shadow-red-900/50 hover:-translate-y-0.5"
        >
          <span>Book Now</span>
        </a>

        {/* Hamburger */}
        <button
          className="md:hidden flex flex-col gap-1.5 p-2"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span
            className={`block w-6 h-0.5 bg-white transition-all duration-300 ${menuOpen ? "rotate-45 translate-y-2" : ""}`}
          />
          <span
            className={`block w-6 h-0.5 bg-white transition-all duration-300 ${menuOpen ? "opacity-0" : ""}`}
          />
          <span
            className={`block w-6 h-0.5 bg-white transition-all duration-300 ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`}
          />
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden transition-all duration-500 overflow-hidden ${
          menuOpen ? "max-h-[400px] opacity-100" : "max-h-0 opacity-0"
        } bg-black/98 border-t border-white/10`}
      >
        <div className="px-6 py-6 flex flex-col gap-5">
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="font-oswald text-sm tracking-widest text-gray-300 hover:text-[#C8102E] uppercase transition-colors duration-300"
            >
              {link.label}
            </a>
          ))}
          <a
            href="https://wa.me/6287775931666"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 bg-[#C8102E] text-white font-oswald text-sm tracking-widest uppercase px-5 py-3 text-center"
          >
            Book Now via WhatsApp
          </a>
        </div>
      </div>
    </nav>
  );
}

function HeroSection() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/images/hero-bg.jpg')" }}
      />
      {/* Overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/80" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/50 via-transparent to-black/50" />

      {/* Red accent line top */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#C8102E] to-transparent" />

      {/* Decorative barber pole lines */}
      <div className="absolute left-0 top-0 bottom-0 w-2 barber-stripe opacity-60" />
      <div className="absolute right-0 top-0 bottom-0 w-2 barber-stripe opacity-60" />

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
        {/* Since badge */}
        <div className="inline-flex items-center gap-3 mb-8 animate-fade-in-up">
          <div className="h-px w-12 bg-[#C8102E]" />
          <span className="font-oswald text-[#C8102E] text-xs tracking-[0.4em] uppercase">
            Since 2015
          </span>
          <div className="h-px w-12 bg-[#C8102E]" />
        </div>

        {/* Main title */}
        <h1 className="font-playfair text-6xl md:text-8xl lg:text-9xl font-black text-white leading-none mb-4 animate-fade-in-up delay-100">
          BIG{" "}
          <span className="text-[#C8102E] italic">BOYZ</span>
        </h1>
        <h2 className="font-oswald text-2xl md:text-4xl font-light text-white tracking-[0.4em] uppercase mb-8 animate-fade-in-up delay-200">
          Barbershop
        </h2>

        {/* Tagline */}
        <div className="mb-10 animate-fade-in-up delay-300">
          <div className="inline-block border border-white/20 px-8 py-3 backdrop-blur-sm">
            <p className="font-playfair italic text-gray-300 text-lg md:text-xl tracking-wider">
              "Boyz Will Be Boyz"
            </p>
          </div>
        </div>

        {/* Sub-tagline */}
        <p className="font-lato text-gray-400 text-sm md:text-base tracking-[0.2em] uppercase mb-12 animate-fade-in-up delay-400">
          Haircut and Shave for Men Since 2015
        </p>

        {/* Rating */}
        <div className="flex items-center justify-center gap-3 mb-12 animate-fade-in-up delay-400">
          <div className="flex gap-1">
            {[...Array(5)].map((_, i) => (
              <svg
                key={i}
                className={`w-5 h-5 ${i < 5 ? "text-[#C8102E]" : "text-gray-600"}`}
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            ))}
          </div>
          <span className="font-oswald text-white font-semibold text-lg">4.7</span>
          <span className="text-gray-500 text-sm font-oswald">/5.0</span>
          <span className="text-gray-500 text-xs">(579 reviews)</span>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up delay-500">
          <a
            href="https://wa.me/6287775931666"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center justify-center gap-3 bg-[#C8102E] hover:bg-[#9B0B22] text-white font-oswald tracking-widest uppercase px-10 py-4 transition-all duration-300 hover:shadow-2xl hover:shadow-red-900/60 hover:-translate-y-1 text-sm"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
            Book via WhatsApp
          </a>
          <a
            href="#services"
            className="flex items-center justify-center gap-2 border border-white/30 hover:border-white text-white font-oswald tracking-widest uppercase px-10 py-4 transition-all duration-300 hover:bg-white/5 text-sm"
          >
            View Services
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
        <div className="w-px h-10 bg-gradient-to-b from-transparent to-[#C8102E]" />
        <div className="w-1 h-1 rounded-full bg-[#C8102E]" />
      </div>
    </section>
  );
}

function AboutSection() {
  const stats = [
    { number: "10+", label: "Years Experience" },
    { number: "579", label: "Google Reviews" },
    { number: "4.7", label: "Star Rating" },
    { number: "100%", label: "Satisfaction" },
  ];

  return (
    <section id="about" className="relative py-24 md:py-32 bg-[#0d0d0d]">
      {/* Top red line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C8102E]/60 to-transparent" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Left: Text */}
          <div>
            <div className="flex items-center gap-4 mb-6">
              <div className="h-px w-12 bg-[#C8102E]" />
              <span className="font-oswald text-[#C8102E] text-xs tracking-[0.4em] uppercase">
                About Us
              </span>
            </div>

            <h2 className="font-playfair text-4xl md:text-5xl font-black text-white leading-tight mb-6">
              The Art of
              <span className="block text-[#C8102E] italic">Gentlemen's</span>
              Grooming
            </h2>

            <div className="space-y-4 text-gray-400 leading-relaxed mb-8">
              <p>
                Sejak 2015, Big Boyz Barbershop hadir sebagai tempat perawatan 
                eksklusif untuk pria sejati. Kami memadukan keahlian teknik 
                barbering klasik dengan sentuhan modern untuk menghadirkan 
                pengalaman grooming terbaik.
              </p>
              <p>
                Berlokasi di jantung Tebet, Jakarta Selatan, kami telah 
                melayani ratusan pelanggan setia dengan standar kebersihan 
                tinggi dan pelayanan bintang lima. Karena kami percaya, tampil 
                percaya diri dimulai dari potongan yang tepat.
              </p>
            </div>

            {/* Features */}
            <div className="grid grid-cols-2 gap-3">
              {[
                "Master Barbers",
                "Premium Products",
                "Hot Towel Service",
                "Walk-in Welcome",
              ].map((f) => (
                <div key={f} className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#C8102E] flex-shrink-0" />
                  <span className="text-gray-300 text-sm font-oswald tracking-wide">{f}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Stats */}
          <div className="grid grid-cols-2 gap-4">
            {stats.map((s, i) => (
              <div
                key={i}
                className="card-glass rounded p-8 text-center"
              >
                <div className="font-playfair text-5xl font-black text-[#C8102E] mb-2">
                  {s.number}
                </div>
                <div className="font-oswald text-gray-400 text-xs tracking-[0.2em] uppercase">
                  {s.label}
                </div>
              </div>
            ))}

            {/* Hours card spanning full width */}
            <div className="col-span-2 card-glass rounded p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-8 bg-[#C8102E] rounded flex items-center justify-center text-sm">
                  🕒
                </div>
                <span className="font-oswald text-white tracking-widest uppercase text-sm">
                  Jam Operasional
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="font-playfair italic text-gray-400">Senin – Minggu</span>
                <span className="font-oswald text-white font-semibold text-lg tracking-wider">
                  10.00 – 21.00
                </span>
              </div>
              <div className="mt-3 flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                <span className="text-green-400 text-xs font-oswald tracking-widest uppercase">
                  Open Every Day
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

interface ServiceCardProps {
  name: string;
  price: string;
  desc: string;
  icon?: string;
  image?: string;
  popular: boolean;
}

function ServiceCard({ name, price, desc, icon, image, popular }: ServiceCardProps) {
  return (
    <div className="card-glass rounded p-6 relative overflow-hidden group">
      {popular && (
        <div className="absolute top-0 right-0">
          <div className="badge-red px-3 py-1 text-[10px] tracking-wider">Popular</div>
        </div>
      )}
      <div className="flex items-start gap-4">
        <div className="w-16 h-16 bg-[#1a1a1a] border border-white/10 rounded flex items-center justify-center text-xl flex-shrink-0 group-hover:border-[#C8102E]/40 transition-colors duration-300 overflow-hidden">
          {image ? (
            <img src={image} alt={name} className="w-full h-full object-cover" />
          ) : (
            icon
          )}
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="font-oswald text-white text-base tracking-wide uppercase font-semibold mb-1 group-hover:text-[#C8102E] transition-colors duration-300">
            {name}
          </h3>
          <p className="text-gray-500 text-xs leading-relaxed mb-3">{desc}</p>
          <div className="font-playfair font-bold text-[#C8102E] text-lg">{price}</div>
        </div>
      </div>
    </div>
  );
}

function ServicesSection() {
  const [activeTab, setActiveTab] = useState<"hair" | "grooming" | "coloring">("hair");

  const tabs = [
    { key: "hair" as const, label: "💈 Hair Services", count: SERVICES.hair.length },
    { key: "grooming" as const, label: "🧔 Grooming", count: SERVICES.grooming.length },
    { key: "coloring" as const, label: "🎨 Hair Coloring", count: SERVICES.coloring.length },
  ];

  return (
    <section id="services" className="relative py-24 md:py-32 bg-[#111111]">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C8102E]/60 to-transparent" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="h-px w-12 bg-[#C8102E]" />
            <span className="font-oswald text-[#C8102E] text-xs tracking-[0.4em] uppercase">
              Our Services
            </span>
            <div className="h-px w-12 bg-[#C8102E]" />
          </div>
          <h2 className="font-playfair text-4xl md:text-5xl font-black text-white mb-4">
            Layanan &{" "}
            <span className="text-[#C8102E] italic">Harga</span>
          </h2>
          <p className="text-gray-500 max-w-lg mx-auto text-sm leading-relaxed">
            Semua layanan dikerjakan oleh barber berpengalaman dengan standar
            kebersihan dan kualitas premium.
          </p>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`font-oswald text-xs tracking-widest uppercase px-6 py-3 border transition-all duration-300 ${
                activeTab === tab.key
                  ? "bg-[#C8102E] border-[#C8102E] text-white shadow-lg shadow-red-900/40"
                  : "bg-transparent border-white/20 text-gray-400 hover:border-white/40 hover:text-white"
              }`}
            >
              {tab.label}
              <span
                className={`ml-2 text-[10px] px-1.5 py-0.5 rounded-full ${
                  activeTab === tab.key ? "bg-white/20" : "bg-white/10"
                }`}
              >
                {tab.count}
              </span>
            </button>
          ))}
        </div>

        {/* Service Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {SERVICES[activeTab].map((service, i) => (
            <ServiceCard key={i} {...service} />
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <p className="text-gray-500 text-sm mb-4">
            Semua harga belum termasuk tips. Walk-in dipersilahkan!
          </p>
          <a
            href="https://wa.me/6287775931666"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#C8102E] hover:bg-[#9B0B22] text-white font-oswald tracking-widest uppercase px-8 py-4 text-sm transition-all duration-300 hover:shadow-xl hover:shadow-red-900/40"
          >
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
            Reservasi Sekarang
          </a>
        </div>
      </div>
    </section>
  );
}

function LocationSection() {
  return (
    <section id="location" className="relative py-24 md:py-32 bg-[#0d0d0d]">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C8102E]/60 to-transparent" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="h-px w-12 bg-[#C8102E]" />
            <span className="font-oswald text-[#C8102E] text-xs tracking-[0.4em] uppercase">
              Find Us
            </span>
            <div className="h-px w-12 bg-[#C8102E]" />
          </div>
          <h2 className="font-playfair text-4xl md:text-5xl font-black text-white">
            Our{" "}
            <span className="text-[#C8102E] italic">Location</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 items-start">
          {/* Map Embed */}
          <div className="relative rounded overflow-hidden border border-white/10">
            <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-[#C8102E] to-transparent z-10" />
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d15864.88786064495!2d106.8427466!3d-6.2344451!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f390e5108bb3%3A0xc06c19c094fb2178!2sBig%20Boyz%20Barbershop%20Tebet!5e0!3m2!1sen!2sid!4v1777961683611!5m2!1sen!2sid"
              width="100%"
              height="420"
              style={{ border: 0, filter: "grayscale(80%) invert(10%) contrast(1.1)" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Big Boyz Barbershop Location"
            />
            <a
              href="https://maps.app.goo.gl/PDgVhDaScx5kwFVc8"
              target="_blank"
              rel="noopener noreferrer"
              className="absolute bottom-4 right-4 bg-[#C8102E] text-white font-oswald text-xs tracking-widest uppercase px-4 py-2 hover:bg-[#9B0B22] transition-colors duration-300 shadow-lg"
            >
              Open in Maps ↗
            </a>
          </div>

          {/* Info Cards */}
          <div className="space-y-4">
            {/* Address */}
            <div className="card-glass rounded p-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-[#C8102E] rounded flex items-center justify-center text-lg flex-shrink-0">
                  📍
                </div>
                <div>
                  <h3 className="font-oswald text-white tracking-wider uppercase font-semibold mb-2 text-sm">
                    Alamat
                  </h3>
                  <p className="text-gray-400 text-sm leading-relaxed">
                    Jl. Tebet Raya No.17, RT.20/RW.1,<br />
                    Tebet Barat, Kec. Tebet,<br />
                    Jakarta Selatan, DKI Jakarta 12810
                  </p>
                  <a
                    href="https://maps.app.goo.gl/PDgVhDaScx5kwFVc8"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 mt-3 text-[#C8102E] text-xs font-oswald tracking-wider uppercase hover:underline"
                  >
                    Get Directions →
                  </a>
                </div>
              </div>
            </div>

            {/* Hours */}
            <div className="card-glass rounded p-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-[#C8102E] rounded flex items-center justify-center text-lg flex-shrink-0">
                  🕒
                </div>
                <div className="flex-1">
                  <h3 className="font-oswald text-white tracking-wider uppercase font-semibold mb-3 text-sm">
                    Jam Operasional
                  </h3>
                  <div className="space-y-2">
                    <div className="flex justify-between items-center border-b border-white/5 pb-2">
                      <span className="text-gray-400 text-sm font-playfair italic">Senin – Minggu</span>
                      <span className="font-oswald text-white font-semibold tracking-wider">10.00 – 21.00</span>
                    </div>
                    <div className="flex items-center gap-2 pt-1">
                      <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                      <span className="text-green-400 text-xs font-oswald tracking-widest uppercase">
                        Buka 7 Hari Seminggu
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact */}
            <div className="card-glass rounded p-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-[#C8102E] rounded flex items-center justify-center text-lg flex-shrink-0">
                  📞
                </div>
                <div className="flex-1">
                  <h3 className="font-oswald text-white tracking-wider uppercase font-semibold mb-3 text-sm">
                    Kontak
                  </h3>
                  <div className="space-y-3">
                    <a
                      href="https://wa.me/6287775931666"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 group"
                    >
                      <svg className="w-4 h-4 text-green-400 flex-shrink-0" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                      </svg>
                      <span className="text-gray-400 text-sm group-hover:text-white transition-colors duration-300">
                        0877-7593-1666
                      </span>
                    </a>
                    <a
                      href="mailto:bigboyzbarbershop@gmail.com"
                      className="flex items-center gap-3 group"
                    >
                      <svg className="w-4 h-4 text-[#C8102E] flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                      <span className="text-gray-400 text-sm group-hover:text-white transition-colors duration-300 break-all">
                        bigboyzbarbershop@gmail.com
                      </span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ContactSection() {
  return (
    <section id="contact" className="relative py-24 md:py-32 bg-[#111111]">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C8102E]/60 to-transparent" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="h-px w-12 bg-[#C8102E]" />
            <span className="font-oswald text-[#C8102E] text-xs tracking-[0.4em] uppercase">
              Connect
            </span>
            <div className="h-px w-12 bg-[#C8102E]" />
          </div>
          <h2 className="font-playfair text-4xl md:text-5xl font-black text-white mb-4">
            Stay{" "}
            <span className="text-[#C8102E] italic">Connected</span>
          </h2>
          <p className="text-gray-500 max-w-md mx-auto text-sm">
            Ikuti kami di media sosial dan hubungi kami untuk reservasi atau
            pertanyaan.
          </p>
        </div>

        {/* Social Links */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
          {/* WhatsApp */}
          <a
            href="https://wa.me/6287775931666"
            target="_blank"
            rel="noopener noreferrer"
            className="card-glass rounded p-6 flex items-center gap-4 group"
          >
            <div className="w-14 h-14 bg-green-500/10 border border-green-500/20 rounded flex items-center justify-center group-hover:bg-green-500/20 transition-colors duration-300 flex-shrink-0">
              <svg className="w-7 h-7 text-green-400" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
            </div>
            <div>
              <div className="font-oswald text-white tracking-wider uppercase font-semibold text-sm mb-1">
                WhatsApp
              </div>
              <div className="text-gray-400 text-sm">0877-7593-1666</div>
              <div className="text-green-400 text-xs font-oswald tracking-wider mt-1 uppercase">
                Chat Now →
              </div>
            </div>
          </a>

          {/* Instagram */}
          <a
            href="https://www.instagram.com/bigboyzbarbershop_id"
            target="_blank"
            rel="noopener noreferrer"
            className="card-glass rounded p-6 flex items-center gap-4 group"
          >
            <div className="w-14 h-14 bg-pink-500/10 border border-pink-500/20 rounded flex items-center justify-center group-hover:bg-pink-500/20 transition-colors duration-300 flex-shrink-0">
              <svg className="w-7 h-7 text-pink-400" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
              </svg>
            </div>
            <div>
              <div className="font-oswald text-white tracking-wider uppercase font-semibold text-sm mb-1">
                Instagram
              </div>
              <div className="text-gray-400 text-sm">@bigboyzbarbershop_id</div>
              <div className="text-pink-400 text-xs font-oswald tracking-wider mt-1 uppercase">
                Follow Us →
              </div>
            </div>
          </a>

          {/* Threads */}
          <a
            href="https://www.threads.com/@bigboyzbarbershop_id"
            target="_blank"
            rel="noopener noreferrer"
            className="card-glass rounded p-6 flex items-center gap-4 group"
          >
            <div className="w-14 h-14 bg-gray-500/10 border border-gray-500/20 rounded flex items-center justify-center group-hover:bg-gray-500/20 transition-colors duration-300 flex-shrink-0">
              <svg className="w-7 h-7 text-gray-300" fill="currentColor" viewBox="0 0 192 192">
                <path d="M141.537 88.9883C140.71 88.5919 139.87 88.2104 139.019 87.8451C137.537 60.5382 122.616 44.905 97.5619 44.745C97.4484 44.7443 97.3355 44.7443 97.222 44.7443C82.2364 44.7443 69.7731 51.1409 62.102 62.7807L75.881 72.2328C81.6116 63.5383 90.6052 61.6848 97.2286 61.6848C97.3051 61.6848 97.3819 61.6848 97.4576 61.6855C105.707 61.7381 111.932 64.1366 115.961 68.814C118.893 72.2193 120.854 76.925 121.825 82.8638C114.511 81.6207 106.601 81.2385 98.145 81.7233C74.3247 83.0954 59.0111 96.9879 60.0396 116.292C60.5615 126.084 65.4397 134.508 73.775 140.011C80.8224 144.663 89.899 146.938 99.3323 146.423C111.79 145.74 121.563 140.987 128.381 132.296C133.559 125.696 136.834 117.143 138.28 106.366C144.217 109.949 148.617 114.664 151.047 120.332C155.179 129.967 155.42 145.8 142.501 158.708C131.182 170.016 117.576 174.908 97.0135 175.059C74.2042 174.89 56.9538 167.575 45.7381 153.317C35.2355 139.966 29.8077 120.682 29.6052 96C29.8077 71.3178 35.2355 52.0336 45.7381 38.6827C56.9538 24.4249 74.2039 17.11 97.0132 16.9405C119.988 17.1113 137.539 24.4614 149.184 38.788C154.894 45.8136 159.199 54.6488 162.037 64.9503L178.184 60.6422C174.744 47.9622 169.331 37.0357 161.965 27.974C147.036 9.60668 125.202 0.195148 97.0695 0H96.9569C68.8816 0.19447 47.2921 9.6418 32.7883 28.0793C19.8819 44.4864 13.2244 67.3157 13.0007 95.9325L13 96L13.0007 96.0675C13.2244 124.684 19.8819 147.514 32.7883 163.921C47.2921 182.358 68.8816 191.806 96.9569 192H97.0695C122.03 191.827 139.624 185.292 154.118 170.811C173.081 151.866 172.51 128.119 166.26 113.541C161.776 103.087 153.227 94.5962 141.537 88.9883ZM98.4405 129.507C88.0005 130.095 77.1544 125.409 76.6196 115.372C76.2232 107.93 81.9158 99.626 99.0812 98.6368C101.047 98.5234 102.976 98.468 104.871 98.468C111.106 98.468 116.939 99.0737 122.242 100.233C120.264 124.935 108.662 128.946 98.4405 129.507Z" />
              </svg>
            </div>
            <div>
              <div className="font-oswald text-white tracking-wider uppercase font-semibold text-sm mb-1">
                Threads
              </div>
              <div className="text-gray-400 text-sm">@bigboyzbarbershop_id</div>
              <div className="text-gray-300 text-xs font-oswald tracking-wider mt-1 uppercase">
                Follow Us →
              </div>
            </div>
          </a>

          {/* Email */}
          <a
            href="mailto:bigboyzbarbershop@gmail.com"
            className="card-glass rounded p-6 flex items-center gap-4 group"
          >
            <div className="w-14 h-14 bg-[#C8102E]/10 border border-[#C8102E]/20 rounded flex items-center justify-center group-hover:bg-[#C8102E]/20 transition-colors duration-300 flex-shrink-0">
              <svg className="w-7 h-7 text-[#C8102E]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </div>
            <div>
              <div className="font-oswald text-white tracking-wider uppercase font-semibold text-sm mb-1">
                Email
              </div>
              <div className="text-gray-400 text-sm break-all">bigboyzbarbershop@gmail.com</div>
              <div className="text-[#C8102E] text-xs font-oswald tracking-wider mt-1 uppercase">
                Send Email →
              </div>
            </div>
          </a>
        </div>

        {/* CTA Banner */}
        <div className="relative rounded overflow-hidden border border-[#C8102E]/30">
          <div className="absolute inset-0 bg-gradient-to-r from-[#C8102E]/20 to-[#9B0B22]/20" />
          <div className="relative p-10 md:p-16 text-center">
            <div className="text-4xl mb-4">💈</div>
            <h3 className="font-playfair text-3xl md:text-4xl font-black text-white mb-3">
              Siap Tampil{" "}
              <span className="text-[#C8102E] italic">Keren?</span>
            </h3>
            <p className="text-gray-400 mb-8 max-w-md mx-auto text-sm leading-relaxed">
              Kunjungi kami hari ini atau chat via WhatsApp untuk reservasi.
              Walk-in juga welcome!
            </p>
            <a
              href="https://wa.me/6287775931666"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-[#C8102E] hover:bg-[#9B0B22] text-white font-oswald tracking-widest uppercase px-10 py-4 text-sm transition-all duration-300 hover:shadow-2xl hover:shadow-red-900/60 hover:-translate-y-1"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              Chat WhatsApp Sekarang
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-[#0a0a0a] border-t border-white/5">
      {/* Barber stripe top */}
      <div className="h-1 barber-stripe opacity-40" />

      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid md:grid-cols-3 gap-10 mb-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 flex items-center justify-center rounded overflow-hidden">
                <img src="/images/logo.jpg" alt="Big Boyz" className="w-full h-full object-cover" />
              </div>
              <div>
                <div className="font-oswald font-bold text-white text-base leading-none tracking-widest uppercase">
                  Big Boyz
                </div>
                <div className="text-[10px] text-[#C8102E] font-oswald tracking-[0.3em] uppercase">
                  Barbershop
                </div>
              </div>
            </div>
            <p className="text-gray-500 text-sm leading-relaxed font-playfair italic">
              "Boyz Will Be Boyz"
            </p>
            <p className="text-gray-600 text-xs mt-2">
              Haircut and Shave for Men Since 2015
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-oswald text-white text-xs tracking-[0.3em] uppercase mb-4 border-b border-white/10 pb-2">
              Quick Links
            </h4>
            <div className="space-y-2">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="block text-gray-500 hover:text-[#C8102E] text-sm font-oswald tracking-wide uppercase transition-colors duration-300"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          {/* Info */}
          <div>
            <h4 className="font-oswald text-white text-xs tracking-[0.3em] uppercase mb-4 border-b border-white/10 pb-2">
              Info
            </h4>
            <div className="space-y-3">
              <div className="flex items-start gap-2">
                <span className="text-[#C8102E] text-sm flex-shrink-0">📍</span>
                <span className="text-gray-500 text-xs leading-relaxed">
                  Jl. Tebet Raya No.17, Jakarta Selatan 12810
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[#C8102E] text-sm flex-shrink-0">🕒</span>
                <span className="text-gray-500 text-xs">Senin – Minggu, 10.00 – 21.00</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[#C8102E] text-sm flex-shrink-0">📞</span>
                <a href="tel:0877759316666" className="text-gray-500 text-xs hover:text-white transition-colors duration-300">
                  0877-7593-1666
                </a>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[#C8102E] text-sm flex-shrink-0">⭐</span>
                <span className="text-gray-500 text-xs">4.7/5.0 (579 Google Reviews)</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-white/5 pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-gray-600 text-xs font-oswald tracking-wider">
            © {new Date().getFullYear()} Big Boyz Barbershop. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <a
              href="https://www.instagram.com/bigboyzbarbershop_id"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-600 hover:text-[#C8102E] transition-colors duration-300"
              aria-label="Instagram"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
              </svg>
            </a>
            <a
              href="https://wa.me/6287775931666"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-600 hover:text-green-400 transition-colors duration-300"
              aria-label="WhatsApp"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
            </a>
            <a
              href="https://maps.app.goo.gl/PDgVhDaScx5kwFVc8"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-600 hover:text-blue-400 transition-colors duration-300"
              aria-label="Google Maps"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

/* ─────────────────────────── APP ─────────────────────────── */

export default function App() {
  return (
    <div className="min-h-screen bg-[#0d0d0d]">
      <Navbar />
      <HeroSection />
      <AboutSection />
      <ServicesSection />
      <LocationSection />
      <ContactSection />
      <Footer />
    </div>
  );
}
