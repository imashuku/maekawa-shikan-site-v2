"use client";

import { useState, type ReactNode } from "react";

type Props = {
  embedUrl: string;
  title: string;
  children: ReactNode;
};

/** Load the player only after a visitor asks to watch; the poster is server rendered. */
export default function YouTubeVideo({ embedUrl, title, children }: Props) {
  const [playing, setPlaying] = useState(false);
  const videoUrl = new URL(embedUrl);
  const watchUrl = `https://www.youtube.com/watch?v=${videoUrl.pathname.split("/").pop()}`;
  videoUrl.searchParams.set("autoplay", "1");
  videoUrl.searchParams.set("playsinline", "1");

  return (
    <div className="relative aspect-video overflow-hidden bg-sumi-dark shadow-xl">
      {playing ? (
        <iframe
          ref={(frame) => { frame?.focus(); }}
          className="absolute inset-0 h-full w-full"
          src={videoUrl.href}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
        />
      ) : (
        <>
          <button
            type="button"
            className="group absolute inset-0 block h-full w-full cursor-pointer focus-visible:outline-offset-[-4px]"
            aria-label={`${title}を再生`}
            onClick={() => setPlaying(true)}
          >
            {children}
            <span className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-black/15" aria-hidden="true">
              <span className="flex h-14 w-20 items-center justify-center rounded-xl bg-kokihi text-white shadow-lg transition-colors group-hover:bg-ai">
                <svg viewBox="0 0 24 24" className="h-9 w-9" fill="currentColor" focusable="false"><path d="M8 5v14l11-7z" /></svg>
              </span>
              <span className="bg-black/80 px-3 py-1 text-sm font-bold text-white">動画を再生</span>
            </span>
          </button>
          <a
            href={watchUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="absolute bottom-2 right-2 bg-black/80 px-3 py-2 text-xs font-bold text-white underline underline-offset-2"
          >
            YouTubeで見る<span className="sr-only">（新しいタブ）</span>
          </a>
        </>
      )}
    </div>
  );
}
