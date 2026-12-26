import { useEffect, useState } from "react";

/** Thin bar showing how far through the article the reader is. Decorative. */
export function ReadingProgress() {
  const [done, setDone] = useState(0);
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const el = document.querySelector("article");
      if (!el) return;
      const r = el.getBoundingClientRect();
      const span = r.height - window.innerHeight;
      setDone(span > 0 ? Math.min(1, Math.max(0, -r.top / span)) : 0);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);
  return (
    <div className="fixed inset-x-0 top-0 z-50 h-1 pointer-events-none" aria-hidden="true">
      <div
        className="h-full origin-left bg-gradient-to-r from-primary to-accent"
        style={{ transform: `scaleX(${done})` }}
      />
    </div>
  );
}
