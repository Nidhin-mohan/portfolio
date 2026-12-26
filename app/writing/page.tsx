import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { posts } from "./posts";

export const metadata: Metadata = {
  title: "Writing | Nidhin Mohan",
  description:
    "Notes on MongoDB queries, shared API logic, scheduled jobs and data migrations.",
};

export default function WritingPage() {
  return (
    <>
      <Navbar />
      <main id="main" className="mx-auto max-w-[46rem] px-6 py-12 md:py-20">
        <h1 className="text-5xl font-semibold tracking-[-0.05em] md:text-6xl">
          Writing
        </h1>
        <div className="mt-12 divide-y divide-line">
          {posts.map((post) => (
            <article key={post.id} id={post.id} className="py-12 first:pt-0">
              <h2 className="text-balance text-3xl font-semibold leading-tight tracking-tight">
                {post.title}
              </h2>
              <div className="mt-6 space-y-5 text-[17px] leading-[1.8] text-secondary md:text-lg md:leading-[1.8]">
                {post.body.map((paragraph, i) => (
                  <p key={i}>{paragraph}</p>
                ))}
              </div>
            </article>
          ))}
        </div>
        <Link href="/#writing" className="text-link text-accent">
          Back to portfolio
        </Link>
      </main>
      <Footer />
    </>
  );
}
