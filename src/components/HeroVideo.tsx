import { useState } from "react";

export default function HeroVideo({ name, poster, alt }: { name: string; poster: string; alt: string }) {
  const [allowed] = useState(() => {
    if (typeof window === "undefined") return false;
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    return !reduceMotion && !connection?.saveData;
  });
  const [playing, setPlaying] = useState(false);

  const base = import.meta.env.BASE_URL;

  return (
    <>
      <img src={poster} alt={alt} />
      {allowed && (
        <video
          className={playing ? "hero-video is-on" : "hero-video"}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          poster={poster}
          onPlaying={() => setPlaying(true)}
          aria-hidden="true"
        >
          <source src={`${base}videos/${name}-480.mp4`} type="video/mp4" media="(max-width: 720px)" />
          <source src={`${base}videos/${name}-720.mp4`} type="video/mp4" />
        </video>
      )}
    </>
  );
}
