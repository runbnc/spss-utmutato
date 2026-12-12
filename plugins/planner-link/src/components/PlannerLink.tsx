import type {
  QuartzComponent,
  QuartzComponentProps,
  QuartzComponentConstructor,
} from "@quartz-community/types";
import { classNames } from "../util/lang";
// Same as Quartz's pathToRoot: "06-elemzések/6.1-x" -> "..", "index" -> "."
const toRoot = (slug: string) =>
  slug.split("/").filter((x) => x !== "").slice(0, -1).map(() => "..").join("/") || ".";

import styles from "./styles/plannerlink.scss";

export interface PlannerLinkOptions {
  /** Slug of the Útvonaltervező page. */
  slug: string;
}

// A box above the graph in the right sidebar that leads to the Útvonaltervező page.
export default ((opts?: Partial<PlannerLinkOptions>) => {
  const target = opts?.slug ?? "útvonaltervező";
  const PlannerLink: QuartzComponent = ({ fileData, displayClass }: QuartzComponentProps) => {
    const here = fileData.slug === target;
    return (
      <a
        class={classNames(displayClass, "planner-link", here ? "planner-link-here" : "")}
        href={`${toRoot(fileData.slug!)}/${target}`}
      >
        <span class="planner-link-icon" aria-hidden="true">🧭</span>
        <span class="planner-link-text">
          <strong>Útvonaltervező</strong>
          <span>Állítsd össze, mit kell elolvasnod</span>
        </span>
      </a>
    );
  };
  PlannerLink.css = styles;
  return PlannerLink;
}) satisfies QuartzComponentConstructor;
