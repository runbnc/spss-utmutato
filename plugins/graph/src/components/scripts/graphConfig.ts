// A graph container's settings (its `data-cfg`) as the graph script reads them. The component
// writes every option with its default; a value is replaced only when it is missing, so an
// explicit `0` (`centerForce: 0`, `repelForce: 0`) or `false` is kept.

export interface GraphConfig {
  drag: boolean;
  zoom: boolean;
  depth: number;
  scale: number;
  repelForce: number;
  centerForce: number;
  linkDistance: number;
  fontSize: number;
  opacityScale: number;
  removeTags: string[];
  showTags: boolean;
  focusOnHover: boolean;
  enableRadial: boolean;
  /** Pages whose slug starts with one of these prefixes are left out of the graph. */
  excludePrefixes: string[];
  /** Node colours by slug prefix, first match wins (like Obsidian's colour groups). */
  colorGroups: { prefix: string; color: string }[];
  /** Keep the current page centred (and zoomed to followZoom) until the reader pans or zooms. */
  followCurrent: boolean;
  followZoom: number;
  /** Multiplies node radius (Obsidian's node size). */
  nodeScale: number;
  /** Pull of every node towards the centre (like Obsidian's centre force); 0 = off. */
  centerPull: number;
  /** Always show every node's name, below the dot (like Obsidian with text fade 0). */
  showLabels: boolean;
}

const isNumber = (value: unknown): value is number =>
  typeof value === "number" && Number.isFinite(value);
const number = (value: unknown, fallback: number) => (isNumber(value) ? value : fallback);
const boolean = (value: unknown, fallback: boolean) =>
  typeof value === "boolean" ? value : fallback;

export function readGraphConfig(raw: Record<string, unknown> | null | undefined): GraphConfig {
  const config = raw ?? {};
  const scale = config.scale;
  return {
    drag: boolean(config.drag, true),
    zoom: boolean(config.zoom, true),
    depth: number(config.depth, 1),
    // labels are drawn at 1 / scale: a scale of 0 or less would hide them
    scale: isNumber(scale) && scale > 0 ? scale : 1,
    repelForce: number(config.repelForce, 0.5),
    centerForce: number(config.centerForce, 0.3),
    linkDistance: number(config.linkDistance, 30),
    fontSize: number(config.fontSize, 0.6),
    opacityScale: number(config.opacityScale, 1),
    removeTags: Array.isArray(config.removeTags) ? (config.removeTags as string[]) : [],
    showTags: boolean(config.showTags, true),
    focusOnHover: boolean(config.focusOnHover, false),
    enableRadial: boolean(config.enableRadial, false),
    excludePrefixes: Array.isArray(config.excludePrefixes)
      ? (config.excludePrefixes as string[])
      : [],
    colorGroups: Array.isArray(config.colorGroups)
      ? (config.colorGroups as { prefix: string; color: string }[])
      : [],
    followCurrent: boolean(config.followCurrent, false),
    followZoom: isNumber(config.followZoom) && config.followZoom > 0 ? config.followZoom : 1.5,
    nodeScale: isNumber(config.nodeScale) && config.nodeScale > 0 ? config.nodeScale : 1,
    centerPull: number(config.centerPull, 0),
    showLabels: boolean(config.showLabels, false),
  };
}
