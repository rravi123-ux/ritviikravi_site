import type { Metadata } from "next";
import Image from "next/image";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Interests",
  description: `What ${site.name} is into beyond code—exploration, entrepreneurship, community, and more.`,
};

export default function InterestsPage() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-16 sm:py-24">
      <header className="max-w-2xl">
        <div className="max-w-2xl">
          <p className="text-sm font-medium uppercase tracking-widest text-accent">
            Beyond code
          </p>
          <h1 className="font-display mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
            Other interests
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-muted">
            Outside of school and work, I&apos;m usually trying to get outside,
            find a new view, play something competitive, or disappear into a
            massive game world, movie universe, or LEGO build for a while.
          </p>
        </div>
      </header>

      <div className="mt-16 grid gap-6">
        {site.interests.map((interest) => {
          const tiles =
            "tiles" in interest && Array.isArray(interest.tiles)
              ? interest.tiles
              : ["UMD to Annapolis", "UMD to DC", "Long rides", "New routes"];

          return (
            <article
              key={interest.title}
              className="grid overflow-hidden rounded-xl border border-border bg-surface transition-all hover:border-accent/30 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1fr)]"
            >
              {"image" in interest && interest.image ? (
                <div className="grid min-h-72 gap-2 bg-background p-2 sm:grid-cols-2 lg:min-h-80">
                  <div
                    className={`relative overflow-hidden rounded-lg ${
                      "extraImage" in interest && interest.extraImage
                        ? ""
                        : "sm:col-span-2"
                    }`}
                  >
                    <Image
                      src={interest.image}
                      alt={interest.alt}
                      fill
                      sizes="(min-width: 1024px) 420px, 100vw"
                      className={
                        "imageFit" in interest && interest.imageFit === "contain"
                          ? "object-contain"
                          : "object-cover"
                      }
                      style={{
                        objectPosition:
                          "imagePosition" in interest && interest.imagePosition
                            ? interest.imagePosition
                            : "center",
                      }}
                    />
                  </div>
                  {"extraImage" in interest && interest.extraImage && (
                    <div className="relative overflow-hidden rounded-lg">
                      <Image
                        src={interest.extraImage}
                        alt={interest.extraAlt}
                        fill
                        sizes="(min-width: 1024px) 220px, 50vw"
                        className="object-cover"
                      />
                    </div>
                  )}
                </div>
              ) : (
                <div className="flex min-h-56 items-center justify-center bg-background p-8">
                  <div className="grid w-full max-w-xs grid-cols-2 gap-3">
                    {tiles.map((item) => (
                      <div
                        key={item}
                        className="rounded-lg border border-border bg-surface px-3 py-4 text-center text-sm font-medium text-foreground"
                      >
                        {item}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="flex flex-col justify-center p-6 sm:p-8">
                <p className="text-xs font-medium tracking-wide text-accent">
                  {"caption" in interest && interest.caption
                    ? interest.caption
                    : "Outside the usual routine"}
                </p>
                <h2 className="font-display mt-3 text-2xl font-semibold text-foreground">
                  {interest.title}
                </h2>
                <p className="mt-4 text-base leading-7 text-muted">
                  {interest.description}
                </p>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
