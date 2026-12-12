import { jsxs, jsx } from 'preact/jsx-runtime';

// ../jp-src/node_modules/@quartz-community/utils/dist/lang.js
function classNames(...classes) {
  return classes.filter(Boolean).join(" ");
}

// src/components/styles/plannerlink.scss
var plannerlink_default = ".planner-link {\n  display: flex;\n  align-items: center;\n  gap: 0.7rem;\n  padding: 0.7rem 0.9rem;\n  margin-bottom: 1.4rem;\n  border: 1px solid var(--secondary);\n  border-radius: 8px;\n  background: color-mix(in srgb, var(--secondary) 8%, transparent);\n  color: var(--dark);\n  text-decoration: none;\n  line-height: 1.3;\n}\n.planner-link:hover {\n  background: color-mix(in srgb, var(--secondary) 16%, transparent);\n}\n.planner-link .planner-link-icon {\n  font-size: 1.6rem;\n}\n.planner-link .planner-link-text {\n  display: flex;\n  flex-direction: column;\n}\n.planner-link .planner-link-text strong {\n  color: var(--secondary);\n  font-size: 1.05rem;\n}\n.planner-link .planner-link-text span {\n  font-size: 0.85rem;\n  color: var(--darkgray);\n}\n.planner-link.planner-link-here {\n  opacity: 0.6;\n  pointer-events: none;\n}";
var toRoot = (slug) => slug.split("/").filter((x) => x !== "").slice(0, -1).map(() => "..").join("/") || ".";
var PlannerLink_default = ((opts) => {
  const target = opts?.slug ?? "\xFAtvonaltervez\u0151";
  const PlannerLink = ({ fileData, displayClass }) => {
    const here = fileData.slug === target;
    return /* @__PURE__ */ jsxs(
      "a",
      {
        class: classNames(displayClass, "planner-link", here ? "planner-link-here" : ""),
        href: `${toRoot(fileData.slug)}/${target}`,
        children: [
          /* @__PURE__ */ jsx("span", { class: "planner-link-icon", "aria-hidden": "true", children: "\u{1F9ED}" }),
          /* @__PURE__ */ jsxs("span", { class: "planner-link-text", children: [
            /* @__PURE__ */ jsx("strong", { children: "\xDAtvonaltervez\u0151" }),
            /* @__PURE__ */ jsx("span", { children: "\xC1ll\xEDtsd \xF6ssze, mit kell elolvasnod" })
          ] })
        ]
      }
    );
  };
  PlannerLink.css = plannerlink_default;
  return PlannerLink;
});

export { PlannerLink_default as PlannerLink };
//# sourceMappingURL=index.js.map
//# sourceMappingURL=index.js.map