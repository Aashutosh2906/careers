import { VideoScene } from "../components/VideoScene";
import type { VideoInfo } from "../content/videos";
import type { Scene } from "../stage/types";

/** Builds the scene object for a video scene (1, 5, 9, 17, 29). */
export function makeVideoScene(opts: { id: string; act: number; title: string; minutes: number; notes: string[]; video: VideoInfo }): Scene {
  const { video } = opts;
  function Video() {
    return <VideoScene video={video} />;
  }
  return {
    id: opts.id,
    act: opts.act,
    title: opts.title,
    minutes: opts.minutes,
    builds: 0,
    timer: null,
    video: true,
    // The voiceover rides along in the notes, so the story can be told live if the video fails.
    notes: [`${opts.notes.join(" ")} Voiceover: ${video.voiceover}`],
    Component: Video,
  };
}
