// A short pointer from the homepage to the About page. The full bio, the
// approach and the team all live on #/about now.
export default function MeetSteven() {
  return (
    <section className="py-20 md:py-24 px-5 md:px-[6%]">
      <div className="reveal grid md:grid-cols-[220px_1fr] gap-8 md:gap-12 items-center max-w-5xl">
        <div className="w-40 md:w-full aspect-square rounded-2xl overflow-hidden">
          <img
            src="/assets/Tan Hi-Res.jpg"
            alt="Steven Moning, REALTOR®"
            loading="lazy"
            className="w-full h-full object-cover object-[center_top]"
          />
        </div>
        <div>
          <span className="section-tag">Who you'll work with</span>
          <h2 className="font-serif text-navy font-semibold leading-[1.15]
                         text-[clamp(1.6rem,3vw,2.4rem)]">
            Steven Moning leads the team.
          </h2>
          <p className="text-slate leading-[1.6] mt-4 max-w-xl">
            Licensed in Texas since 2006, with a Master's in Information Systems and a
            background in bank-owned and investor deals. He and a team of five handle
            every file, from the first call through closing.
          </p>
          <a href="#/about" className="btn-outline-navy mt-7">
            About Steven and the team
            <span className="w-5 h-5 rounded-full bg-gold/15 grid place-items-center text-xs">
              &rarr;
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
