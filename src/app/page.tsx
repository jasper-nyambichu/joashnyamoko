import Image from "next/image";
import Link from "next/link";
import HeroCarousel from "@/components/HeroCarousel";

interface ActionItem {
  href: string;
  icon: string;
  title: string;
  description: string;
  bg: string;
  text: string;
}

const ACTION_ITEMS: ActionItem[] = [
  {
    href: "/get-involved",
    icon: "how_to_vote",
    title: "Register to Vote",
    description: "Be part of the democratic future",
    bg: "bg-emerald",
    text: "text-white",
  },
  {
    href: "/news",
    icon: "event",
    title: "Attend Events",
    description: "Connect with Joash Nyamoko",
    bg: "bg-charcoal",
    text: "text-white",
  },
  {
    href: "/get-involved",
    icon: "groups",
    title: "Get Involved",
    description: "Volunteer for the constituency",
    bg: "bg-gold",
    text: "text-white",
  },
  {
    href: "/get-involved#donate",
    icon: "payments",
    title: "Support the Campaign",
    description: "Fuel the progress today",
    bg: "bg-charcoal-light",
    text: "text-white",
  },
];

interface ProjectCard {
  image: string;
  status: "Completed" | "In Progress" | "Leadership";
  title: string;
}

const PROJECT_CARDS: ProjectCard[] = [
  {
    image: "/magwagwa.jpg",       // → add your image to public/
    status: "Completed",
    title: "Magwagwa Divisional Headquarters",
  },
  {
    image: "/Mato.jpeg",    // → add your image to public/
    status: "In Progress",
    title: "Infrastructure in Motion",
  },
  {
    image: "/Bokisaba.jpg", // → add your image to public/
    status: "Completed",
    title: "Modern Public Facilities",
  },
  {
    image: "/Joash.jpeg",        // → add your image to public/
    status: "Leadership",
    title: "Strong, Steady Leadership",
  },
];

const STATUS_BADGE: Record<ProjectCard["status"], string> = {
  Completed: "badge-emerald",
  "In Progress": "badge-gold",
  Leadership: "badge-charcoal",
};

export default function HomePage() {
  return (
    <>
      <HeroCarousel />

      {/* Action Row */}
      <section className="w-full">
        <div className="grid grid-cols-2 lg:grid-cols-4 w-full">
          {ACTION_ITEMS.map((item, i) => (
            <Link
              key={item.title}
              href={item.href}
              data-aos="fade-up"
              data-aos-delay={i * 80}
              className={`${item.bg} ${item.text} hover:brightness-110 transition-all h-40 sm:h-52 lg:h-64 flex flex-col items-center justify-center text-center p-4 sm:p-6 group`}
            >
              <span className="material-symbols-outlined text-3xl sm:text-5xl mb-2 sm:mb-4 group-hover:scale-110 transition-transform">
                {item.icon}
              </span>
              <h3 className="font-bold uppercase tracking-wider text-xs sm:text-sm mb-1" style={{ fontFamily: "Outfit, sans-serif" }}>
                {item.title}
              </h3>
              <p className="opacity-80 text-xs sm:text-sm hidden sm:block">{item.description}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Development Priorities */}
      <section className="py-section-gap max-w-container-max mx-auto px-base md:px-gutter">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
          <div data-aos="fade-right">
            <p className="section-label">Impact Report</p>
            <h2 className="font-headline-lg text-headline-lg mt-3 text-charcoal">
              What We&apos;ve Built Together
            </h2>
            <span className="gold-rule" />
          </div>
          <Link
            href="/development"
            data-aos="fade-left"
            className="text-emerald font-label-lg flex items-center gap-2 group transition-all hover:text-emerald-dark"
          >
            VIEW ALL PROJECTS
            <span className="material-symbols-outlined group-hover:translate-x-2 transition-transform">
              arrow_forward
            </span>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter">
          {PROJECT_CARDS.map((card, i) => (
            <div
              key={card.title}
              data-aos="fade-up"
              data-aos-delay={i * 100}
              className="card-premium group bg-white border border-outline-variant/40 rounded-2xl overflow-hidden shadow-sm"
            >
              <div className="relative aspect-video overflow-hidden img-zoom">
                <Image
                  src={card.image}
                  alt={card.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover"
                />
                <div className={`absolute top-4 left-4 ${STATUS_BADGE[card.status]}`}>
                  {card.status}
                </div>
              </div>
              <div className="p-6">
                <h4 className="font-headline-sm text-headline-sm mb-4 leading-tight text-charcoal">
                  {card.title}
                </h4>
                <Link
                  href="/development"
                  className="text-emerald font-label-lg flex items-center gap-1 group/link hover:text-emerald-dark transition-colors"
                >
                  Read More
                  <span className="material-symbols-outlined text-sm group-hover/link:translate-x-1 transition-transform">
                    arrow_right_alt
                  </span>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Band */}
      <section
        className="py-16 md:py-28 text-center relative overflow-hidden"
        style={{
          backgroundImage: "url('/cta-band-bg.jpg')", // → add your image to public/
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-charcoal/80" />
        <div className="relative z-10 max-w-container-max mx-auto px-6 sm:px-8 md:px-gutter">
          <p className="section-label mb-4" data-aos="fade-up">The Mission Continues</p>
          <h2
            data-aos="fade-up"
            data-aos-delay="100"
            className="text-white mb-8 md:mb-10 leading-tight font-bold"
            style={{ fontFamily: "Outfit, sans-serif", fontSize: "clamp(24px, 4.5vw, 60px)", letterSpacing: "-0.02em" }}
          >
            The Work Isn&apos;t Done.<br />Let&apos;s Finish It Together.
          </h2>
          <Link
            href="/get-involved#donate"
            data-aos="fade-up"
            data-aos-delay="200"
            className="btn-gold inline-flex"
          >
            RE-ELECT HON. NYAMOKO — 2027
          </Link>
        </div>
      </section>
    </>
  );
}
