import { useState } from "react";

interface VideoCardProps {
  /** Real video file. Without it the card is a static placeholder that does nothing on click. */
  videoSrc?: string;
  /** Portrait or still shown until the film plays. */
  poster?: string;
  posterAlt?: string;
  /** Small pill shown on the placeholder, e.g. "Film coming soon". Hidden once a videoSrc exists. */
  pill?: string;
  /** Small caption under the frame. */
  caption?: string;
  /** Optional title and one-line quote under the frame. */
  title?: string;
  quote?: string;
  size?: "lg" | "sm";
  className?: string;
}

const VideoCard = ({
  videoSrc,
  poster,
  posterAlt = "",
  pill = "Film coming soon",
  caption,
  title,
  quote,
  size = "sm",
  className = "",
}: VideoCardProps) => {
  const [playing, setPlaying] = useState(false);
  const lg = size === "lg";

  const posterLayer = (
    <>
      {poster && (
        <img
          src={poster}
          alt={posterAlt}
          loading="lazy"
          className="absolute inset-y-0 right-0 h-full w-[52%] object-cover object-top"
          style={{
            WebkitMaskImage: "linear-gradient(to right, transparent 0%, #000 38%)",
            maskImage: "linear-gradient(to right, transparent 0%, #000 38%)",
          }}
        />
      )}
      {!videoSrc && pill && (
        <span
          className={`absolute left-3 top-3 rounded-full bg-background/90 font-semibold uppercase tracking-[0.12em] text-foreground ${
            lg ? "px-3 py-1 text-[11px] md:left-5 md:top-5" : "px-2.5 py-1 text-[10px]"
          }`}
        >
          {pill}
        </span>
      )}
      <span className="absolute inset-0 flex items-center justify-center">
        <span
          className={`flex items-center justify-center rounded-full bg-background shadow-card transition-transform duration-300 ${
            videoSrc ? "group-hover:scale-105" : ""
          } ${lg ? "h-16 w-16 md:h-20 md:w-20" : "h-12 w-12"}`}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true" className={`translate-x-[1px] text-foreground ${lg ? "h-6 w-6 md:h-7 md:w-7" : "h-4 w-4"}`}>
            <polygon points="8,5 19,12 8,19" fill="currentColor" />
          </svg>
        </span>
      </span>
    </>
  );

  const frameClass = `group relative block aspect-video w-full overflow-hidden bg-mint-light/50 ${lg ? "rounded-3xl" : "rounded-2xl"}`;

  return (
    <figure className={className}>
      {videoSrc && playing ? (
        <div className={frameClass}>
          <video
            src={videoSrc}
            poster={poster}
            controls
            autoPlay
            playsInline
            className="absolute inset-0 h-full w-full object-cover"
            title={title ?? caption}
          />
        </div>
      ) : videoSrc ? (
        <button
          type="button"
          onClick={() => setPlaying(true)}
          aria-label={`Play ${title ?? caption ?? "film"}`}
          className={`${frameClass} cursor-pointer text-left`}
        >
          {posterLayer}
        </button>
      ) : (
        <div className={frameClass} data-testid="video-placeholder">
          {posterLayer}
        </div>
      )}
      {(caption || title || quote) && (
        <figcaption className={lg ? "mt-4" : "mt-4"}>
          {title && <p className="text-[17px] font-extrabold leading-[1.3] text-foreground">{title}</p>}
          {quote && <p className="mt-1.5 text-[15px] leading-[1.6] text-body">{quote}</p>}
          {caption && <p className="text-[14px] leading-[1.6] text-body">{caption}</p>}
        </figcaption>
      )}
    </figure>
  );
};

export default VideoCard;
