import type { QuartzComponent, QuartzComponentConstructor } from "@quartz-community/types";
// @ts-expect-error - inline script import handled by Quartz bundler
import foldScript from "./scripts/fold.inline.ts";
import styles from "./styles/fold.scss";

// Renders nothing. Its script moves sub-notes such as "6.1.1 …" under "6.1 …" in the file explorer,
// behind a small "Opcionális" toggle that is closed by default.
export default (() => {
  const SubnoteFold: QuartzComponent = () => null;
  SubnoteFold.afterDOMLoaded = foldScript;
  SubnoteFold.css = styles;
  return SubnoteFold;
}) satisfies QuartzComponentConstructor;
