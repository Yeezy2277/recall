"use client";

import { useState } from "react";
import { pickVideo, type LessonVideo as Video } from "@/core/tutor";
import { useT } from "@/i18n/client";

type Props = {
  moduleId: string;
  /** What to search YouTube for when no candidate is left. */
  topic: string;
  videos: readonly Video[];
  skipped: string[];
  /** Without a database the "doesn't fit" choice can't be kept, so it isn't offered. */
  database: boolean;
};

/**
 * The lesson's video. The iframe loads only when the learner presses play, so
 * an unwatched lesson sends nothing to YouTube; the privacy-enhanced domain and
 * an explicit referrer policy keep the embed working under Recall's headers.
 */
export function LessonVideo({ moduleId, topic, videos, skipped: initial, database }: Props) {
  const L = useT().lang.video;
  const [skipped, setSkipped] = useState(initial);
  const [playing, setPlaying] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const video = pickVideo(videos, skipped);
  if (videos.length === 0) return null;

  async function send(body: { skip: string } | { reset: true }) {
    setBusy(true);
    setError(null);
    try {
      const res = await fetch("/api/languages/video", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ module: moduleId, ...body }) });
      const data = (await res.json().catch(() => ({}))) as { skipped?: string[] };
      if (!res.ok || !data.skipped) throw new Error();
      setSkipped(data.skipped);
      setPlaying(false);
    } catch {
      setError(L.saveFailed);
    } finally {
      setBusy(false);
    }
  }

  const search = `https://www.youtube.com/results?search_query=${encodeURIComponent(topic)}`;

  return (
    <div className="lesson__video">
      <span className="eyebrow">{L.title}</span>
      {video ? (
        <>
          <div className="video">
            {playing ? (
              <iframe
                className="video__frame"
                src={`https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1&rel=0${video.start ? `&start=${video.start}` : ""}`}
                title={video.title}
                allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            ) : (
              <button type="button" className="video__poster" onClick={() => setPlaying(true)} aria-label={L.play(video.title)}>
                {/* eslint-disable-next-line @next/next/no-img-element -- a remote thumbnail; next/image would proxy it through the server */}
                <img src={`https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`} alt="" loading="lazy" width={480} height={360} />
                <span className="video__play" aria-hidden="true">▶</span>
              </button>
            )}
          </div>
          <p className="video__meta">
            <strong>{video.title}</strong> · {video.channel}
          </p>
          <div className="video__actions">
            {database && (
              <button type="button" className="btn btn--small" disabled={busy} onClick={() => send({ skip: video.id })}>
                {L.unfit}
              </button>
            )}
            <a className="btn btn--small" href={`https://www.youtube.com/watch?v=${video.id}`} target="_blank" rel="noreferrer">
              {L.openOnYoutube}
            </a>
          </div>
        </>
      ) : (
        <p className="video__meta">
          {L.noneLeft}{" "}
          <a href={search} target="_blank" rel="noreferrer">
            {L.search}
          </a>
          {database && (
            <>
              {" · "}
              <button type="button" className="linklike" disabled={busy} onClick={() => send({ reset: true })}>
                {L.startOver}
              </button>
            </>
          )}
        </p>
      )}
      {error && (
        <p className="error" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
