export default function Footer() {
  return (
    <footer className="bg-charcoal border-t border-white/10">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-gutter w-full px-6 sm:px-8 md:px-gutter max-w-container-max mx-auto py-12 md:py-16">
        <div>
          <h3 className="font-headline-sm text-headline-sm font-bold text-white mb-2">
            Hon. Joash Nyamoko
          </h3>
          <span className="gold-rule mb-4 block" />
          <p className="text-white/60 text-sm leading-relaxed font-body-md">
            Building a better North Mugirango through visionary leadership and collective action. Kazi ni Kazi.
          </p>
        </div>

        <div>
          <h4 className="section-label mb-5">Quick Links</h4>
          <ul className="space-y-3">
            <li><a className="footer-link" href="#">Constituency Office</a></li>
            <li><a className="footer-link" href="#">Volunteer</a></li>
            <li><a className="footer-link" href="#">Donate</a></li>
          </ul>
        </div>

        <div>
          <h4 className="section-label mb-5">Legal</h4>
          <ul className="space-y-3">
            <li><a className="footer-link" href="#">Privacy Policy</a></li>
            <li><a className="footer-link" href="#">Terms of Service</a></li>
          </ul>
        </div>

        <div>
          <h4 className="section-label mb-5">Campaign HQ</h4>
          <p className="text-white/60 text-sm">North Mugirango, Nyamira County</p>
          <p className="text-white/60 text-sm mt-2">Email: info@honnyamoko.com</p>
          <p className="mt-5 font-label-lg text-label-lg uppercase font-bold text-gold">
            UDA — Kazi ni Kazi
          </p>
        </div>
      </div>

      <div className="border-t border-white/10 py-6">
        <p className="text-center text-white/40 text-xs font-label-md tracking-wider">
          © {new Date().getFullYear()} Hon. Joash Nyamoko. All rights reserved. UDA — Kazi ni Kazi.
        </p>
      </div>
    </footer>
  );
}
