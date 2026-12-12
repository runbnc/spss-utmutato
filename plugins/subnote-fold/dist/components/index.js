// src/components/scripts/fold.inline.ts
var fold_inline_default = 'var E=/^(\\d+(?:\\.\\d+)+)\\s/;function f(e){let t=e.querySelector(":scope > a[data-path]");if(!t)return null;let c=(t.getAttribute("data-path")??"").split("/").pop()??"",a=E.exec(c);return a?a[1]:null}function g(e){let t=(e.querySelector(":scope > a")?.textContent??"").replace(E,"").replace(/\\s*\\(opcion\xE1lis\\)\\s*$/,"").trim();return/^hat\xE1sm\xE9rt\xE9k/i.test(t)?"hat\\xE1sm\\xE9rt\\xE9k":t.charAt(0).toLowerCase()+t.slice(1)}function h(e){e.querySelectorAll("ul").forEach(c=>{let a=Array.from(c.querySelectorAll(":scope > li.nav-file")),d=new Map;a.forEach(r=>{let o=f(r);o&&d.set(o,r)}),a.forEach(r=>{let o=f(r);if(!o||o.split(".").length<3)return;let l=d.get(o.split(".").slice(0,-1).join("."));if(!l)return;let n=l.querySelector(":scope > .subnote-box");if(!n){n=document.createElement("div"),n.className="subnote-box";let s=document.createElement("button");s.className="subnote-toggle",s.type="button",s.setAttribute("aria-expanded","false");let i=document.createElement("span");i.className="subnote-arrow",i.textContent="\\u25B8",s.appendChild(i),s.appendChild(document.createTextNode(" Opcion\\xE1lis: "+g(r))),s.addEventListener("click",m=>{m.preventDefault(),m.stopPropagation();let b=s.getAttribute("aria-expanded")!=="true";s.setAttribute("aria-expanded",String(b)),n.classList.toggle("open",b)});let p=document.createElement("ul");p.className="subnote-list",n.appendChild(s),n.appendChild(p),l.appendChild(n)}n.querySelector(":scope > ul").appendChild(r),r.querySelector("a.active, a.is-active")&&(n.classList.add("open"),n.querySelector(":scope > button").setAttribute("aria-expanded","true"))})})}function u(){document.querySelectorAll(".explorer").forEach(e=>{if(h(e),e.dataset.subnoteObserved)return;e.dataset.subnoteObserved="1";let t=new MutationObserver(()=>{t.disconnect(),h(e),t.observe(e,{childList:!0,subtree:!0})});t.observe(e,{childList:!0,subtree:!0})})}document.addEventListener("nav",()=>{u(),setTimeout(u,50)});u();\n';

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