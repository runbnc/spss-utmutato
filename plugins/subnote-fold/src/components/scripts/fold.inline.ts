const NUM = /^(\d+(?:\.\d+)+)\s/;

function numberOf(li: Element): string | null {
  const a = li.querySelector(":scope > a[data-path]");
  if (!a) return null;
  const name = (a.getAttribute("data-path") ?? "").split("/").pop() ?? "";
  const m = NUM.exec(name);
  return m ? m[1]! : null;
}

// "6.1.1 Hatásmérték a t-próbához" -> "hatásmérték"; "4.2.1 Egyoldalú és kétoldalú p-érték" -> "egyoldalú és kétoldalú p-érték"
function topicOf(li: Element): string {
  const name = (li.querySelector(":scope > a")?.textContent ?? "").replace(NUM, "").replace(/\s*\(opcionális\)\s*$/, "").trim();
  if (/^hatásmérték/i.test(name)) return "hatásmérték";
  return name.charAt(0).toLowerCase() + name.slice(1);
}

function fold(root: Element) {
  const lists = root.querySelectorAll("ul");
  lists.forEach((ul) => {
    const items = Array.from(ul.querySelectorAll(":scope > li.nav-file"));
    const byNum = new Map<string, Element>();
    items.forEach((li) => {
      const n = numberOf(li);
      if (n) byNum.set(n, li);
    });
    items.forEach((li) => {
      const n = numberOf(li);
      if (!n || n.split(".").length < 3) return;
      const parent = byNum.get(n.split(".").slice(0, -1).join("."));
      if (!parent) return;
      let box = parent.querySelector(":scope > .subnote-box");
      if (!box) {
        box = document.createElement("div");
        box.className = "subnote-box";
        const btn = document.createElement("button");
        btn.className = "subnote-toggle";
        btn.type = "button";
        btn.setAttribute("aria-expanded", "false");
        const arrow = document.createElement("span");
        arrow.className = "subnote-arrow";
        arrow.textContent = "▸";
        btn.appendChild(arrow);
        btn.appendChild(document.createTextNode(" Opcionális: " + topicOf(li)));
        btn.addEventListener("click", (e) => {
          e.preventDefault();
          e.stopPropagation();
          const open = btn.getAttribute("aria-expanded") !== "true";
          btn.setAttribute("aria-expanded", String(open));
          box!.classList.toggle("open", open);
        });
        const inner = document.createElement("ul");
        inner.className = "subnote-list";
        box.appendChild(btn);
        box.appendChild(inner);
        parent.appendChild(box);
      }
      box.querySelector(":scope > ul")!.appendChild(li);
      // open it when the reader is on the sub-note itself
      if (li.querySelector("a.active, a.is-active")) {
        box.classList.add("open");
        box.querySelector(":scope > button")!.setAttribute("aria-expanded", "true");
      }
    });
  });
}

function setup() {
  document.querySelectorAll(".explorer").forEach((ex) => {
    fold(ex);
    if ((ex as HTMLElement).dataset["subnoteObserved"]) return;
    (ex as HTMLElement).dataset["subnoteObserved"] = "1";
    // the explorer may re-render its list; fold again when that happens
    const obs = new MutationObserver(() => {
      obs.disconnect();
      fold(ex);
      obs.observe(ex, { childList: true, subtree: true });
    });
    obs.observe(ex, { childList: true, subtree: true });
  });
}

document.addEventListener("nav", () => {
  setup();
  setTimeout(setup, 50);
});
setup();
