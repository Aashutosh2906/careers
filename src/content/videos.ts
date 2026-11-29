// The five videos (BLUEPRINT section 5). One entry per video.
//
// HOW TO ADD A VIDEO: set "src" to ONE of these.
//   a) A file in public/videos, written like "/videos/v1.mp4". It plays from the laptop, no internet needed.
//      Captions: put a WebVTT file next to it with the same name (public/videos/v1.vtt). They show automatically.
//   b) A Google Drive share link, pasted as it is, for example
//      "https://drive.google.com/file/d/1AbC.../view?usp=sharing". Set the file to "Anyone with the link".
//      Drive needs the internet on the show day.
//   Leave src as "" and the stage shows "Video unavailable, carry on". The show never breaks.

export interface VideoInfo {
  code: string;
  title: string;
  length: string;
  /** "/videos/v1.mp4", a Google Drive share link, or "" for none yet. */
  src: string;
  /** Poster image for a local video, in public/. */
  poster: string;
  /** Captions for a local video (WebVTT), in public/. Missing is fine. */
  captions: string;
  /** The voiceover, shown in presenter notes so you can tell the story live if the video fails. */
  voiceover: string;
}

const v = (n: number, title: string, length: string, src: string, voiceover: string): VideoInfo => ({
  code: `V${n}`,
  title,
  length,
  src,
  poster: `/videos/v${n}-poster.svg`,
  captions: `/videos/v${n}.vtt`,
  voiceover,
});

export const videos = {
  v1: v(1, "Cold open", "30 seconds",
    "/videos/v1.mp4",
    "Every day you hear it. AI is coming. AI will do everything. So what's left for us? Will AI take my job? Today, let's find out what's really going on, and what you can do about it."),
  v2: v(2, "Innovators' montage", "60 seconds",
    "/videos/v2.mp4",
    "Two hundred years ago, machines arrived. Hand weavers lost their work. But then someone imagined railways, factories and shops, and millions of new jobs followed. Forty years ago, computers arrived. Typists and clerks lost tasks. Then someone asked, what if anyone could sell online, or publish a video? A whole new world of work began. Machines don't invent new work. People with ideas do. Now it's our turn."),
  v3: v(3, "Meet the Intern", "40 seconds",
    "/videos/v3.mp4",
    "Meet your new intern. It has read almost everything. It works all night. It never complains. Ask it anything, and it answers in seconds. But it does exactly what you say, not what you mean. It doesn't know your world unless you tell it. And sometimes it's wrong, with total confidence. So who's the boss? You are."),
  v4: v(4, "The rearview mirror", "20 seconds",
    "/videos/v4.mp4",
    "AI learns from everything that has already happened. It drives looking in the rearview mirror. But the road ahead? That's new. And that's where you come in."),
  v5: v(5, "Closing film", "45 seconds",
    "/videos/v5.mp4",
    "AI will take some tasks. That's certain. But the ideas, the judgment, the trust, the care? Those are yours. Go deep in what you love. Learn to lead your intern. Stay curious, stay kind. The future doesn't belong to people who compete with machines. It belongs to people with good ideas, who know how to lead them."),
};
