import { flaps, FLAPS_MS } from "./flaps";
import { toLang, type Lang } from "../i18n";

// data-leave closes a cover here, data-enter opens it on the next page.
// The page curtain is CSS (see index.scss). Changing language draws
// a departure board on a canvas.
const root = document.documentElement;

const COVER_MS = { page: 440, flaps: FLAPS_MS };

const canvas = document.getElementById("language-cover") as HTMLCanvasElement;

/** With `to`, the page is left for that language, otherwise for another page. */
const leave = (href: string, to?: Lang) => {
  if (root.dataset.leave) return;
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
    window.location.href = href;
    return;
  }
  const cover = to ? "flaps" : "page";
  delete root.dataset.enter;
  root.dataset.leave = cover;
  if (to) flaps(canvas, "cover", to);
  setTimeout(() => {
    sessionStorage.setItem("enter", cover);
    window.location.href = href;
  }, COVER_MS[cover]);
};

export const initPageTransitions = () => {
  if (root.dataset.enter === "flaps") {
    flaps(canvas, "reveal", toLang(root.lang));
    canvas.style.background = "none";
  }

  document.addEventListener("click", (e) => {
    if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const link = (e.target as Element).closest<HTMLAnchorElement>("a[href^='/']");
    if (!link || link.target) return;

    e.preventDefault();
    const switchesLanguage = "switchLanguage" in link.dataset;
    if (switchesLanguage) {
      const max = root.scrollHeight - window.innerHeight;
      sessionStorage.setItem("scroll", String(max > 0 ? window.scrollY / max : 0));
    }
    leave(link.href, switchesLanguage ? toLang(link.hreflang) : undefined);
  });

  // Back/forward cache restores the page exactly as it was left: covered.
  window.addEventListener("pageshow", (e) => {
    if (e.persisted) delete root.dataset.leave;
  });
};
