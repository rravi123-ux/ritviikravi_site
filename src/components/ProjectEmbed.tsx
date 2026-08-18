type ProjectEmbedProps = {
  type: "youtube" | "iframe";
  src: string;
  title: string;
};

export function ProjectEmbed({ type, src, title }: ProjectEmbedProps) {
  if (type === "youtube") {
    const videoId = src.includes("youtu.be/")
      ? src.split("youtu.be/")[1]?.split("?")[0]
      : src.includes("v=")
        ? src.split("v=")[1]?.split("&")[0]
        : src;

    if (!videoId) return null;

    return (
      <div className="aspect-video w-full overflow-hidden rounded-lg border border-border bg-background">
        <iframe
          src={`https://www.youtube.com/embed/${videoId}`}
          title={`${title} demo video`}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="h-full w-full"
        />
      </div>
    );
  }

  return (
    <div className="aspect-[16/10] w-full overflow-hidden rounded-lg border border-border bg-background">
      <iframe
        src={src}
        title={`${title} live demo`}
        className="h-full w-full"
        loading="lazy"
      />
    </div>
  );
}
