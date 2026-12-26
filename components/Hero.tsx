import { ArrowDown, ArrowUpRight, MapPin } from "lucide-react";
import { github } from "@/lib/profile";
import Kochi from "./Kochi";

export default function Hero() {
  return (
    <section
      id="hero"
      className="grid items-center gap-8 pb-8 pt-14 md:grid-cols-[1.35fr_1fr] md:gap-4 md:py-20 lg:py-24"
    >
      <div>
        <h1 className="text-[clamp(2.7rem,11vw,5.25rem)] font-semibold leading-[1.06] tracking-[-0.065em] md:text-[clamp(3rem,7vw,5.25rem)]">
          Nidhin Mohan
        </h1>
        <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1">
          <p className="text-xl font-medium tracking-tight text-accent md:text-2xl">
            Software Engineer
          </p>
          <span className="inline-flex items-center gap-1.5 text-[15px] text-muted">
            <MapPin size={16} aria-hidden /> Kochi, India
          </span>
        </div>
        <p className="mt-6 max-w-[32rem] text-[17px] leading-relaxed text-secondary md:text-lg md:leading-relaxed">
          I build backend services for hotel billing, room pricing and booking
          integrations. I have 3.5 years of experience in tech, working with
          Node.js, TypeScript and React.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-3 sm:gap-x-7 text-[15px]">
          <a
            href="#experience"
            className="inline-flex min-h-12 items-center gap-2 rounded-lg bg-accent px-3 sm:gap-3 sm:px-5 font-semibold text-background hover:bg-foreground"
          >
            View experience <ArrowDown size={17} aria-hidden />
          </a>
          <a href={github} className="text-link">
            GitHub <ArrowUpRight size={17} aria-hidden />
          </a>
        </div>
      </div>
      <Kochi />
    </section>
  );
}
