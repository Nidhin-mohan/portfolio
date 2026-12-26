import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { posts } from "@/app/writing/posts";

export default function WritingSection() {
  return (
    <section id="writing" className="portfolio-section">
      <h2>Writing</h2>
      <ul className="divide-y divide-line">
        {posts
          .filter((post) => post.summary)
          .map((post) => (
            <li key={post.id} className="py-5 first:pt-0">
              <Link
                href={`/writing#${post.id}`}
                className="group flex items-center justify-between gap-6"
              >
                <div>
                  <h3 className="text-xl font-semibold tracking-tight group-hover:text-accent">
                    {post.title}
                  </h3>
                  <p className="mt-1.5 leading-relaxed text-secondary">
                    {post.summary}
                  </p>
                </div>
                <ArrowUpRight
                  aria-hidden
                  className="shrink-0 text-muted group-hover:text-accent"
                  size={20}
                />
              </Link>
            </li>
          ))}
      </ul>
      <Link href="/writing" className="text-link text-accent">
        All articles <ArrowRight size={17} aria-hidden />
      </Link>
    </section>
  );
}
