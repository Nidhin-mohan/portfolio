import { ArrowUpRight } from "lucide-react";
import { github } from "@/lib/profile";

function BillingFlow() {
  return (
    <figure className="self-center py-3">
      <div className="grid grid-cols-[1fr_minmax(66px,22%)_1fr] items-center text-center text-sm font-medium sm:text-base">
        <div className="rounded-lg border border-line px-2 py-5">
          Guest bill
          <p className="mt-2 text-sm font-normal text-muted">Room + meals</p>
        </div>
        <div className="flex flex-col items-center text-sm text-muted">
          <span>Split →</span>
          <svg
            viewBox="0 0 100 80"
            preserveAspectRatio="none"
            className="my-1 h-20 w-full text-accent"
            fill="none"
            stroke="currentColor"
            aria-hidden
          >
            <path
              d="M0 40H32Q50 40 50 22V18Q50 1 67 1H100M32 40Q50 40 50 58V62Q50 79 67 79H100"
              strokeWidth="1.5"
            />
          </svg>
          <span>← Merge</span>
        </div>
        <div className="grid gap-[18px]">
          <span className="flex h-[60px] items-center justify-center rounded-lg border border-line">
            Room bill
          </span>
          <span className="flex h-[60px] items-center justify-center rounded-lg border border-line">
            Meal bill
          </span>
        </div>
      </div>
      <figcaption className="mt-4 text-center text-sm text-muted">
        Splitting a guest bill moves meal charges to a separate folio.
      </figcaption>
    </figure>
  );
}

export default function ProjectsSection() {
  return (
    <section id="projects" className="portfolio-section">
      <h2>Selected work</h2>
      <article className="grid gap-6 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
        <div>
          <h3 className="text-2xl font-semibold tracking-tight">
            Splitting and merging hotel bills
          </h3>
          <div className="mt-4 space-y-4 leading-7 text-secondary">
            <p>
              A guest might need a separate bill for meals. A company paying for
              several rooms might want one invoice for the whole stay.
            </p>
            <p>
              I built the billing module around a shared document model. To
              split a bill, the system moves selected charges to another folio.
              To merge bills, it collects the charges on one folio.
            </p>
            <p>
              I could reuse that logic across invoice types. The trade-off was
              that some fields stayed empty, and I had to validate tax and
              recipient details separately for each type.
            </p>
          </div>
        </div>
        <BillingFlow />
      </article>
      <article className="mt-9 border-t border-line pt-8">
        <h3 className="text-xl font-semibold tracking-tight">MoodMate</h3>
        <p className="mt-3 max-w-2xl leading-7 text-secondary">
          I built a mood journal that saves an entry as soon as you tap a face.
          You can add details later, check your week at a glance or filter past
          entries by mood and date.
        </p>
        <a className="text-link mt-2" href={github + "/moodmate"}>
          View MoodMate on GitHub <ArrowUpRight size={16} aria-hidden />
        </a>
      </article>
    </section>
  );
}
