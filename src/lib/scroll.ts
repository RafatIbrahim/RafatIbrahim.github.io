import gsap from "gsap";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";

gsap.registerPlugin(ScrollToPlugin);

export function scrollToTarget(target: string | number | Element, offsetY = 72) {
  gsap.to(window, {
    duration: 0.85,
    ease: "power2.out",
    overwrite: "auto",
    scrollTo: typeof target === "number" ? target : { y: target, offsetY },
  });
}
