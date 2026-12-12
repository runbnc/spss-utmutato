import { jsx, jsxs } from 'preact/jsx-runtime';

// ../jp-src/node_modules/@quartz-community/utils/dist/lang.js
function classNames(...classes) {
  return classes.filter(Boolean).join(" ");
}

// src/components/styles/home.scss
var home_default = ".home-btn {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  width: 32px;\n  height: 32px;\n  border-radius: 6px;\n  color: var(--darkgray);\n  flex-shrink: 0;\n}\n.home-btn:hover {\n  background: var(--lightgray);\n  color: var(--secondary);\n}\n.home-btn svg {\n  width: 22px;\n  height: 22px;\n}";
var toRoot = (slug) => slug.split("/").filter((x) => x !== "").slice(0, -1).map(() => "..").join("/") || ".";
var HomeButton_default = (() => {
  const HomeButton = ({ fileData, displayClass }) => {
    const href = toRoot(fileData.slug);
    return /* @__PURE__ */ jsx("a", { class: classNames(displayClass, "home-btn"), href, title: "Kezd\u0151lap", "aria-label": "Kezd\u0151lap", children: /* @__PURE__ */ jsxs(
      "svg",
      {
        xmlns: "http://www.w3.org/2000/svg",
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        "stroke-width": "2",
        "stroke-linecap": "round",
        "stroke-linejoin": "round",
        "aria-hidden": "true",
        children: [
          /* @__PURE__ */ jsx("path", { d: "M3 10.5 12 3l9 7.5" }),
          /* @__PURE__ */ jsx("path", { d: "M5 9.5V21h5v-6h4v6h5V9.5" })
        ]
      }
    ) });
  };
  HomeButton.css = home_default;
  return HomeButton;
});

export { HomeButton_default as HomeButton };
//# sourceMappingURL=index.js.map
//# sourceMappingURL=index.js.map