import { QuartzComponent } from '@quartz-community/types';

interface JourneyPlannerOptions {
    /** Slug of the page that shows the planner. */
    slug: string;
}
declare const _default: (opts?: Partial<JourneyPlannerOptions>) => QuartzComponent;

export { _default as JourneyPlanner };
