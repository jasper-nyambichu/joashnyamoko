import Image from "next/image";

interface NewsCard {
  image: string;
  category: string;
  date: string;
  title: string;
  excerpt: string;
}

const NEWS_CARDS: NewsCard[] = [
  {
    image: "/stima.jpeg",       // → add your image to public/
    category: "Campaign", date: "Oct 24, 2024",
    title: "Last Mile Electrification Kick-off in Nyamaiya",
    excerpt: "Powering our homes and businesses is a top priority. Today we launched the connection of 500+ households to the national grid, ensuring no village is left behind in the dark.",
  },
  {
    image: "/Bokisaba.jpg",    // → add your image to public/
    category: "Community", date: "Oct 22, 2024",
    title: "Massive Turnout for Voter Registration Drives",
    excerpt: "Your vote is your voice! We've seen an incredible surge in young voters registering to participate in our democracy. Join the movement and secure our future.",
  },
  {
    image: "/Matongo.jpeg",          // → add your image to public/
    category: "Social Welfare", date: "Oct 18, 2024",
    title: "NHIF Subsidy Program for Seniors Launched",
    excerpt: "Protecting our elders through subsidized health insurance. Over 1,000 senior citizens have been enrolled in the new health cover scheme today at the town hall.",
  },
  {
    image: "/chief.jpeg",               // → add your image to public/
    category: "Education", date: "Oct 15, 2024",
    title: "New ICT Lab Commissioned at St. Joseph's",
    excerpt: "Equipping our youth with digital skills for the 21st century. The new ICT lab features high-speed internet and 40 modern workstations for students.",
  },
];

const CATEGORIES = [
  { name: "Development", count: "12" },
  { name: "Community", count: "08" },
  { name: "Campaign News", count: "24" },
  { name: "Education", count: "05" },
];

export default function NewsPage() {
  return (
    <div className="max-w-container-max mx-auto px-6 sm:px-8 md:px-gutter py-10 md:py-14">
      <section className="mb-10 md:mb-14" data-aos="fade-up">
        <p className="section-label mb-3">Latest Updates</p>
        <h1
          className="text-charcoal mb-3 font-bold leading-tight"
          style={{ fontFamily: "Outfit, sans-serif", fontSize: "clamp(28px, 5vw, 64px)", letterSpacing: "-0.02em" }}
        >
          News &amp; Updates
        </h1>
        <span className="gold-rule block mb-4" />
        <p className="text-on-surface-variant text-sm sm:text-base md:text-lg max-w-2xl leading-relaxed">
          Stay informed with the latest campaign milestones, development projects, and community engagements in our constituency.
        </p>
      </section>

      {/* Featured Post */}
      <section className="mb-12 md:mb-section-gap" data-aos="fade-up">
        <div className="relative w-full rounded-2xl overflow-hidden shadow-2xl group cursor-pointer img-zoom" style={{ minHeight: "clamp(240px, 45vw, 500px)" }}>
          <Image
            src="/magwagwa.jpg"  
            alt="Magwagwa Divisional HQ Project"
            fill priority sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 scrim-gradient" />
          <div className="absolute bottom-0 left-0 p-8 md:p-12 w-full md:w-3/4">
            <span className="badge-gold mb-4 inline-block">Development Milestone</span>
            <h2 className="font-headline-lg text-headline-lg text-white mb-4 leading-tight">
              Magwagwa Divisional HQ Project Reaches Final Phase
            </h2>
            <p className="font-body-lg text-body-lg text-white/80 mb-6">
              The landmark project to bring essential government services closer to the people is nearing
              completion. This facility will house the ACC, Chief&apos;s office, and a state-of-the-art ICT center.
            </p>
            <a href="#" className="inline-flex items-center gap-2 text-gold font-label-lg hover:text-gold-light transition-colors">
              READ FULL STORY
              <span className="material-symbols-outlined">arrow_forward</span>
            </a>
          </div>
        </div>
      </section>

      <div className="lg:grid lg:grid-cols-[1fr_320px] lg:gap-12">
        {/* News Grid */}
        <section>
          <div className="mag-divider" data-aos="fade-right">
            <p className="section-label">Latest Updates</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {NEWS_CARDS.map((card, i) => (
              <div
                key={card.title}
                data-aos="fade-up"
                data-aos-delay={i * 80}
                className="card-premium bg-white border border-outline-variant/40 rounded-2xl overflow-hidden shadow-sm group"
              >
                <div className="relative h-48 overflow-hidden img-zoom">
                  <Image src={card.image} alt={card.title} fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" />
                </div>
                <div className="p-6">
                  <div className="flex justify-between items-center mb-3">
                    <span className="text-emerald font-label-md text-label-md font-semibold">{card.category}</span>
                    <span className="text-outline font-label-md text-label-md">{card.date}</span>
                  </div>
                  <h4 className="font-headline-sm text-headline-sm mb-3 group-hover:text-emerald transition-colors text-charcoal">
                    {card.title}
                  </h4>
                  <p className="font-body-md text-body-md text-on-surface-variant mb-6 line-clamp-3">{card.excerpt}</p>
                  <a href="#" className="text-emerald font-label-lg flex items-center gap-1 hover:gap-2 transition-all hover:text-emerald-dark">
                    Read More <span className="material-symbols-outlined">chevron_right</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-12 flex justify-center">
            <button className="btn-emerald">LOAD MORE UPDATES</button>
          </div>
        </section>

        {/* Sidebar */}
        <aside className="space-y-8 mt-12 lg:mt-0">
          <div className="bg-white p-6 rounded-2xl border border-outline-variant shadow-sm" data-aos="fade-left">
            <h5 className="font-headline-sm text-headline-sm mb-4 text-charcoal">Search Updates</h5>
            <div className="relative">
              <input type="text" name="search" placeholder="Keywords..." className="input-premium pl-12" />
              <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-outline">search</span>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-outline-variant shadow-sm" data-aos="fade-left" data-aos-delay="100">
            <h5 className="font-headline-sm text-headline-sm mb-4 text-charcoal">Categories</h5>
            <ul className="space-y-3">
              {CATEGORIES.map((cat) => (
                <li key={cat.name}>
                  <a href="#" className="flex justify-between items-center group">
                    <span className="text-on-surface-variant group-hover:text-emerald transition-colors font-body-md">{cat.name}</span>
                    <span className="badge-emerald">{cat.count}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-charcoal p-8 rounded-2xl shadow-lg" data-aos="fade-left" data-aos-delay="200">
            <h5 className="font-headline-sm text-headline-sm mb-2 text-white">Join the Team</h5>
            <span className="gold-rule block mb-4" />
            <p className="font-body-md text-white/60 mb-6">Get weekly updates on our development progress directly to your inbox.</p>
            <form className="space-y-3">
              <input type="email" name="newsletterEmail" placeholder="Email Address" className="input-premium bg-white/10 border-white/20 text-white placeholder:text-white/40" />
              <button type="submit" className="btn-gold w-full justify-center">SIGN UP NOW</button>
            </form>
            <p className="text-xs mt-4 text-white/30">By signing up you agree to our terms &amp; privacy policy.</p>
          </div>
        </aside>
      </div>
    </div>
  );
}
