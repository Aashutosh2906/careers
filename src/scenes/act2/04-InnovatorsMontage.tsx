import { script } from "../../content/script";
import { videos } from "../../content/videos";
import { makeVideoScene } from "../makeVideoScene";

export const scene = makeVideoScene({ id: "04-innovators-montage", act: 2, minutes: 1, ...script.innovatorsMontage, video: videos.v2 });
