import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Blog",
  description: "Writing and notes from Ritviik Ravi.",
};

const posts: { title: string; description: string; date: string }[] = [];

export default function BlogPage() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-16 sm:py-24">
      <header className="max-w-2xl">
        <p className="text-sm font-medium uppercase tracking-widest text-accent">
          Blog
        </p>
        <h1 className="font-display mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
          Blog
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-muted">
          A place for writing about projects, classes, software, finance, and
          whatever I am thinking through next.
        </p>
      </header>

      <section className="mt-16">
        {posts.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2">
            {posts.map((post) => (
              <article
                key={post.title}
                className="rounded-xl border border-border bg-surface p-6"
              >
                <p className="text-sm text-muted">{post.date}</p>
                <h2 className="font-display mt-3 text-xl font-semibold">
                  {post.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {post.description}
                </p>
              </article>
            ))}
          </div>
        ) : (
          <div className="rounded-xl border border-border bg-surface p-8">
            <h2 className="font-display text-xl font-semibold">
              Posts coming soon
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">
              This page is ready for future posts about projects, classes,
              software, finance, and ideas I am thinking through.
            </p>
          </div>
        )}
      </section>
    </div>
  );
}
