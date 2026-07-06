"use client";

import { useState } from "react";
import Image from "next/image";

interface GalleryItem {
  image: string;
  category: "Infrastructure" | "Community" | "Health" | "Leadership";
  title: string;
  description: string;
  aspect: string;
}

const GALLERY_ITEMS: GalleryItem[] = [
  { image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDWRZsNskwiJQnGcJ5zFjiuU4T_TuiFS9c_PM7xE359ZbPD_kfQ9lTB1cpg0ENrmHPmwgwDXEsGd_xnQKByYIllpemnU25NC-3adm0VJSrDxYYal6KxVhKKO-szTOJo-4QDfJqBCzKI1hHl_dCXuq3uG5VvmdgMcVR58LFvBe-_pJI4-k9bXmqm0R8_XpSVsTDxyEaZKHlH0vmqCe7zN5EqIXczUPmQSwYQTfPweJ_foKWTw4yaY8TY5UFer3DKTaePTBckg6JF5v0", category: "Infrastructure", title: "Modern Classrooms at North Mugirango", description: "Providing conducive learning environments for our children.", aspect: "aspect-[4/3]" },
  { image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDvYFypkTnwfM3kabcB3mVHF1VaekPj-iadu5Zs5c26toRSwS2vufNRRPcwEMmjmAmOFL8vA1tP1Ac5utmCGLOW3vVjO3QYj4t9O7xDExvYHkQhcsvxfuPt1CdecsAoV55Ls08fbhvbQ8de6GFNx5E19A_gx59V6wgL_LPQzF7BbRmLXkiRFA6UG2cES-z78cGFdW5oMqf6V-jQr7g4YDgXB2CRcF3QaQQws8DoBjiA0_cDLTIsS9O_fsFWc4yLjQvP-TIKLJrxRT4", category: "Infrastructure", title: "Completed Education Block", description: "Quality facilities delivered on time for the community.", aspect: "aspect-[4/3]" },
  { image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDvCsu7FNSDV3ZkM-FcvuZlUAAy9Iq8D744TybMOwBxNR8EmzujkpdTiQtkgADdAle2jJv-kvCM0QDGPeDvb2IupuWosIp7VROZWlKC3lbqiQ17T3QeTFxjE7h8uhk8FSqwRJRBylcQI9J_5h-aCIMsYMREAPPRkwNxR92vmUnM11AjAGtaMnGvc2H9cb8g5yh_X1QoMRGIthLC8VKO8JPgw9BauF_qjmGpzUJpwaFiVrZmd-9NyfMQZlmWTqcSNBertZO2JG_p2pM", category: "Leadership", title: "On-Site Inspections", description: "Ensuring every cent of public funds is put to good use.", aspect: "aspect-square" },
  { image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCxXwarMUZXGnswSvr_U4Q6_gaT2sdq3CMnkuEXFtNPg0sIVfogIxsThT0ZNQsrAG5gsBKJ7TJR8xFuGQ1hH-V6cLwtC29aRWLBMJkGWCTbiCSj-0jLnoRWNGs2bbk3XLoJR9KHIlUJOewOdSFTuQ7P0-Ls4ZJ5ZXVEQKPBqdIwg2k5goBJnHcdPnBgecD_J06SuPlmtIzgz681NDvRv_kjkb2FTAYGKOZjp7hptnLu8TrQR7jzCqQCqVlBEP4HXlsyNrdhtR_zM7U", category: "Health", title: "Constituency Medical Wing", description: "Bringing quality healthcare closer to our homes.", aspect: "aspect-[3/4]" },
  { image: "https://lh3.googleusercontent.com/aida-public/AB6AXuC0WJSVzbHSVyMsRtl72_UEsdXb6zvDfPdHkvrU7AunAgufCdaPKNeRJceEckzlhE7jUOJqYeEBZ_k0SO2bh815QofFNPT9SDxmkgxFlbntreBk7k8SagrH_brxv6Ycio2u6ITVx9PMO7p67vWV95H0LCf0G8US4P029PT4V7iXbWKJdzrMVuGTPcLNutd60nHhxOL_eSUPA0rwpI2cPysB55dSZjExpC2pGgdamzcVPIV0JBbVgKRsIVWa9gRisTahYzWYqvXf0wQ", category: "Community", title: "Empowerment Baraza", description: "Listening to the heartbeat of North Mugirango.", aspect: "aspect-[16/9]" },
  { image: "https://lh3.googleusercontent.com/aida-public/AB6AXuA1R63KwpBuFwBixLtR4UjQOdmcJmn20jqQkL347KnFMwh74_uDuqiOBoozIUGQC7UJdqIdLjhx9joj3yJx1j5GlQ8RozrrP8c0wxItKABP32lOC0DsjAHv3HzBXq3SMTCIR-FOv72sXJovt4fR-mls6cImJpHiyEcrXEOZ9OyNOHnAf0zENpVpUI1U9zwVO8r_gG988qHfumrQvjYZZ9Ki0bUdS4bMiYAg6yjAOKcxIPqAGIgBMo4aG5qQZfxwKjDEWVvLvOzKWuA", category: "Leadership", title: "Vision for 2027", description: "Leading with integrity and a proven track record.", aspect: "aspect-[4/5]" },
];

type FilterCategory = "all" | GalleryItem["category"];
const FILTERS: FilterCategory[] = ["all", "Infrastructure", "Community", "Health", "Leadership"];

export default function GalleryPage() {
  const [activeFilter, setActiveFilter] = useState<FilterCategory>("all");
  const filteredItems = activeFilter === "all" ? GALLERY_ITEMS : GALLERY_ITEMS.filter((item) => item.category === activeFilter);

  return (
    <>
      <section className="bg-charcoal py-14 md:py-24">
        <div className="max-w-container-max mx-auto px-6 sm:px-8 md:px-gutter text-center" data-aos="fade-up">
          <p className="section-label mb-3">Visual Record</p>
          <h1
            className="text-white mb-4 leading-tight font-bold"
            style={{ fontFamily: "Outfit, sans-serif", fontSize: "clamp(28px, 5vw, 64px)", letterSpacing: "-0.02em" }}
          >
            Project Gallery
          </h1>
          <span className="gold-rule mx-auto block mb-5" />
          <p className="text-white/60 text-sm sm:text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
            A visual journey of the transformation in North Mugirango. Explore our infrastructure milestones,
            community programs, and leadership activities.
          </p>
        </div>
      </section>

      {/* Filter Bar */}
      <section className="sticky top-16 z-40 bg-white/95 backdrop-blur-sm py-4 border-b border-outline-variant shadow-sm">
        <div className="max-w-container-max mx-auto px-6 sm:px-8 md:px-gutter">
          <div className="flex flex-wrap justify-center gap-2 sm:gap-3">
            {FILTERS.map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-4 sm:px-6 py-1.5 sm:py-2 rounded-full border-2 text-xs sm:text-sm font-semibold tracking-wide transition-all ${
                  activeFilter === filter
                    ? "bg-emerald border-emerald text-white"
                    : "border-emerald/40 text-emerald hover:bg-emerald hover:text-white hover:border-emerald"
                }`}
              >
                {filter === "all" ? "All" : filter}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <div className="max-w-container-max mx-auto px-6 sm:px-8 md:px-gutter py-12 md:py-section-gap">
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 md:gap-gutter">
          {filteredItems.map((item, i) => (
            <div
              key={item.title}
              data-aos="fade-up"
              data-aos-delay={i * 60}
              className="mb-gutter break-inside-avoid card-premium group relative overflow-hidden rounded-2xl border border-outline-variant/30 shadow-sm"
            >
              <div className={`w-full ${item.aspect} bg-surface-container relative overflow-hidden img-zoom`}>
                <Image src={item.image} alt={item.title} fill sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw" className="object-cover" />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                <span className="section-label mb-2">{item.category}</span>
                <h3 className="text-white font-headline-sm text-headline-sm">{item.title}</h3>
                <p className="text-white/70 font-body-md text-body-md mt-2">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <section className="bg-emerald text-white py-14 md:py-20 relative overflow-hidden">
        <div className="max-w-container-max mx-auto px-6 sm:px-8 md:px-gutter text-center relative z-10">
          <h2
            className="font-bold text-white mb-5 leading-tight"
            style={{ fontFamily: "Outfit, sans-serif", fontSize: "clamp(26px, 4.5vw, 60px)", letterSpacing: "-0.02em" }}
            data-aos="fade-up"
          >
            Witness the Progress.<br />Join the Movement.
          </h2>
          <p className="font-body-lg text-body-lg mb-10 max-w-xl mx-auto text-white/75" data-aos="fade-up" data-aos-delay="100">
            Our work is only beginning. Be part of the transformation shaping the future of North Mugirango.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4" data-aos="fade-up" data-aos-delay="200">
            <button className="btn-gold">VOLUNTEER NOW</button>
            <button className="btn-emerald border-2 border-white/40 bg-transparent hover:bg-white/10">DONATE TO CAMPAIGN</button>
          </div>
        </div>
      </section>
    </>
  );
}
