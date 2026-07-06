"use client";

import Image from "next/image";
import type { FormEvent } from "react";

interface RegistrationCenter {
  name: string;
  hours: string;
}

const CENTERS: RegistrationCenter[] = [
  { name: "Ekerenyo Market Center", hours: "Open: Mon - Fri (8 AM - 5 PM)" },
  { name: "Magwagwa Sub-County Office", hours: "Open: Daily (Registration Drive)" },
  { name: "Mokomoni Primary School", hours: "Temporary Station: Available until Friday" },
];

const WARDS = ["Ekerenyo", "Bokeira", "Magwagwa", "Itibo", "Bomwagamo"];
const INTEREST_AREAS = ["Mobilization", "Door-to-Door", "Communications", "Logistics"];

export default function GetInvolvedPage() {
  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const payload = Object.fromEntries(formData);
    console.log("Volunteer application:", payload);
  };

  return (
    <>
      {/* Hero */}
      <section
        className="relative w-full overflow-hidden flex items-center"
        style={{
          backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuC1Z2EM0Bu4bdwEhoiN5p3s1JtjWQUR3UL4AvDTPxO-mXCn6zCHK-DxqYfUYWcUyFWtjEeyeEp2zTvD-MoceT6ugM4mHr9eFdf__3ke09tHBwRnT3jBDouqDggMgytP5Y714-foTvZlmPFr7Gq0iP-eVPoFOUV9D1Da6DdoW4VrJAl-Ap1S4WvBLdZBhSoBENad-LcVlXsQQxBt_FWEIxnBvrfpK8ewpfrQbTCBhi1SogBDBNn-SV4ZHVNrqhp7-mykvHqbqvZc1FA')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          minHeight: "clamp(320px, 60vh, 600px)",
        }}
      >
        <div className="absolute inset-0 bg-charcoal/70" />
        <div className="relative z-10 w-full max-w-container-max mx-auto px-6 sm:px-8 md:px-gutter py-16 md:py-24 text-white">
          <div className="max-w-2xl" data-aos="fade-up">
            <p className="section-label mb-3">Get Involved · 2027</p>
            <h1
              className="font-bold uppercase mb-4 leading-tight text-[28px] sm:text-[38px] md:text-[52px] lg:text-[64px]"
              style={{ fontFamily: "Outfit, sans-serif", letterSpacing: "-0.02em" }}
            >
              Join the Movement
            </h1>
            <p className="text-sm sm:text-base md:text-body-lg mb-8 text-white/70 max-w-lg">
              Stand with us as we continue to deliver development, electricity, and prosperity to the people.
              Your support is the engine of our progress.
            </p>
            <div className="flex flex-wrap gap-4">
              <a href="#volunteer" className="btn-emerald">Volunteer Now</a>
              <a href="#donate" className="btn-gold">Donate Support</a>
            </div>
          </div>
        </div>
      </section>

      <div className="w-full max-w-container-max mx-auto px-base md:px-gutter py-section-gap">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter">
          {/* Volunteer Form */}
          <section className="lg:col-span-7" id="volunteer">
            <div className="mb-10" data-aos="fade-right">
              <p className="section-label mb-3">Volunteer</p>
              <h2 className="font-headline-lg text-headline-lg text-charcoal mb-3">
                Let&apos;s Build the Future Together
              </h2>
              <span className="gold-rule block mb-4" />
              <p className="font-body-lg text-body-lg text-on-surface-variant">
                Our campaign is powered by volunteers. Whether you are a grassroots organizer or a digital
                advocate, there is a place for you in the movement.
              </p>
            </div>
            <form
              onSubmit={handleSubmit}
              data-aos="fade-up"
              className="space-y-6 bg-white p-8 rounded-2xl shadow-lg border border-outline-variant/40"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="fullName" className="font-label-md text-label-md text-on-surface-variant block">Full Name</label>
                  <input id="fullName" name="fullName" type="text" placeholder="Enter your name" className="input-premium" />
                </div>
                <div className="space-y-2">
                  <label htmlFor="email" className="font-label-md text-label-md text-on-surface-variant block">Email Address</label>
                  <input id="email" name="email" type="email" placeholder="email@example.com" className="input-premium" />
                </div>
                <div className="space-y-2">
                  <label htmlFor="ward" className="font-label-md text-label-md text-on-surface-variant block">Ward</label>
                  <select id="ward" name="ward" defaultValue="" className="input-premium">
                    <option value="" disabled>Select your Ward</option>
                    {WARDS.map((ward) => <option key={ward} value={ward}>{ward}</option>)}
                  </select>
                </div>
                <div className="space-y-2">
                  <label htmlFor="interest" className="font-label-md text-label-md text-on-surface-variant block">Area of Interest</label>
                  <select id="interest" name="interest" defaultValue="" className="input-premium">
                    <option value="" disabled>How would you like to help?</option>
                    {INTEREST_AREAS.map((area) => <option key={area} value={area}>{area}</option>)}
                  </select>
                </div>
              </div>
              <div className="space-y-2">
                <label htmlFor="message" className="font-label-md text-label-md text-on-surface-variant block">Additional Message (Optional)</label>
                <textarea id="message" name="message" placeholder="Tell us more about yourself..." rows={4} className="input-premium resize-none" />
              </div>
              <button type="submit" className="btn-emerald w-full justify-center">Submit Application</button>
            </form>
          </section>

          {/* Sidebar */}
          <aside className="lg:col-span-5 space-y-8">
            <div
              id="donate"
              data-aos="fade-left"
              className="card-premium bg-charcoal p-8 rounded-2xl shadow-xl border border-white/10"
            >
              <div className="flex items-center gap-3 mb-4">
                <span className="material-symbols-outlined text-gold text-4xl">volunteer_activism</span>
                <h3 className="font-headline-md text-headline-md text-white">Support the Mission</h3>
              </div>
              <span className="gold-rule block mb-5" />
              <p className="font-body-md text-body-md text-white/60 mb-6">
                Every contribution, large or small, fuels our journey toward a better constituency.
              </p>
              <div className="space-y-4">
                {[
                  { label: "M-Pesa Paybill", value: "888 222", icon: "payments" },
                  { label: "Account Number", value: "NYAMOKO2027", icon: "account_balance" },
                ].map((item) => (
                  <div key={item.label} className="flex items-center justify-between p-4 bg-white/10 rounded-xl border border-white/10">
                    <div>
                      <p className="font-label-md text-label-md uppercase tracking-wider text-white/50">{item.label}</p>
                      <p className="font-headline-sm text-headline-sm font-bold text-white">{item.value}</p>
                    </div>
                    <span className="material-symbols-outlined text-gold text-3xl">{item.icon}</span>
                  </div>
                ))}
              </div>
              <button className="btn-gold w-full justify-center mt-8">Give Online Now</button>
            </div>

            <div
              data-aos="fade-left"
              data-aos-delay="100"
              className="card-premium bg-white p-8 rounded-2xl border border-outline-variant shadow-sm"
            >
              <div className="flex items-center gap-3 mb-5">
                <span className="material-symbols-outlined text-emerald text-3xl">how_to_reg</span>
                <h3 className="font-headline-sm text-headline-sm text-charcoal">Voter Registration</h3>
              </div>
              <p className="font-body-md text-body-md text-on-surface-variant mb-6">
                Your vote is your voice. Ensure you are registered at your nearest station in North Mugirango.
              </p>
              <div className="space-y-4">
                {CENTERS.map((center) => (
                  <div key={center.name} className="flex gap-4 items-start">
                    <div className="bg-emerald-subtle p-2 rounded-lg text-emerald shrink-0">
                      <span className="material-symbols-outlined">location_on</span>
                    </div>
                    <div>
                      <p className="font-label-lg text-label-lg text-charcoal">{center.name}</p>
                      <p className="font-body-md text-body-md text-on-surface-variant">{center.hours}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-8 relative h-48 rounded-xl overflow-hidden border border-outline-variant img-zoom">
                <Image
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAFHeZSk15TmIyk7hU6fHeBChZiPHkrrtfZBUcK7Y9Jd_GTath2Qyw8tlax3GUTlssT-E_d7q5mawzmMvJhglQbk2M1WpmqIg8M5BKGe6Syrc6rjG020SXifJeLx7_vGNeKVya3zPfFJnC62UBOQyA-B-yQpDmlgeROr0JxaJgEq1YpAgyllF_i8hmdk9BRUqBavRdSsAeQMWD2_Maph6B2bIOETUN6fYXcUYg1ocpIINswUqVQdReDJ8EkPLNxHjTndqZelG2_a-g"
                  alt="Voter registration centers map"
                  fill sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 flex items-center justify-center bg-charcoal/20 hover:bg-charcoal/30 cursor-pointer transition-all">
                  <span className="bg-white/90 px-4 py-2 rounded-full font-label-md text-label-md shadow-md text-emerald">
                    Open Interactive Map
                  </span>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>

      {/* Movement Goal */}
      <section className="bg-charcoal text-white py-16">
        <div className="max-w-container-max mx-auto px-base md:px-gutter text-center">
          <p className="section-label mb-4" data-aos="fade-up">Movement Goal</p>
          <h2 className="font-headline-lg text-headline-lg mb-4 text-white" data-aos="fade-up" data-aos-delay="100">Our Movement Goal</h2>
          <p className="font-body-lg text-body-lg text-white/60 mb-10 max-w-xl mx-auto" data-aos="fade-up" data-aos-delay="150">
            Help us reach 50,000 newly registered voters across the constituency to secure our shared future.
          </p>
          <div className="max-w-2xl mx-auto progress-bar mb-4" data-aos="fade-up" data-aos-delay="200">
            <div className="progress-bar-fill" style={{ width: "72%" }} />
          </div>
          <div className="flex justify-between max-w-2xl mx-auto font-label-lg text-label-lg text-white/50">
            <span>Current: 36,000 Supporters</span>
            <span>Goal: 50,000</span>
          </div>
        </div>
      </section>
    </>
  );
}
