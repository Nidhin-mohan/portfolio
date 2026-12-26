import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { posts } from "./posts";

export const metadata: Metadata = {
  title: "Writing | Nidhin Mohan",
  description: "Notes on MongoDB queries, shared API logic, scheduled jobs and data migrations.",
};

export default function WritingPage() {
  return (
    <div className="scanlines relative flex min-h-screen flex-col overflow-x-hidden">
      <Navbar />
      <main className="flex-1 border-b-2 border-foreground px-4 pb-16 pt-28 md:px-6">
        <div className="mx-auto max-w-4xl">
          <h1 className="mb-10 font-display text-5xl md:text-7xl">Writing</h1>
          <div className="space-y-10">
            {posts.map((post, index) => (
              <article key={post.id} id={post.id} className="border-2 border-foreground bg-card">
                <div className="flex border-b-2 border-foreground">
                  <span aria-hidden="true" className="flex items-center bg-primary px-3 font-bold text-primary-foreground">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h2 className="px-4 py-3 font-bold">{post.title}</h2>
                </div>
                <div className="space-y-4 px-5 py-6 md:px-7">
                  {post.body.map((paragraph, i) => (
                    <p key={i} className="text-sm leading-7 text-muted-foreground">{paragraph}</p>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <Link href="/#writing" className="mt-10 inline-block text-sm underline underline-offset-4 hover:decoration-2">
            Back to portfolio
          </Link>
        </div>
      </main>
      <Footer />
    </div>
  );
}
