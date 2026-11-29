import { useEffect, useRef, useState } from "react";
import type { VideoInfo } from "../content/videos";
import { videoText } from "../content/script";
import { VIDEO_TOGGLE } from "../stage/sync";

const base = import.meta.env.BASE_URL;

/** "/videos/v1.mp4" becomes "/careers/videos/v1.mp4" on the deployed site. Full URLs pass through. */
const fromPublic = (path: string) => (/^[a-z]+:\/\//i.test(path) ? path : base + path.replace(/^\/+/, ""));

/**
 * Any Google Drive share link, turned into its embeddable player:
 * https://drive.google.com/file/d/FILE_ID/preview. Returns null when the link is not a Drive file.
 */
export function drivePreview(src: string): string | null {
  let url: URL;
  try {
    url = new URL(src);
  } catch {
    return null;
  }
  if (!/(^|\.)(drive|docs)\.google\.com$/.test(url.hostname)) return null;
  const id = url.pathname.match(/\/d\/([\w-]{10,})/)?.[1] ?? url.searchParams.get("id");
  return id && /^[\w-]{10,}$/.test(id) ? `https://drive.google.com/file/d/${id}/preview` : null;
}

type Source = { kind: "file"; url: string } | { kind: "drive"; url: string } | { kind: "none" };

function sourceOf(src: string): Source {
  const s = src.trim();
  if (!s) return { kind: "none" };
  if (/google\.com/i.test(s)) {
    const url = drivePreview(s);
    return url ? { kind: "drive", url } : { kind: "none" };
  }
  return { kind: "file", url: fromPublic(s) };
}

/** Shown when there is no video, or it cannot load. The presenter tells the story from the notes. */
function Unavailable({ video }: { video: VideoInfo }) {
  return (
    <>
      <img
        src={fromPublic(video.poster)}
        alt=""
        onError={(e) => (e.currentTarget.style.display = "none")}
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", opacity: 0.35 }}
      />
      <div style={{ position: "absolute", inset: 0, display: "grid", placeItems: "center" }}>
        <div
          style={{
            background: "rgba(17,24,33,0.88)",
            borderRadius: 32,
            padding: "56px 80px",
            display: "grid",
            gap: 20,
            justifyItems: "center",
            textAlign: "center",
            boxShadow: "var(--paper-shadow)",
          }}
        >
          <p style={{ fontSize: "var(--size-body-min)", fontWeight: 700, color: "var(--muted)", letterSpacing: "0.08em", textTransform: "uppercase" }}>
            {video.code} · {video.length}
          </p>
          <h1 style={{ fontSize: "var(--size-headline)" }}>{video.title}</h1>
          <p style={{ fontSize: "var(--size-body)", color: "var(--marigold)", fontWeight: 600 }}>{videoText.unavailable}</p>
        </div>
      </div>
    </>
  );
}

/** A local mp4 with its poster and captions. V (or the Notes button) plays and pauses; so does a click. */
function FileVideo({ url, video, onFail }: { url: string; video: VideoInfo; onFail: () => void }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const toggle = () => {
      const v = ref.current;
      if (!v) return;
      if (v.paused) void v.play().catch(() => {});
      else v.pause();
    };
    window.addEventListener(VIDEO_TOGGLE, toggle);
    return () => window.removeEventListener(VIDEO_TOGGLE, toggle);
  }, []);

  return (
    <>
      <video
        ref={ref}
        src={url}
        poster={fromPublic(video.poster)}
        preload="auto"
        playsInline
        onError={onFail}
        onPlay={() => setStarted(true)}
        onClick={() => window.dispatchEvent(new Event(VIDEO_TOGGLE))}
        style={{ width: "100%", height: "100%", objectFit: "contain", display: "block" }}
      >
        {/* Captions on by default. A missing .vtt file simply shows none. */}
        <track kind="captions" src={fromPublic(video.captions)} srcLang="en" label="English" default />
      </video>
      {!started && (
        <p
          style={{
            position: "absolute",
            left: "50%",
            bottom: 64,
            translate: "-50% 0",
            fontSize: "var(--size-caption)",
            fontWeight: 600,
            color: "var(--cream)",
            background: "rgba(17,24,33,0.8)",
            padding: "10px 24px",
            borderRadius: 99,
            pointerEvents: "none",
          }}
        >
          {videoText.playHint}
        </p>
      )}
    </>
  );
}

/** A Google Drive video in Drive's own player (16:9, fullscreen allowed). Press play inside the player. */
function DriveVideo({ url, onFail }: { url: string; onFail: () => void }) {
  // An iframe cannot report a failed load, so give up if it has not loaded after 20 seconds.
  const loaded = useRef(false);
  useEffect(() => {
    const id = window.setTimeout(() => !loaded.current && onFail(), 20_000);
    return () => window.clearTimeout(id);
  }, [onFail]);

  return (
    <div style={{ position: "absolute", inset: 0, display: "grid", placeItems: "center" }}>
      <iframe
        src={url}
        title="Video"
        allow="autoplay; fullscreen"
        allowFullScreen
        onLoad={() => (loaded.current = true)}
        onError={onFail}
        style={{ width: "100%", aspectRatio: "16 / 9", maxHeight: "100%", border: 0, display: "block", background: "var(--deep-slate)" }}
      />
    </div>
  );
}

/**
 * A full-stage video. `video.src` is a local file ("/videos/v1.mp4") or a Google Drive share link.
 * With no src, no internet for Drive, or a file that fails, it shows "Video unavailable, carry on".
 */
export function VideoScene({ video }: { video: VideoInfo }) {
  const source = sourceOf(video.src);
  const [failed, setFailed] = useState(false);
  const offline = source.kind === "drive" && typeof navigator !== "undefined" && navigator.onLine === false;
  const fail = useRef(() => setFailed(true)).current;

  return (
    <div style={{ position: "absolute", inset: 0, background: "var(--deep-slate)" }}>
      {failed || offline || source.kind === "none" ? (
        <Unavailable video={video} />
      ) : source.kind === "drive" ? (
        <DriveVideo url={source.url} onFail={fail} />
      ) : (
        <FileVideo url={source.url} video={video} onFail={fail} />
      )}
    </div>
  );
}
