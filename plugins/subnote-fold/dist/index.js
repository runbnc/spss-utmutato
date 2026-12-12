// src/components/scripts/fold.inline.ts
var fold_inline_default = `var E=/^(\\d+(?:\\.\\d+)+)\\s/;function m(e){let s=e.querySelector(":scope > a[data-path]");if(!s)return null;let c=(s.getAttribute("data-path")??"").split("/").pop()??"",a=E.exec(c);return a?a[1]:null}function f(e){e.querySelectorAll("ul").forEach(c=>{let a=Array.from(c.querySelectorAll(":scope > li.nav-file")),i=new Map;a.forEach(r=>{let o=m(r);o&&i.set(o,r)}),a.forEach(r=>{let o=m(r);if(!o||o.split(".").length<3)return;let l=i.get(o.split(".").slice(0,-1).join("."));if(!l)return;let t=l.querySelector(":scope > .subnote-box");if(!t){t=document.createElement("div"),t.className="subnote-box";let n=document.createElement("button");n.className="subnote-toggle",n.type="button",n.setAttribute("aria-expanded","false"),n.innerHTML='<span class="subnote-arrow">\\u25B8</span> Opcion\\xE1lis',n.addEventListener("click",p=>{p.preventDefault(),p.stopPropagation();let b=n.getAttribute("aria-expanded")!=="true";n.setAttribute("aria-expanded",String(b)),t.classList.toggle("open",b)});let d=document.createElement("ul");d.className="subnote-list",t.appendChild(n),t.appendChild(d),l.appendChild(t)}t.querySelector(":scope > ul").appendChild(r),r.querySelector("a.active, a.is-active")&&(t.classList.add("open"),t.querySelector(":scope > button").setAttribute("aria-expanded","true"))})})}function u(){document.querySelectorAll(".explorer").forEach(e=>{if(f(e),e.dataset.subnoteObserved)return;e.dataset.subnoteObserved="1";let s=new MutationObserver(()=>{s.disconnect(),f(e),s.observe(e,{childList:!0,subtree:!0})});s.observe(e,{childList:!0,subtree:!0})})}document.addEventListener("nav",()=>{u(),setTimeout(u,50)});u();
`;

// src/components/styles/fold.scss
var fold_default = ".explorer .subnote-box {\n  margin: 0 0 0.2rem 0.9rem;\n}\n.explorer .subnote-box .subnote-toggle {\n  background: none;\n  border: none;\n  padding: 0;\n  cursor: pointer;\n  font-family: inherit;\n  font-size: 0.8rem;\n  color: var(--gray);\n}\n.explorer .subnote-box .subnote-toggle:hover {\n  color: var(--secondary);\n}\n.explorer .subnote-box .subnote-arrow {\n  display: inline-block;\n  transition: transform 0.15s;\n}\n.explorer .subnote-box .subnote-list {\n  display: none;\n  list-style: none;\n  margin: 0.2rem 0 0 0;\n  padding-left: 0.6rem;\n  border-left: 1px solid var(--lightgray);\n}\n.explorer .subnote-box.open .subnote-list {\n  display: block;\n}\n.explorer .subnote-box.open .subnote-arrow {\n  transform: rotate(90deg);\n}";

// src/components/SubnoteFold.tsx
var SubnoteFold_default = (() => {
  const SubnoteFold = () => null;
  SubnoteFold.afterDOMLoaded = fold_inline_default;
  SubnoteFold.css = fold_default;
  return SubnoteFold;
});

export { SubnoteFold_default as SubnoteFold };
//# sourceMappingURL=index.js.map
//# sourceMappingURL=index.js.map