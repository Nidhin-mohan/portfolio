import { ArrowUpRight } from "lucide-react";
import { email, github, linkedin } from "@/lib/profile";

export default function ContactSection() {
  return (
    <section id="contact" className="portfolio-section">
      <h2>Contact</h2>
      <div className="flex flex-wrap items-center justify-between gap-x-12 gap-y-4">
        <a
          className="text-link break-all text-lg tracking-tight text-accent sm:text-2xl"
          href={"mailto:" + email}
        >
          {email}
        </a>
        <div className="flex gap-7">
          <a className="text-link" href={github}>
            GitHub <ArrowUpRight size={17} aria-hidden />
          </a>
          <a className="text-link" href={linkedin}>
            LinkedIn <ArrowUpRight size={17} aria-hidden />
          </a>
        </div>
      </div>
    </section>
  );
}
