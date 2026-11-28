/**
 * A post's summary graphic as a small thumbnail in the writing lists. Decorative there (the
 * title next to it is the link text), so it has no alt text. `url` is the original image on
 * Sanity's CDN; resized copies come from its query parameters. On the dark stage it sits a
 * touch dimmed so the white graphic doesn't glare, and brightens on hover.
 */
const PostThumb = ({ url, tone = "light", className = "" }: { url: string; tone?: "light" | "dark"; className?: string }) => {
  const at = (w: number) => `${url}?w=${w}&auto=format&q=80`;
  return (
    <span
      className={`block overflow-hidden rounded-[10px] border bg-white ${
        tone === "dark" ? "border-v3-mist/15 opacity-[0.85] transition-opacity group-hover:opacity-100" : "border-v3-hairline"
      } ${className}`}
    >
      <img
        src={at(480)}
        srcSet={`${at(480)} 480w, ${at(800)} 800w`}
        sizes="(min-width: 768px) 240px, 120px"
        width={1536}
        height={1024}
        alt=""
        loading="lazy"
        decoding="async"
        className="aspect-[3/2] h-auto w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
      />
    </span>
  );
};

export default PostThumb;
