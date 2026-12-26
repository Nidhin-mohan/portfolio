import Link from "next/link";

export default function Hero() {
  return (
    <section id="hero" className="border-b-2 border-foreground">
      <div className="container px-4 py-14 md:px-6 md:py-20">
        <div className="mx-auto max-w-6xl">
          <div className="flex items-center justify-between gap-3">
            <h1
              className="glitch font-display whitespace-nowrap text-[min(12vw,9.5rem)]"
              data-text="Nidhin Mohan"
            >
              Nidhin Mohan
            </h1>
            <Link
              href="/genjutsu"
              aria-label="Tsukuyomi, a WebGL experiment"
              className="flex h-12 w-12 shrink-0 items-center justify-center border-2 border-foreground bg-primary font-display text-2xl text-primary-foreground transition-colors hover:bg-foreground hover:text-background md:h-20 md:w-20 md:text-4xl"
            >
              NM
            </Link>
          </div>
          <div className="mt-5 flex flex-wrap items-center gap-4 md:gap-6">
            <span className="-rotate-1 border-2 border-foreground bg-primary px-4 py-2 font-display text-xl text-primary-foreground md:text-2xl">
              Software Engineer
            </span>
            <span className="text-sm text-muted-foreground">Kochi, India</span>
          </div>
          <p className="mt-9 max-w-3xl text-pretty text-sm leading-relaxed text-muted-foreground md:text-base md:leading-7">
            I have 3.5 years of experience in tech. I build backend services
            that hotels use to price rooms, bill guests and update availability
            on booking sites. I work with Node.js, TypeScript and React.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-6">
            <Link
              href="/#experience"
              className="bg-primary px-5 py-4 text-xs font-bold uppercase tracking-wider text-primary-foreground transition-colors hover:bg-foreground hover:text-background"
            >
              View experience
            </Link>
            <a href="https://github.com/Nidhin-mohan" className="text-sm underline underline-offset-4 hover:decoration-2">
              GitHub
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
