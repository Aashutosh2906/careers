import { script } from "../../content/script";
import { videos } from "../../content/videos";
import { makeVideoScene } from "../makeVideoScene";

export const scene = makeVideoScene({ id: "01-cold-open", act: 1, minutes: 1, ...script.coldOpen, video: videos.v1 });
