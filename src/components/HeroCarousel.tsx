"use client";

import { useEffect, useState } from "react";

interface Slide {
  image: string;
  title: string;
  subtitle: string;
}

const SLIDES: Slide[] = [
  {
    image: "/Joash.jpeg",
    title: "Together, We Finish The Work.",
    subtitle: "Re-elect Hon. Joash Nyamoko — MP, North Mugirango Constituency, 2027.",
  },
  {
    image: "/omosike.jpeg",
    title: "Leadership That Delivers.",
    subtitle: "Proven governance. Real infrastructure. Results you can see.",
  },
  {
    image: "/Nyamache.jpeg",
    title: "A Leader Among His People.",
    subtitle: "Kazi ni Kazi — the work continues.",
  },
];

export default function HeroCarousel() {
  const [current, setCurrent] = useState<number>(0);

  const goToNext = () => setCurrent((prev) => (prev + 1) % SLIDES.length);
  const goToPrev = () => setCurrent((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % SLIDES.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative w-full overflow-hidden bg-charcoal" style={{ minHeight: "clamp(480px, 85vh, 800px)" }}>
      {SLIDES.map((slide, index) => (
        <div
          key={slide.title}
          aria-hidden={index !== current}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            index === current ? "opacity-100" : "opacity-0"
          }`}
        >
          {/* Background — inline style avoids parallax-bg on mobile */}
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `url('${slide.image}')`,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          />
          <div className="hero-scrim absolute inset-0" />

          {/* Slide content — flex column, justify-center so it never clips */}
          <div className="relative z-10 h-full max-w-container-max mx-auto px-6 sm:px-8 md:px-gutter flex flex-col justify-center pb-24 sm:pb-28 md:pb-36 pt-8">
            <p className="section-label mb-3 text-gold-light">North Mugirango · 2027</p>
            <h1
              className="font-bold text-white mb-4 max-w-3xl drop-shadow-lg leading-tight"
              style={{
                fontFamily: "Outfit, sans-serif",
                fontSize: "clamp(28px, 5vw, 72px)",
                letterSpacing: "-0.02em",
              }}
            >
              {slide.title}
            </h1>
            <p className="text-white/80 mb-8 max-w-xl text-sm sm:text-base md:text-lg leading-relaxed">
              {slide.subtitle}
            </p>
            {/* Dot indicators */}
            <div className="flex gap-3">
              {SLIDES.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  aria-label={`Go to slide ${i + 1}`}
                  className={`carousel-dot ${i === current ? "active" : ""}`}
                />
              ))}
            </div>
          </div>
        </div>
      ))}

      {/* Prev / Next arrows */}
      <button
        onClick={goToPrev}
        aria-label="Previous slide"
        className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 z-30 bg-white/10 hover:bg-gold/30 p-2.5 sm:p-4 rounded-full text-white backdrop-blur-sm transition-all border border-white/20"
      >
        <span className="material-symbols-outlined text-xl sm:text-2xl">arrow_back</span>
      </button>
      <button
        onClick={goToNext}
        aria-label="Next slide"
        className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 z-30 bg-white/10 hover:bg-gold/30 p-2.5 sm:p-4 rounded-full text-white backdrop-blur-sm transition-all border border-white/20"
      >
        <span className="material-symbols-outlined text-xl sm:text-2xl">arrow_forward</span>
      </button>

      {/* CTA bar */}
      <div className="absolute bottom-0 left-0 w-full z-20 bg-charcoal/90 backdrop-blur-md py-4 border-t border-white/10">
        <div className="max-w-container-max mx-auto px-6 sm:px-8 md:px-gutter">
          <p className="text-white font-semibold text-sm sm:text-base mb-3 lg:hidden" style={{ fontFamily: "Outfit, sans-serif" }}>
            Join the movement for North Mugirango
          </p>
          <div className="flex flex-col sm:flex-row lg:items-center gap-3">
            <p className="text-white font-semibold text-base hidden lg:block lg:mr-auto" style={{ fontFamily: "Outfit, sans-serif" }}>
              Join the movement for North Mugirango
            </p>
            <input
              type="text"
              name="fullName"
              placeholder="Your Name"
              className="bg-white/10 border border-white/20 text-white placeholder:text-white/50 rounded-lg px-4 py-2.5 focus:ring-emerald focus:border-emerald text-sm w-full sm:w-44 md:w-52"
            />
            <input
              type="text"
              name="location"
              placeholder="Your Location"
              className="bg-white/10 border border-white/20 text-white placeholder:text-white/50 rounded-lg px-4 py-2.5 focus:ring-emerald focus:border-emerald text-sm w-full sm:w-44 md:w-52"
            />
            <button type="submit" className="btn-gold w-full sm:w-auto whitespace-nowrap">
              JOIN THE MOVEMENT
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
