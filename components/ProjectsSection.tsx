import SectionHead from "@/components/SectionHead";

export default function ProjectsSection() {
  return (
    <section id="projects" className="border-b-2 border-foreground py-16 md:py-20">
      <div className="container px-4 md:px-6">
        <div className="mx-auto max-w-6xl">
          <SectionHead n="02" title="Selected work" />
          <div className="grid gap-8 lg:grid-cols-5">
            <article className="border-2 border-foreground bg-card p-5 md:p-7 lg:col-span-3">
              <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Professional</p>
              <h3 className="mb-5 mt-3 font-display text-3xl leading-tight md:text-4xl">
                Splitting and merging hotel bills
              </h3>
              <div className="space-y-4 text-sm leading-relaxed text-muted-foreground">
                <p>
                  A guest can ask the front desk to put restaurant charges on a
                  separate bill. The hotel may also need to combine charges from
                  several bills into one invoice.
                </p>
                <p>
                  I built the billing module around a shared document model. To
                  split a bill, the system moves selected charges to a separate
                  folio. To merge bills, it groups the charges on one folio.
                </p>
                <p>
                  This kept the split and merge logic the same across invoice
                  types. The trade-off was that some fields stayed empty, and I
                  had to validate tax and recipient details in application code
                  for each type.
                </p>
              </div>
            </article>
            <article className="border-2 border-border p-5 md:p-7 lg:col-span-2">
              <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Personal</p>
              <h3 className="mb-5 mt-3 font-display text-3xl leading-tight md:text-4xl">MoodMate</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                I built a mood journal that saves an entry as soon as you tap a
                face. You can add details later, check your week at a glance or
                filter past entries by mood and date.
              </p>
              <a
                href="https://github.com/Nidhin-mohan/moodmate"
                className="mt-6 inline-block text-sm font-bold underline underline-offset-4 hover:decoration-2"
              >
                View MoodMate on GitHub
              </a>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
