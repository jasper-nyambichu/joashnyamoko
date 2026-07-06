import Image from "next/image";
import Link from "next/link";

interface Milestone {
  year: string;
  title: string;
  description: string;
}

const MILESTONES: Milestone[] = [
  {
    year: "2017",
    title: "First Victory",
    description: "Elected as MP for North Mugirango, marking the start of a new era of servant leadership.",
  },
  {
    year: "2019",
    title: "Infrastructure Bloom",
    description: "Completion of major link roads connecting our agricultural hubs to the markets.",
  },
  {
    year: "2022",
    title: "Mandate Renewed",
    description: "Re-elected with an overwhelming majority, validating the development agenda.",
  },
  {
    year: "2024",
    title: "Vision 2027",
    description: "Launching a digitized bursary system and new Technical & Vocational Training Centers.",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Profile Hero */}
      <section
        className="relative w-full overflow-hidden flex items-end"
        style={{ minHeight: "clamp(320px, 65vh, 640px)" }}
      >
        <Image
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuDAQjknqm_VDTh7tTfSuveu0wxT6rcOLtFpIbW_tC-TfxCdatMA9D5_3BQ-HeyVrmMBhi5gI3mZWXeRGNzKuJNSPvvCEtzfG0Lb9_tIxkZt1YRzUivwpb1jdP7EPcziQhQhvxjJBO_Q6F2xT3QEzeluSPoQUMfL0-m364-UGHdTCRGY_xfqAIY-nO4MWNUQ4L4yYIEIV-9x56IiiC3p0-DCkI91_PZy7WucznEx_MliaCf8t9zD_KvuEa0Jt1Wdk1Im5Ws3bEmSECI"
          alt="Hon. Joash Nyamoko"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 scrim-bottom" />
        <div className="relative z-10 w-full max-w-container-max mx-auto px-6 sm:px-8 md:px-gutter pb-10 md:pb-16">
          <div className="max-w-3xl" data-aos="fade-up">
            <span className="badge-gold mb-3 inline-block">LEADERSHIP WITH INTEGRITY</span>
            <h1
              className="text-white mb-2 font-bold leading-tight"
              style={{ fontFamily: "Outfit, sans-serif", fontSize: "clamp(26px, 4vw, 52px)", letterSpacing: "-0.02em" }}
            >
              Hon. Joash Nyamoko
            </h1>
            <p className="text-white/70 text-sm sm:text-base md:text-lg">MP, North Mugirango Constituency</p>
            <div className="mt-5 flex gap-3">
              <div className="h-1 w-20 bg-gold rounded-full" />
              <div className="h-1 w-10 bg-emerald rounded-full" />
            </div>
          </div>
        </div>
      </section>

      {/* Biography */}
      <section className="py-section-gap-mobile md:py-section-gap max-w-container-max mx-auto px-base md:px-gutter">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter items-center">
          <div data-aos="fade-right" className="relative rounded-2xl overflow-hidden shadow-xl aspect-[1.5] img-zoom">
            <Image
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuD2LfNwHzc5P72w8eBsrqSVsYfkD66jrBZwFdCe2sTRWGxG-r7r_bhYjC8NL14haJ8xNlkZ9XlCiVkbn7-L6fVIYeKm5xByO7mQ3EQjh7iUbweEdRtue4d0HgGoj0_GSW3cVcuEby2WQWBis_dF6DHOXyelCLdewedGfplJWSi7z-Snl_EqWO3Yajpf0uInFz9H3byndgdDtM9SCbZAYfe7eoAlIzWxQqa1j3SikTcb0_XVJmBgy49zlYjgysha0Ly9SuGxxgns_rQ"
              alt="Hon. Joash Nyamoko in a community setting"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
          <div className="space-y-6" data-aos="fade-left">
            <p className="section-label">Biography</p>
            <h2 className="font-headline-md text-headline-md text-charcoal">A Leader Rooted in Service</h2>
            <span className="gold-rule block" />
            <div className="space-y-4 text-on-surface-variant font-body-lg text-body-lg">
              <p>
                Hon. Joash Nyamoko&apos;s journey is one defined by a relentless commitment to the people of North
                Mugirango. Born and raised in the heart of our constituency, he understands the unique challenges
                and the untapped potential of our land.
              </p>
              <p>
                With a career spanning decades in public service and corporate governance, Joash has consistently
                advocated for transparent leadership and inclusive development.
              </p>
              <p>
                Looking towards 2027, the vision remains clear: a North Mugirango where every child has access to
                quality education, every farmer has a market, and every youth finds opportunity within their own borders.
              </p>
            </div>
            <div className="flex items-center gap-6 pt-2">
              {[
                { icon: "verified", label: "Integrity" },
                { icon: "groups", label: "Unity" },
                { icon: "trending_up", label: "Results" },
              ].map((v) => (
                <div key={v.label} className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-emerald">{v.icon}</span>
                  <span className="font-label-lg text-label-lg text-charcoal">{v.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Milestones Timeline */}
      <section className="bg-charcoal py-section-gap-mobile md:py-section-gap">
        <div className="max-w-container-max mx-auto px-base md:px-gutter">
          <div className="text-center mb-16" data-aos="fade-up">
            <p className="section-label">Track Record</p>
            <h2 className="font-headline-md text-headline-md text-white mt-3">The Journey So Far</h2>
            <span className="gold-rule mx-auto block" />
          </div>
          <div className="relative">
            <div className="absolute top-1/2 left-0 w-full h-px bg-white/10 -translate-y-1/2 hidden md:block" />
            <div className="flex flex-col md:flex-row justify-between gap-12 md:gap-4 relative md:overflow-x-auto md:pb-8">
              {MILESTONES.map((milestone, i) => (
                <div
                  key={milestone.year}
                  data-aos="fade-up"
                  data-aos-delay={i * 100}
                  className="flex-1 min-w-[250px] relative"
                >
                  <div className="card-premium bg-charcoal-light p-6 rounded-2xl border border-white/10 relative z-10 mb-8 md:mb-12">
                    <span className="text-gold font-bold font-headline-sm text-headline-sm">{milestone.year}</span>
                    <h3 className="font-headline-sm text-headline-sm mt-2 text-white">{milestone.title}</h3>
                    <p className="text-white/60 font-body-md text-body-md mt-2">{milestone.description}</p>
                  </div>
                  <div className="hidden md:block absolute top-1/2 left-1/2 w-4 h-4 bg-gold rounded-full border-2 border-charcoal -translate-x-1/2 -translate-y-1/2 z-20" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Quote Block */}
      <section
        className="relative flex items-center justify-center overflow-hidden py-16 md:py-24"
        style={{
          backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuAhyJP66y8IxtUdoObvjwQnbUrPGPjaGr5c2gB_YFmhEeeL2bP0IUybUf3OVWxJc9ZM38JDRjfrdM1fTjUjR-Hujqb6vgjwzefYNRY9_NHjWAZ1WMvG5oQw9AAyFP-H14eP0lFoaJXwx40pnWBZRp82d8ogxq0O_pz1NOlaACZ1RwMqKHs0h40i17LcATQbkCK3DngoaQj5Ag_Csla4TPTRpkZP6ScVO9DMMsxrO6lHdFltf9V66e8Yks1jLR8kfb57dzdloqO2M9A')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-charcoal/75" />
        <div className="relative z-10 max-w-4xl mx-auto px-6 sm:px-8 md:px-gutter text-center" data-aos="fade-up">
          <span className="material-symbols-outlined text-gold text-5xl md:text-6xl mb-5 block">format_quote</span>
          <blockquote
            className="text-white leading-tight italic"
            style={{ fontFamily: "Outfit, sans-serif", fontSize: "clamp(20px, 3.5vw, 52px)" }}
          >
            &quot;Development is not a promise — it&apos;s a project you can walk into.&quot;
          </blockquote>
          <div className="mt-8 flex flex-col items-center">
            <span className="gold-rule mx-auto mb-4" />
            <cite className="font-label-lg text-label-lg text-white/60 uppercase tracking-widest not-italic">
              Hon. Joash Nyamoko
            </cite>
          </div>
        </div>
      </section>

      {/* Party Section */}
      <section className="py-section-gap max-w-container-max mx-auto px-base md:px-gutter">
        <div
          data-aos="fade-up"
          className="card-premium bg-white p-8 md:p-12 rounded-2xl shadow-xl border border-outline-variant flex flex-col md:flex-row items-center gap-12"
        >
          <div className="w-full md:w-1/3 flex justify-center">
            <div className="relative w-64 h-64 rounded-full overflow-hidden shadow-lg img-zoom">
              <Image
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuADzImzDf8FNTFArhjR0tvXRrVHsY4VMJWfITYbo3XNEiSVXStAFoSIFlUzFylo6-Z1ImuBUw7qNxdFLK4nosPIggLOwz8RtmMVLYTW7fpYs6Ea-W-QcV1MKtOUhR-x96K7Zu63338KEl9awk6D4H_dsQm-724qHUhRxGMu0FYi1JNX-Pm4Q3-3eLY3CKOQIZ79guT1tQCj8PQlPcQihw3_QDAhq2UtG44O1-kKZqhR-RD7cSw8aXqxxAE2_9xIpCdkzw7YCgGEQ5g"
                alt="UDA - United Democratic Alliance Logo"
                fill
                sizes="256px"
                className="object-contain"
              />
            </div>
          </div>
          <div className="w-full md:w-2/3 text-center md:text-left space-y-4">
            <p className="section-label">Party Affiliation</p>
            <h2 className="font-headline-md text-headline-md text-charcoal">United Democratic Alliance</h2>
            <p className="font-headline-sm text-headline-sm font-bold text-emerald">Kazi ni Kazi</p>
            <p className="text-body-lg font-body-lg text-on-surface-variant">
              Our campaign is built on the Bottom-Up Economic Model principles, ensuring that the fruits of
              development reach the common mwananchi. Through UDA, Hon. Joash Nyamoko champions a vision where
              every hustle counts and every citizen is empowered to contribute to the nation&apos;s building.
            </p>
            <div className="pt-4">
              <Link href="/development" className="btn-emerald inline-flex">
                LEARN OUR MANIFESTO
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
