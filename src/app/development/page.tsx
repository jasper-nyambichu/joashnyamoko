import Image from "next/image";
import Link from "next/link";

export default function DevelopmentPage() {
  return (
    <>
      {/* Page Hero */}
      <section
        className="relative w-full overflow-hidden flex items-center"
        style={{
          backgroundImage: "url('/magwagwa.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          minHeight: "clamp(320px, 60vh, 600px)",
        }}
      >
        <div className="absolute inset-0 bg-charcoal/65" />
        <div className="relative z-10 max-w-container-max mx-auto px-6 sm:px-8 md:px-gutter w-full py-16 md:py-24">
          <div className="max-w-3xl" data-aos="fade-up">
            <p className="section-label mb-3">Infrastructure · NG-CDF</p>
            <h1 className="font-display-lg text-[26px] sm:text-[34px] md:text-[52px] lg:text-display-lg text-white mb-4 leading-tight">
              Development That Speaks For Itself
            </h1>
            <p className="text-sm sm:text-base md:text-body-lg text-white/70 max-w-xl">
              A record of infrastructure delivered for North Mugirango.
            </p>
          </div>
        </div>
      </section>

      {/* Stats Band */}
      <div className="bg-emerald py-8">
        <div className="max-w-container-max mx-auto px-base md:px-gutter flex flex-wrap justify-between items-center gap-8">
          {[
            { icon: "domain", value: "3+", label: "NG-CDF Projects" },
            { icon: "location_on", value: "2", label: "Locations Upgraded" },
            { icon: "verified", value: "FY 2025/26", label: "Delivered" },
          ].map((stat, i) => (
            <div key={stat.label} className="stat-card" data-aos="fade-up" data-aos-delay={i * 100}
              style={{ borderLeftColor: "#b8973a" }}>
              <div className="flex items-center gap-4">
                <span className="material-symbols-outlined text-gold text-4xl">{stat.icon}</span>
                <div>
                  <div className="stat-number" style={{ color: "#ffffff" }}>{stat.value}</div>
                  <div className="stat-label" style={{ color: "rgba(255,255,255,0.75)" }}>{stat.label}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-section-gap py-section-gap overflow-hidden">
        {/* Section 1 */}
        <section className="max-w-container-max mx-auto px-base md:px-gutter grid md:grid-cols-2 gap-16 items-center">
          <div data-aos="fade-right">
            <span className="badge-emerald mb-4 inline-block">Community Infrastructure</span>
            <h2 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-charcoal mt-4 mb-2">
              Magwagwa Divisional Headquarters
            </h2>
            <p className="font-headline-sm text-headline-sm text-on-surface-variant mb-6">
              Bringing Government Services Closer to the People
            </p>
            <div className="glass-card p-8 rounded-2xl mb-6">
              <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                This modern two-storey headquarters decentralizes government services, providing a centralized
                hub for administrative tasks. The facility significantly reduces travel time for residents
                seeking crucial services.
              </p>
            </div>
            <div className="quote-premium">
              &quot;Development is not a promise — it&apos;s a project you can walk into.&quot;
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4" data-aos="fade-left">
            <div className="col-span-2 relative h-64 rounded-2xl overflow-hidden shadow-lg img-zoom">
              <Image src="/magwagwa.jpg" alt="Magwagwa Divisional HQ" fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" />
            </div>
            <div className="relative h-48 rounded-2xl overflow-hidden shadow-md img-zoom">
              <Image src="/magwagwa.jpg" alt="HQ Construction Phase" fill sizes="(max-width: 768px) 50vw, 25vw" className="object-cover" />
            </div>
            <div className="relative h-48 rounded-2xl overflow-hidden shadow-md img-zoom">
              <Image src="/Magwa.jpeg" alt="HQ Exterior View" fill sizes="(max-width: 768px) 50vw, 25vw" className="object-cover" />
            </div>
          </div>
        </section>

        {/* Section 2 */}
        <section className="bg-surface-container-low py-20">
          <div className="max-w-container-max mx-auto px-base md:px-gutter grid md:grid-cols-2 gap-16 items-center">
            <div className="grid grid-cols-2 gap-4" data-aos="fade-right">
              <div className="col-span-2 relative h-64 rounded-2xl overflow-hidden shadow-lg img-zoom">
                <Image src="/WhatsApp Image 2026-07-06 at 02.03.29.jpeg" alt="Bokisaba Chief's Office" fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" />
              </div>
              <div className="relative h-48 rounded-2xl overflow-hidden shadow-md img-zoom">
                <Image src="/WhatsApp Image 2026-07-06 at 02.03.29.jpeg" alt="Chief's Office Side" fill sizes="(max-width: 768px) 50vw, 25vw" className="object-cover" />
              </div>
              <div className="relative h-48 rounded-2xl overflow-hidden shadow-md img-zoom">
                <Image src="/Mato.jpeg" alt="Chief's Office Front" fill sizes="(max-width: 768px) 50vw, 25vw" className="object-cover" />
              </div>
            </div>
            <div data-aos="fade-left">
              <span className="badge-gold mb-4 inline-block">Public Administration</span>
              <h2 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-charcoal mt-4 mb-2">
                Chief&apos;s Office, Matongo Location
              </h2>
              <p className="font-headline-sm text-headline-sm text-on-surface-variant mb-6">Strengthening Local Governance</p>
              <p className="font-body-lg text-body-lg text-on-surface-variant mb-8 leading-relaxed">
                Funded through NG-CDF, this office brings services directly to the community, ensuring that
                local leaders have a dignified and functional space to serve the residents of Bokisaba.
              </p>
              <button className="btn-emerald">VIEW LOCATION IMPACT</button>
            </div>
          </div>
        </section>

        {/* Section 3 */}
        <section className="max-w-container-max mx-auto px-base md:px-gutter grid md:grid-cols-2 gap-16 items-center">
          <div data-aos="fade-right">
            <span className="badge-charcoal mb-4 inline-block">Public Health &amp; Sanitation</span>
            <h2 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-charcoal mt-4 mb-2">
              Sanitation Facility Upgrade
            </h2>
            <p className="font-headline-sm text-headline-sm text-on-surface-variant mb-6">Investing in Dignity and Public Health</p>
            <div className="space-y-4">
              {[
                { title: "Modern Ablution Blocks", desc: "High-standard facilities designed for high-traffic administrative areas." },
                { title: "Water Access Systems", desc: "Integrated water supply ensuring consistent hygiene standards." },
              ].map((item) => (
                <div key={item.title} className="flex items-start gap-4 p-4 rounded-xl bg-emerald-subtle border border-emerald/20">
                  <span className="material-symbols-outlined text-emerald mt-0.5">check_circle</span>
                  <div>
                    <h4 className="font-label-lg text-label-lg text-charcoal">{item.title}</h4>
                    <p className="font-body-md text-body-md text-on-surface-variant mt-1">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4" data-aos="fade-left">
            <div className="relative h-80 rounded-2xl overflow-hidden shadow-lg img-zoom">
              <Image src="/Latrine.jpeg" alt="Sanitation Block Exterior" fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" />
            </div>
            <div className="relative h-80 rounded-2xl overflow-hidden shadow-lg img-zoom">
              <Image src="/WhatsApp Image 2026-07-06 at 02.03.29.jpeg" alt="Sanitation Block Detail" fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" />
            </div>
          </div>
        </section>

        {/* Closing Portrait */}
        <section className="max-w-4xl mx-auto px-base md:px-gutter text-center py-20" data-aos="fade-up">
          <div className="relative w-64 h-64 mx-auto mb-8">
            <Image src="/Nyamoko.jpeg" alt="Hon. Joash Nyamoko" fill sizes="256px" className="object-cover rounded-full border-4 border-gold shadow-xl" />
            <div className="absolute -bottom-2 -right-2 bg-emerald p-3 rounded-full shadow-lg z-10">
              <span className="material-symbols-outlined text-white">campaign</span>
            </div>
          </div>
          <h2 className="font-headline-lg text-headline-lg text-charcoal mb-4">Leadership on the Ground</h2>
          <p className="font-body-lg text-body-lg text-on-surface-variant mb-10">
            The work continues in 2027. We are building a legacy of infrastructure that North Mugirango deserves.
          </p>
          <Link href="/get-involved#donate" className="btn-gold inline-flex">
            SUPPORT THE 2027 CAMPAIGN
          </Link>
        </section>
      </div>
    </>
  );
}
