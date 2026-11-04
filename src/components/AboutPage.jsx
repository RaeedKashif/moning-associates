import About      from './About.jsx';
import Philosophy from './Philosophy.jsx';
import Team       from './Team.jsx';
import { INQUIRY_FORMS } from '../lib/inquiryForms.js';

// Everything about Steven himself lives here, so the homepage can stay about
// the business: what Moning & Associates does and how to get started.
export default function AboutPage() {
  return (
    <main className="pt-[76px]">
      <section className="bg-navy px-5 md:px-[6%] pt-14 md:pt-20 pb-12 md:pb-16">
        <div className="max-w-3xl">
          <span className="text-[0.72rem] font-semibold tracking-[0.32em] uppercase text-gold
                           flex items-center gap-3 mb-5">
            <span className="w-8 h-px bg-gold" /> About
          </span>
          <h1 className="font-serif font-semibold leading-[1.08] text-white
                         text-[clamp(2.2rem,4.6vw,4rem)]">
            Steven Moning, REALTOR&reg;
          </h1>
          {/* TREC: the brokerage name stays at least half the size of the agent name. */}
          <p className="text-gold font-medium tracking-wider mt-2
                        text-[clamp(1.1rem,2.3vw,2rem)]">
            Brokered by eXp Realty
          </p>
          <p className="text-white/70 text-[clamp(0.95rem,1.4vw,1.05rem)] leading-[1.6]
                        max-w-2xl mt-6">
            Steven has sold real estate in Dallas–Fort Worth since 2006 and leads
            Moning &amp; Associates. This page covers his background, how he works,
            and the people who handle your file day to day.
          </p>
        </div>
      </section>

      <About />
      <Philosophy />
      <Team />

      <section className="bg-cream px-5 md:px-[6%] py-16 md:py-20 border-t border-black/[0.06]">
        <div className="max-w-3xl">
          <h2 className="font-serif text-navy font-semibold leading-[1.15]
                         text-[clamp(1.6rem,3vw,2.4rem)]">
            Want to work with Steven?
          </h2>
          <p className="text-slate leading-[1.6] mt-4 max-w-xl">
            Tell him whether you are buying or selling. The intake takes about five
            minutes, and he replies within one business day.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            {INQUIRY_FORMS.map(f => (
              <a key={f.key} href={`#/${f.slug}`} className="btn-outline-navy">
                {f.toggleLabel}
                <span className="w-5 h-5 rounded-full bg-gold/15 grid place-items-center text-xs">
                  &rarr;
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
