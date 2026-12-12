// Text size levels in percent of the normal size; index 2 is the default.
const LEVELS = [85, 92, 100, 110, 120, 135, 150];
const DEFAULT_INDEX = 2;
const STORAGE_KEY = "spss-text-size";

function readIndex(): number {
  try {
    const saved = parseInt(localStorage.getItem(STORAGE_KEY) ?? "", 10);
    if (!isNaN(saved) && saved >= 0 && saved < LEVELS.length) return saved;
  } catch {
    // localStorage can be blocked; then the default size is used
  }
  return DEFAULT_INDEX;
}

let current = readIndex();

function apply() {
  // Quartz sizes everything in rem, so changing the root size scales text, spacing and headings together.
  document.documentElement.style.fontSize = current === DEFAULT_INDEX ? "" : `${LEVELS[current]}%`;
  for (const btn of document.querySelectorAll<HTMLButtonElement>(".textsize-btn")) {
    const step = btn.dataset["step"];
    btn.disabled =
      (step === "-1" && current === 0) ||
      (step === "1" && current === LEVELS.length - 1) ||
      (step === "0" && current === DEFAULT_INDEX);
  }
}

// Apply before the page is drawn, so there is no jump in size.
apply();

const onClick = (e: Event) => {
  const step = (e.currentTarget as HTMLElement).dataset["step"];
  if (step === "0") current = DEFAULT_INDEX;
  else current = Math.min(LEVELS.length - 1, Math.max(0, current + Number(step)));
  try {
    localStorage.setItem(STORAGE_KEY, String(current));
  } catch {
    // ignore
  }
  apply();
};

const setup = () => {
  for (const btn of document.querySelectorAll<HTMLButtonElement>(".textsize-btn")) {
    btn.addEventListener("click", onClick);
    window.addCleanup(() => btn.removeEventListener("click", onClick));
  }
  apply();
};

document.addEventListener("nav", setup);
document.addEventListener("render", setup);
