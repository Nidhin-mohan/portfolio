import Link from "next/link";
import SectionHead from "@/components/SectionHead";
import { posts } from "@/app/writing/posts";

export default function WritingSection() {
  return (
    <section id="writing" className="border-b-2 border-foreground py-16 md:py-20">
      <div className="container px-4 md:px-6">
        <div className="mx-auto max-w-6xl">
          <SectionHead n="03" title="Writing" />
          <ul className="divide-y divide-border">
            {posts.filter((post) => post.summary).map((post) => (
              <li key={post.id} className="py-5 first:pt-0">
                <Link href={`/writing#${post.id}`} className="font-bold underline underline-offset-4 hover:decoration-2">
                  {post.title}
                </Link>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {post.summary}
                </p>
              </li>
            ))}
          </ul>
          <Link href="/writing" className="mt-3 inline-block border-2 border-foreground px-4 py-3 text-sm font-bold hover:bg-foreground hover:text-background">
            All articles
          </Link>
        </div>
      </div>
    </section>
  );
}
