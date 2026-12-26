import SectionHead from "@/components/SectionHead";

const experiences = [
  {
    role: "MERN Stack Developer",
    context: "Hotel management software",
    period: "Mar 2025 – Present",
    bullets: [
      "Replaced fixed pricing rules with settings each hotel can adjust for room occupancy, per-guest rates and extra beds.",
      "Integrated Booking.com, Expedia and Agoda to send rates and room availability and receive new bookings.",
      "Batched database lookups and sent multiple dates in each inventory update.",
      "Moved business rules into shared services for REST and GraphQL when the mobile team joined the project.",
    ],
  },
  {
    role: "Freelance Web Developer",
    context: "Independent clients",
    period: "Dec 2024 – Feb 2025",
    bullets: [
      "Built a truck rental listing page and a dashboard for managing the fleet’s inventory.",
    ],
  },
  {
    role: "Associate Software Developer",
    context: "Enterprise contract management software",
    period: "Mar 2023 – Dec 2024",
    bullets: [
      "Moved report generation from the browser to background jobs using BullMQ.",
      "Built a shared React and TypeScript component library for client-specific versions of the product.",
      "Investigated production bugs by comparing how different clients configured the same features.",
    ],
  },
];

export default function ExperienceSection() {
  return (
    <section id="experience" className="border-b-2 border-foreground py-16 md:py-20">
      <div className="container px-4 md:px-6">
        <div className="mx-auto max-w-6xl">
          <SectionHead n="01" title="Experience" />
          <div className="space-y-8">
            {experiences.map((job) => (
              <article key={job.role} className="border-2 border-foreground bg-card">
                <div className="flex flex-col border-b-2 border-foreground sm:flex-row">
                  <span className="flex items-center bg-foreground px-4 py-3 text-xs font-bold uppercase tracking-wider text-background">
                    {job.period}
                  </span>
                  <h3 className="px-4 py-3 font-display text-2xl leading-tight md:text-3xl">
                    {job.role}
                  </h3>
                </div>
                <p className="border-b border-border px-4 py-3 text-sm font-bold">{job.context}</p>
                <ul className="list-disc space-y-3 py-5 pl-9 pr-5 text-sm leading-relaxed text-muted-foreground dark:marker:text-primary">
                  {job.bullets.map((point) => <li key={point}>{point}</li>)}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
