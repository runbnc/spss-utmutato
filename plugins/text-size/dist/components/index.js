import { jsxs, jsx } from 'preact/jsx-runtime';

// node_modules/@quartz-community/utils/dist/lang.js
function classNames(...classes) {
  return classes.filter(Boolean).join(" ");
}

// src/components/scripts/textsize.inline.ts
var textsize_inline_default = 'var s=[85,92,100,110,120,135,150],o=2,a="spss-text-size";function d(){try{let t=parseInt(localStorage.getItem(a)??"",10);if(!isNaN(t)&&t>=0&&t<s.length)return t}catch{}return o}var e=d();function c(){document.documentElement.style.fontSize=e===o?"":`${s[e]}%`;for(let t of document.querySelectorAll(".textsize-btn")){let n=t.dataset.step;t.disabled=n==="-1"&&e===0||n==="1"&&e===s.length-1||n==="0"&&e===o}}c();var r=t=>{let n=t.currentTarget.dataset.step;n==="0"?e=o:e=Math.min(s.length-1,Math.max(0,e+Number(n)));try{localStorage.setItem(a,String(e))}catch{}c()},l=()=>{for(let t of document.querySelectorAll(".textsize-btn"))t.addEventListener("click",r),window.addCleanup(()=>t.removeEventListener("click",r));c()};document.addEventListener("nav",l);document.addEventListener("render",l);\n';

// src/components/styles/textsize.scss
var textsize_default = ".textsize {\n  display: flex;\n  align-items: center;\n  gap: 0.1rem;\n  flex-shrink: 0;\n}\n\n.textsize-btn {\n  cursor: pointer;\n  background: none;\n  border: none;\n  border-radius: 4px;\n  padding: 0 0.2rem;\n  height: 32px;\n  margin: 0;\n  color: var(--darkgray);\n  font-family: var(--headerFont);\n  font-weight: 600;\n  font-size: 0.85rem;\n  line-height: 1;\n}\n.textsize-btn.textsize-big {\n  font-size: 1.05rem;\n}\n.textsize-btn .textsize-sign {\n  font-size: 0.8em;\n  margin-left: 1px;\n}\n.textsize-btn:hover:not(:disabled) {\n  background-color: var(--lightgray);\n}\n.textsize-btn:disabled {\n  opacity: 0.35;\n  cursor: default;\n}";
var TextSize = ({ displayClass }) => {
  return /* @__PURE__ */ jsxs("div", { class: classNames(displayClass, "textsize"), role: "group", "aria-label": "Bet\u0171m\xE9ret", children: [
    /* @__PURE__ */ jsxs("button", { class: "textsize-btn", "data-step": "-1", title: "Kisebb bet\u0171k", "aria-label": "Kisebb bet\u0171k", children: [
      "A",
      /* @__PURE__ */ jsx("span", { class: "textsize-sign", children: "\u2212" })
    ] }),
    /* @__PURE__ */ jsx("button", { class: "textsize-btn", "data-step": "0", title: "Alapm\xE9ret", "aria-label": "Alapm\xE9ret", children: "A" }),
    /* @__PURE__ */ jsxs("button", { class: "textsize-btn textsize-big", "data-step": "1", title: "Nagyobb bet\u0171k", "aria-label": "Nagyobb bet\u0171k", children: [
      "A",
      /* @__PURE__ */ jsx("span", { class: "textsize-sign", children: "+" })
    ] })
  ] });
};
TextSize.beforeDOMLoaded = textsize_inline_default;
TextSize.css = textsize_default;
var TextSize_default = (() => TextSize);

export { TextSize_default as TextSize };
//# sourceMappingURL=index.js.map
//# sourceMappingURL=index.js.map