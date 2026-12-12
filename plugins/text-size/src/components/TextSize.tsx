import type {
  QuartzComponent,
  QuartzComponentProps,
  QuartzComponentConstructor,
} from "@quartz-community/types";
import { classNames } from "../util/lang";
// @ts-expect-error - inline script import handled by Quartz bundler
import textSizeScript from "./scripts/textsize.inline.ts";
import styles from "./styles/textsize.scss";

// A− / A / A+ buttons that make all text on the site smaller or larger.
// The choice is kept in the browser (localStorage), so it stays on every page.
const TextSize: QuartzComponent = ({ displayClass }: QuartzComponentProps) => {
  return (
    <div class={classNames(displayClass, "textsize")} role="group" aria-label="Betűméret">
      <button class="textsize-btn" data-step="-1" title="Kisebb betűk" aria-label="Kisebb betűk">
        A<span class="textsize-sign">−</span>
      </button>
      <button class="textsize-btn" data-step="0" title="Alapméret" aria-label="Alapméret">
        A
      </button>
      <button class="textsize-btn textsize-big" data-step="1" title="Nagyobb betűk" aria-label="Nagyobb betűk">
        A<span class="textsize-sign">+</span>
      </button>
    </div>
  );
};

TextSize.beforeDOMLoaded = textSizeScript;
TextSize.css = styles;

export default (() => TextSize) satisfies QuartzComponentConstructor;
