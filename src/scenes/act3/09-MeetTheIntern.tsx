import { script } from "../../content/script";
import { videos } from "../../content/videos";
import { makeVideoScene } from "../makeVideoScene";

export const scene = makeVideoScene({ id: "09-meet-the-intern", act: 3, minutes: 1, ...script.meetTheIntern, video: videos.v3 });
