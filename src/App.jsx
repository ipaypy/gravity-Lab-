import { MessageCircle, Instagram } from "lucide-react";
import Nav from "./components/Nav";
import Faq from "./components/Faq";
import { Reveal, Btn, Section, H2 } from "./components/ui";
import {
  site,
  nav,
  wa,
  programs,
  skills,
  schedule,
  pricing,
  idr,
  groupClassGallery,
} from "./data/content";
import logo2 from "./img/Gambar 1.png";
import logo3 from "./img/Gambar 3.png";

export default function App() {
  return (
    <>
      <Nav />
      <main>
        {/* 02 — Hero */}
        <section
          id="home"
          className="min-h-screen bg-ink px-6 md:px-12 pt-24 md:pt-28 pb-14 flex flex-col justify-between"
        >
          <div className="mx-auto w-full max-w-7xl flex justify-between text-xs font-semibold uppercase tracking-[0.25em] text-paper/70">
            <span>Calisthenics Coaching</span>
            <span>Bogor, Indonesia</span>
          </div>
          <div className="mx-auto w-full max-w-7xl my-8 md:my-12 relative">
            {/* GL icon mark — decorative, anchored to the right edge of the headline block */}
            <img
              src={logo3}
              alt=""
              aria-hidden="true"
              className="pointer-events-none absolute right-0 top-1/2 -translate-y-1/2 w-48 md:w-72 opacity-10 select-none"
            />
            <h1 className="text-[13vw] sm:text-[10vw] lg:text-[9rem] font-black uppercase leading-[0.9] tracking-tighter relative z-10">
              Build Strength.
              <br />
              <span className="text-green">Master</span> Your Body.
            </h1>
          </div>
          <div className="mx-auto w-full max-w-7xl grid gap-10 md:grid-cols-2 items-end border-t border-paper/15 pt-8">
            <div>
              <p className="text-xl md:text-2xl font-bold">
                Structured calisthenics coaching for beginners and experienced
                athletes.
              </p>
              <p className="mt-3 max-w-md text-paper/70">
                Build strength, control, and confidence one movement at a time.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 md:justify-end">
              <Btn href="#programs">Explore Programs</Btn>
              <Btn
                href={wa()}
                variant="outline"
                target="_blank"
                rel="noreferrer"
              >
                Join a Class
              </Btn>
            </div>
          </div>
        </section>

        {/* 03 — About */}
        <Section id="about" dark={false}>
          <div className="grid gap-16 md:grid-cols-12">
            <Reveal className="md:col-span-7">
              <H2>More than just training.</H2>
              <div className="mt-8 space-y-5 max-w-xl text-ink/80 leading-relaxed">
                <p>
                  Gravity Lab is a calisthenics coaching space built around
                  structured progression, consistency, and community.
                </p>
                <p>
                  Whether you are starting with your first push-up or working
                  toward advanced skills, we help you understand your body and
                  progress with purpose.
                </p>
              </div>
            </Reveal>
            <div
              className="md:col-span-5 flex md:justify-end items-end"
              aria-hidden="true"
            >
              <div className="text-[9rem] sm:text-[12rem] md:text-[14rem] font-black leading-none text-green">
                60
              </div>
              <div className="pb-6 pl-4 font-bold leading-tight">
                minutes
                <br />
                of focused
                <br />
                training
              </div>
            </div>
          </div>
        </Section>

        {/* 04 — Programs */}
        <Section id="programs">
          <Reveal>
            <H2>
              Find your way to <span className="text-green">stronger.</span>
            </H2>
          </Reveal>
          <div className="mt-16 border-t border-paper/20">
            {programs.map((p, i) => (
              <Reveal key={p.name}>
                <div className="grid gap-4 md:grid-cols-12 py-10 border-b border-paper/20">
                  <span className="md:col-span-1 text-green font-bold">
                    0{i + 1}
                  </span>
                  <h3 className="md:col-span-5 text-3xl md:text-4xl font-extrabold uppercase">
                    {p.name}
                  </h3>
                  <p className="md:col-span-6 text-paper/75 leading-relaxed max-w-lg">
                    {p.text}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </Section>

        {/* 04.5 — Group Class Documentation */}
        <Section id="gallery" dark={true}>
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 border-b border-paper/15 pb-8">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.25em] text-green">
                  Dokumentasi &middot; Group Class
                </p>
                <H2 className="mt-3">Inside the session.</H2>
              </div>
              <p className="max-w-md text-paper/70 text-sm md:text-base leading-relaxed">
                Suasana latihan nyata di Gravity Lab. Progres terstruktur, bimbingan teknik dari pelatih, dan komunitas yang saling memotivasi di setiap repetisi.
              </p>
            </div>
          </Reveal>

          <div className="mt-12 md:mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {groupClassGallery.map((item, index) => (
              <Reveal key={index}>
                <figure className="group flex flex-col bg-paper/[0.02] border border-paper/15 overflow-hidden">
                  <div className="relative aspect-[4/5] overflow-hidden bg-paper/5">
                    <img
                      src={item.src}
                      alt={item.alt}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                    <div className="absolute top-4 left-4 bg-ink/80 backdrop-blur-sm border border-paper/15 px-2.5 py-1 text-[11px] font-bold tracking-wider text-paper uppercase">
                      0{index + 1}
                    </div>
                  </div>
                  <figcaption className="p-4 flex items-center justify-between border-t border-paper/15 bg-ink">
                    <span className="text-xs font-bold uppercase tracking-wider text-paper/90">
                      {item.label}
                    </span>
                    <span className="text-[11px] font-semibold text-green uppercase tracking-widest">
                      Gravity Lab
                    </span>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>

          <div className="mt-12 pt-8 border-t border-paper/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="text-sm font-semibold text-paper/70">
              Siap memulai repetisi pertamamu bersama komunitas calisthenics Bogor?
            </p>
            <Btn
              href={wa('Hi Gravity Lab, saya ingin join Group Class berikutnya.')}
              target="_blank"
              rel="noreferrer"
            >
              Join Group Class
            </Btn>
          </div>
        </Section>

        {/* 05 — Schedule */}
        <Section id="schedule" dark={false}>
          <Reveal>
            <H2>Find your training time.</H2>
            <p className="mt-6 font-semibold text-green">
              {schedule.days}. {schedule.duration} per session.
            </p>
          </Reveal>
          <div className="mt-16 overflow-x-auto">
            <table className="w-full text-sm border-t border-ink/20">
              <thead>
                <tr className="border-b border-ink/20">
                  <th className="py-4 pr-8 text-left font-semibold uppercase tracking-[0.15em] text-ink/60 w-32">
                    Day
                  </th>
                  <th className="py-4 pr-8 text-left font-semibold uppercase tracking-[0.15em] text-ink/60">
                    Morning
                  </th>
                  <th className="py-4 text-left font-semibold uppercase tracking-[0.15em] text-ink/60">
                    Evening
                  </th>
                </tr>
              </thead>
              <tbody>
                {schedule.rows.map((r) => (
                  <tr
                    key={r.day}
                    className="border-b border-ink/10 hover:bg-ink/5 transition-colors"
                  >
                    <td className="py-4 pr-8 font-bold">{r.day}</td>
                    <td className="py-4 pr-8 text-ink/80">{r.morning}</td>
                    <td className="py-4 text-ink/80">{r.evening}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-10">
            <Btn
              href={wa("Hi Gravity Lab, I would like to book a session.")}
              target="_blank"
              rel="noreferrer"
            >
              Book your session
            </Btn>
          </div>
        </Section>

        {/* 06 — Skills */}
        <Section id="skills">
          <Reveal>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-paper/70">
              Skills you can develop
            </p>
            <H2 className="mt-4">
              What you can <span className="text-green">master.</span>
            </H2>
          </Reveal>
          <ul className="mt-12 grid grid-cols-2 md:grid-cols-3 border-l border-t border-paper/20">
            {skills.map((s) => (
              <li
                key={s}
                className="border-r border-b border-paper/20 p-5 md:p-8 text-lg md:text-2xl font-bold uppercase hover:bg-green transition-colors cursor-default"
              >
                {s}
              </li>
            ))}
          </ul>
        </Section>

        {/* 07 — Pricing */}
        <Section id="pricing" dark={false}>
          <Reveal>
            <H2>Invest in your strength.</H2>
          </Reveal>
          <div className="mt-16 grid gap-px bg-ink/15 md:grid-cols-2">
            {pricing.map((g) => (
              <div key={g.name} className="bg-paper p-8 md:p-12 flex flex-col">
                <h3 className="text-2xl font-extrabold uppercase text-ink">
                  {g.name}
                </h3>
                <dl className="mt-8 flex-1 space-y-8">
                  {g.items.map(([l, n]) => (
                    <div key={l}>
                      <dt className="text-sm font-semibold uppercase tracking-[0.15em] text-ink/60">
                        {l}
                      </dt>
                      <dd className="mt-1 text-4xl md:text-5xl font-black tracking-tight">
                        {idr(n)}
                      </dd>
                    </div>
                  ))}
                  {g.bundles && (
                    <div>
                      <dt className="text-sm font-semibold uppercase tracking-[0.15em] text-ink/60 mb-4">
                        Bundle packages
                      </dt>
                      <dd className="space-y-3">
                        {g.bundles.map((b) => (
                          <div key={b.label} className="flex items-center justify-between border border-ink/15 p-4">
                            <div>
                              <span className="font-bold text-ink">{b.label}</span>
                              <span className="ml-2 text-xs font-semibold uppercase tracking-wider text-green">{b.saving}</span>
                            </div>
                            <span className="text-2xl font-black tracking-tight">{idr(b.price)}</span>
                          </div>
                        ))}
                      </dd>
                    </div>
                  )}
                </dl>
                <div className="mt-10">
                  <Btn
                    href={wa(
                      `Hi Gravity Lab, I would like to book: ${g.name}.`,
                    )}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {g.cta}
                  </Btn>
                </div>
              </div>
            ))}
          </div>
        </Section>

        {/* 07.5 — Location */}
        <Section id="location">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 border-b border-paper/15 pb-8">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.25em] text-green">Lokasi</p>
                <H2 className="mt-3">Find us here.</H2>
              </div>
              <div className="text-sm text-paper/70 leading-relaxed max-w-xs">
                <p className="font-semibold text-paper">NEOS Royal Club</p>
                <p className="mt-1">Bogor, Indonesia</p>
                <a
                  href="https://maps.google.com/?q=NEOS+Royal+Club+Bogor"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-block mt-2 text-green font-semibold hover:underline underline-offset-4"
                >
                  Open in Google Maps
                </a>
              </div>
            </div>
          </Reveal>
          <div className="mt-10 w-full overflow-hidden border border-paper/15" style={{ aspectRatio: '16/7' }}>
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3963.068292257038!2d106.82268787380589!3d-6.638441564892681!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69c900266b21c3%3A0x914669b08711ff76!2sNEOS%20Royal%20Club!5e0!3m2!1sen!2sid!4v1795873303697!5m2!1sen!2sid"
              width="100%"
              height="100%"
              style={{ border: 0, display: 'block' }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
              title="Gravity Lab location — NEOS Royal Club, Bogor"
            />
          </div>
        </Section>

        {/* 08 — FAQ */}
        <Section id="faq">
          <Reveal>
            <H2>Good to know.</H2>
          </Reveal>
          <Faq />
        </Section>

        {/* 09 — Final CTA */}
        <Section id="contact" dark={false}>
          <h2 className="text-[12vw] md:text-[9rem] font-black uppercase leading-[0.9] tracking-tighter">
            Your first rep
            <br />
            <span className="text-green">starts here.</span>
          </h2>
          <p className="mt-10 max-w-md text-xl text-ink/80">
            Start your calisthenics journey with Gravity Lab.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row gap-4">
            <Btn
              href={wa("Hi Gravity Lab, I would like to join Gravity Lab.")}
              target="_blank"
              rel="noreferrer"
            >
              Join Gravity Lab
            </Btn>
          </div>
        </Section>
      </main>

      {/* 10 — Footer */}
      <footer className="bg-ink border-t border-paper/15 px-6 md:px-12 py-16">
        <div className="mx-auto max-w-7xl grid gap-10 md:grid-cols-3">
          <div>
            <img
              src={logo2}
              alt="Gravity Lab"
              width={180}
              className="w-44 h-auto object-contain"
            />
            <p className="mt-3 text-sm text-paper/60">Bogor, Indonesia</p>
          </div>
          <ul className="grid grid-cols-2 gap-2 text-sm font-semibold">
            {nav.map(([l, id]) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  className="hover:underline underline-offset-4 cursor-pointer"
                >
                  {l}
                </a>
              </li>
            ))}
          </ul>
          <div className="space-y-2 text-sm">
            <a
              href={site.instagram}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 hover:underline cursor-pointer"
            >
              <Instagram size={16} aria-hidden="true" /> Instagram{" "}
              {/* TODO: update handle */}
            </a>
            <a
              href={wa()}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 hover:underline cursor-pointer"
            >
              <MessageCircle size={16} aria-hidden="true" /> WhatsApp
            </a>
          </div>
        </div>
        <p className="mx-auto max-w-7xl mt-12 pt-6 border-t border-paper/15 text-xs text-paper/60">
          © {new Date().getFullYear()} Gravity Lab. All rights reserved.
        </p>
      </footer>

      {/* Floating WhatsApp CTA */}
      <a
        href={wa()}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat with Gravity Lab on WhatsApp"
        className="fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center bg-green text-paper border border-paper/30 hover:bg-paper hover:text-ink transition-colors cursor-pointer"
      >
        <MessageCircle aria-hidden="true" />
      </a>
    </>
  );
}
