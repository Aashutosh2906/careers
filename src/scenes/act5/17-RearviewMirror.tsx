import { script } from "../../content/script";
import { videos } from "../../content/videos";
import { makeVideoScene } from "../makeVideoScene";

export const scene = makeVideoScene({ id: "17-rearview-mirror", act: 5, minutes: 0.5, ...script.rearviewMirror, video: videos.v4 });
