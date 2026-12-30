import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const { random, clamp } = gsap.utils;

/** Every press lands: sparks and a square shockwave, and whatever was hit gives way. */
const clickImpact = () => {
  const layer = document.createElement("div");
  layer.className = "impact-layer";
  layer.setAttribute("aria-hidden", "true");
  document.body.append(layer);

  const hit = (e: MouseEvent) => {
    const target = (e.target as Element).closest<HTMLElement>("a, button");
    const power = target ? 1.8 : 0.8;
    const start = target ? 46 : 14; // clears the "View" bubble on cards

    if (target) {
      // A fixed depth in pixels, so a wide card does not cave in more than a small button.
      const pressed = 1 - Math.min(0.14, 14 / target.offsetWidth);
      // The scale property leaves the transforms used by hover and magnets alone.
      target.animate(
        { scale: [1, pressed, 1 + (1 - pressed) * 0.4, 1], offset: [0, 0.25, 0.6, 1] },
        { duration: 380, easing: "ease-out" },
      );
    }

    const burst = document.createElement("div");
    const ring = document.createElement("b");
    const sparks = Array.from({ length: target ? 12 : 6 }, () => document.createElement("i"));
    burst.append(ring, ...sparks);
    layer.append(burst);
    gsap.set(burst, { x: e.clientX, y: e.clientY });

    const timeline = gsap.timeline({ onComplete: () => burst.remove() });
    timeline.fromTo(
      ring,
      { scale: power * 0.2 },
      { scale: power, duration: 0.55, ease: "power3.out" },
      0,
    );
    timeline.to(ring, { opacity: 0, duration: 0.35, ease: "none" }, 0.2);
    sparks.forEach((spark, i) => {
      const angle = (i / sparks.length) * 360 + random(-12, 12);
      const reach = start + random(45, 80) * power * 0.7;
      const x = Math.cos((angle * Math.PI) / 180);
      const y = Math.sin((angle * Math.PI) / 180);
      timeline.fromTo(
        spark,
        { rotation: angle, x: x * start, y: y * start, scaleX: power },
        { x: x * reach, y: y * reach, scaleX: 0, duration: random(0.35, 0.55), ease: "power3.out" },
        0,
      );
    });
  };

  // A mouse hits on the way down. A finger may be starting a scroll, so it waits for the tap.
  let mouse = false;
  window.addEventListener("pointerdown", (e) => {
    mouse = e.pointerType === "mouse";
    if (mouse && e.button === 0) hit(e);
  });
  window.addEventListener("click", (e) => {
    if (!mouse && e.detail) hit(e); // detail is 0 when a key pressed the control
  }, true);
};

/** Small controls lean toward the pointer while it is over them. */
const magnets = () => {
  document.querySelectorAll<HTMLElement>(".magnet").forEach((el) => {
    const x = gsap.quickTo(el, "x", { duration: 0.4, ease: "power3" });
    const y = gsap.quickTo(el, "y", { duration: 0.4, ease: "power3" });
    let box: DOMRect;
    el.addEventListener("pointerenter", () => (box = el.getBoundingClientRect()));
    el.addEventListener("pointermove", (e) => {
      x((e.clientX - box.left - box.width / 2) * 0.3);
      y((e.clientY - box.top - box.height / 2) * 0.3);
    });
    el.addEventListener("pointerleave", () => {
      x(0);
      y(0);
    });
  });
};

/** The letters of the name hop up under the pointer, and the portrait turns to face it. */
const hero = () => {
  const name = document.querySelector<HTMLElement>("[data-name]");
  const portrait = document.querySelector<HTMLElement>("[data-tilt]");
  if (!name || !portrait) return;

  const letters = [...name.children].map((el) => {
    const letter = el as HTMLElement;
    const to = (prop: string) => gsap.quickTo(letter, prop, { duration: 0.5, ease: "power3" });
    return { letter, y: to("y"), rotation: to("rotation") };
  });

  gsap.set(portrait, { transformPerspective: 1000 });
  const turnX = gsap.quickTo(portrait, "rotationX", { duration: 0.7, ease: "power3" });
  const turnY = gsap.quickTo(portrait, "rotationY", { duration: 0.7, ease: "power3" });

  const reach = 170;
  window.addEventListener("pointermove", (e) => {
    const box = name.getBoundingClientRect();
    letters.forEach(({ letter, y, rotation }) => {
      // offsetLeft ignores transforms, so the letter's own movement never feeds back.
      const dx = box.left + letter.offsetLeft - name.offsetLeft + letter.offsetWidth / 2 - e.clientX;
      const dy = box.top + box.height / 2 - e.clientY;
      const push = Math.max(0, 1 - Math.hypot(dx, dy) / reach) ** 2;
      y(push * -22);
      rotation(clamp(-1, 1, dx / 60) * push * 10);
    });

    const across = e.clientX / window.innerWidth - 0.5;
    const down = e.clientY / window.innerHeight - 0.5;
    turnY(across * 12);
    turnX(down * -10);
    // The hard shadow falls away from the pointer, as if it were the light.
    gsap.to(portrait, {
      "--shadow-x": `${12 - across * 16}px`,
      "--shadow-y": `${12 - down * 16}px`,
      duration: 0.7,
      ease: "power3",
      overwrite: "auto",
    });
  });
};

/** Blocks below the first screen rise in, and their picture is unveiled. */
const reveals = () => {
  gsap.registerPlugin(ScrollTrigger);
  const below = gsap.utils
    .toArray<HTMLElement>("[data-reveal]")
    .filter((el) => el.getBoundingClientRect().top > window.innerHeight);
  if (!below.length) return;

  gsap.set(below, { y: 40, opacity: 0 });
  ScrollTrigger.batch(below, {
    start: "top 88%",
    once: true,
    onEnter: (batch) => {
      gsap.to(batch, { y: 0, opacity: 1, duration: 0.7, stagger: 0.1, ease: "power3.out", clearProps: "all" });
      const pictures = batch.flatMap((el) => [...el.querySelectorAll("img")]);
      if (!pictures.length) return;
      gsap.fromTo(
        pictures,
        { clipPath: "inset(0 100% 0 0)" },
        { clipPath: "inset(0 0% 0 0)", duration: 0.9, stagger: 0.1, ease: "power3.inOut", clearProps: "clipPath" },
      );
    },
  });
};

export const initInteractions = () => {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  reveals();
  clickImpact();
  if (!matchMedia("(hover: hover)").matches) return;
  magnets();
  hero();
};
