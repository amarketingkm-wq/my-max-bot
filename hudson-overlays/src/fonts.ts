import { loadFont as loadGolos } from "@remotion/google-fonts/GolosText";
import { loadFont as loadGeologica } from "@remotion/google-fonts/Geologica";

export const golos = loadGolos("normal", {
  weights: ["500", "600", "700"],
  subsets: ["latin", "cyrillic"],
});

export const geologica = loadGeologica("normal", {
  weights: ["500", "600", "700"],
  subsets: ["latin", "cyrillic"],
});
