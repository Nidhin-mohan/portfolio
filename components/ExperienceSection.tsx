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
    <section id="experience" className="portfolio-section">
      <h2>Experience</h2>
      <div className="divide-y divide-line">
        {experiences.map((job, index) => (
          <article
            key={job.role}
            className="grid gap-2 py-8 first:pt-0 last:pb-0 md:grid-cols-[26%_1fr] md:gap-6"
          >
            <p className="pt-1 text-[15px] tabular-nums text-muted">
              {job.period}
            </p>
            <div>
              <h3
                className={
                  index === 0
                    ? "text-2xl font-semibold tracking-tight"
                    : "text-xl font-semibold tracking-tight"
                }
              >
                {job.role}
              </h3>
              <p className="mt-1 text-muted">{job.context}</p>
              {job.bullets.length === 1 ? (
                <p className="mt-3 leading-7 text-secondary">
                  {job.bullets[0]}
                </p>
              ) : (
                <ul className="mt-4 list-disc space-y-2 pl-5 leading-7 text-secondary marker:text-muted">
                  {job.bullets.map((point) => (
                    <li key={point} className="pl-1">
                      {point}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
