import { useEffect } from "react";
import gsap from "gsap";

function isInteractiveTarget(target: EventTarget | null) {
  if (!(target instanceof HTMLElement)) {
    return false;
  }

  return Boolean(target.closest("input, textarea, select, option, [contenteditable='true']"));
}

export function useSmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    if (!window.matchMedia("(pointer: fine)").matches) {
      return;
    }

    let current = window.scrollY;
    let target = current;

    const maxScroll = () => Math.max(0, document.documentElement.scrollHeight - window.innerHeight);

    const update = () => {
      const delta = target - current;

      if (Math.abs(delta) < 0.4) {
        current = target;
        if (Math.abs(window.scrollY - target) > 0.4) {
          window.scrollTo(0, target);
        }
        return;
      }

      current = gsap.utils.interpolate(current, target, 0.14);
      window.scrollTo(0, current);
    };

    const handleWheel = (event: WheelEvent) => {
      if (event.ctrlKey || isInteractiveTarget(event.target)) {
        return;
      }

      event.preventDefault();
      target = gsap.utils.clamp(0, maxScroll(), target + event.deltaY * 0.9);
    };

    const handleScroll = () => {
      if (Math.abs(window.scrollY - current) > 40) {
        current = window.scrollY;
        target = window.scrollY;
      }
    };

    const handleResize = () => {
      target = gsap.utils.clamp(0, maxScroll(), target);
      current = gsap.utils.clamp(0, maxScroll(), current);
    };

    gsap.ticker.add(update);
    window.addEventListener("wheel", handleWheel, { passive: false });
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleResize);

    return () => {
      gsap.ticker.remove(update);
      window.removeEventListener("wheel", handleWheel);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
    };
  }, []);
}
