import SectionHead from "@/components/SectionHead";

const links = [
  { label: "nidhinmohannidhin@gmail.com", href: "mailto:nidhinmohannidhin@gmail.com" },
  { label: "GitHub", href: "https://github.com/Nidhin-mohan" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/nidhinm/" },
];

export default function ContactSection() {
  return (
    <section id="contact" className="border-b-2 border-foreground py-16 md:py-20">
      <div className="container px-4 md:px-6">
        <div className="mx-auto max-w-6xl">
          <SectionHead n="05" title="Contact" />
          <div className="flex flex-wrap gap-x-10 gap-y-5 text-sm md:text-base">
            {links.map(({ label, href }) => (
              <a key={href} href={href} className="break-all underline underline-offset-4 hover:decoration-2">
                {label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
