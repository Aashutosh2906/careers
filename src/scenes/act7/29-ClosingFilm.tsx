import { script } from "../../content/script";
import { videos } from "../../content/videos";
import { makeVideoScene } from "../makeVideoScene";

export const scene = makeVideoScene({ id: "29-closing-film", act: 7, minutes: 1, ...script.closingFilm, video: videos.v5 });
