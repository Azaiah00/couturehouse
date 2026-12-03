"use client";

import { Play } from "lucide-react";
import Image from "./components/StaticImage";
import { useEffect, useRef, useState } from "react";

type ClickToPlayVideoProps = {
  src: string;
  poster: string;
  ariaLabel: string;
  className?: string;
};

export default function ClickToPlayVideo({
  src,
  poster,
  ariaLabel,
  className = "",
}: ClickToPlayVideoProps) {
  const [active, setActive] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  useEffect(() => { if (active) videoRef.current?.focus(); }, [active]);

  return (
    <div className={`click-video ${active ? "is-active" : ""} ${className}`.trim()}>
      {active ? (
        <video ref={videoRef} tabIndex={0} controls autoPlay muted playsInline preload="metadata" poster={poster} aria-label={ariaLabel} onKeyDown={(event) => {
          if (event.key !== " ") return;
          event.preventDefault();
          const video = event.currentTarget;
          if (video.paused) void video.play().catch(() => undefined);
          else video.pause();
        }}>
          <source src={src} type="video/mp4" />
        </video>
      ) : (
        <button className="click-video-trigger" type="button" onClick={() => setActive(true)} aria-label={`Play film: ${ariaLabel}`}>
          <Image src={poster} alt="" fill sizes="(max-width: 760px) 92vw, 50vw" unoptimized />
          <span className="click-video-play" aria-hidden="true">
            <Play />
            <b>Play film</b>
          </span>
        </button>
      )}
    </div>
  );
}
