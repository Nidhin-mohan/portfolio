const technologies = [
  ["Languages", "TypeScript, JavaScript"],
  ["Backend", "Node.js, Express, REST, GraphQL"],
  ["Data", "MongoDB, Redis"],
  ["Frontend", "React, Next.js"],
  ["Infrastructure", "AWS, Docker, GitHub Actions"],
  ["Background jobs", "BullMQ"],
];

export default function AboutSection() {
  return (
    <section id="about" className="portfolio-section">
      <h2>About</h2>
      <div className="grid gap-8 lg:grid-cols-2 lg:gap-16">
        <div className="space-y-4 leading-7 text-secondary">
          <p>
            I started out as a telecom field engineer. While maintaining mobile
            networks, I taught myself web development and later joined a
            JavaScript bootcamp.
          </p>
          <p>
            My first software job was on a contract management platform. I
            worked across the frontend and backend before moving into hotel
            software, where I spend most of my time on APIs and third-party
            integrations.
          </p>
        </div>
        <dl
          className="divide-y divide-line text-[15px] leading-relaxed"
          aria-label="Core technologies"
        >
          {technologies.map(([area, tools]) => (
            <div
              key={area}
              className="grid gap-1 py-3 first:pt-0 sm:grid-cols-[10rem_1fr]"
            >
              <dt className="font-medium">{area}</dt>
              <dd className="text-secondary">{tools}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
