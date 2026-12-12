import type {
  QuartzComponent,
  QuartzComponentProps,
  QuartzComponentConstructor,
} from "@quartz-community/types";
// @ts-expect-error - inline script import handled by Quartz bundler
import plannerScript from "./scripts/planner.inline.ts";
import styles from "./styles/planner.scss";

export interface JourneyPlannerOptions {
  /** Slug of the page that shows the planner. */
  slug: string;
}

// Renders an empty box on the planner page only; the script fills in the tick boxes and the list.
export default ((opts?: Partial<JourneyPlannerOptions>) => {
  const target = opts?.slug ?? "útvonaltervező";
  const JourneyPlanner: QuartzComponent = ({ fileData }: QuartzComponentProps) => {
    if (fileData.slug !== target) return null;
    return <div class="journey-planner" data-ready="false"></div>;
  };
  JourneyPlanner.afterDOMLoaded = plannerScript;
  JourneyPlanner.css = styles;
  return JourneyPlanner;
}) satisfies QuartzComponentConstructor;
