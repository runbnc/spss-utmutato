import type {
  QuartzComponent,
  QuartzComponentProps,
  QuartzComponentConstructor,
} from "@quartz-community/types";
import { classNames } from "../util/lang";
// Same as Quartz's pathToRoot: "06-elemzések/6.1-x" -> "..", "index" -> "."
const toRoot = (slug: string) =>
  slug.split("/").filter((x) => x !== "").slice(0, -1).map(() => "..").join("/") || ".";

import styles from "./styles/home.scss";

// House icon in the left toolbar: always takes the reader back to the home page (00 Kezdőlap).
export default (() => {
  const HomeButton: QuartzComponent = ({ fileData, displayClass }: QuartzComponentProps) => {
    const href = toRoot(fileData.slug!);
    return (
      <a class={classNames(displayClass, "home-btn")} href={href} title="Kezdőlap" aria-label="Kezdőlap">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor"
          stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M3 10.5 12 3l9 7.5" />
          <path d="M5 9.5V21h5v-6h4v6h5V9.5" />
        </svg>
      </a>
    );
  };
  HomeButton.css = styles;
  return HomeButton;
}) satisfies QuartzComponentConstructor;
