import { useEffect, useState } from "react";

export const SpotlightCursor = () => {
  const [pos, setPos] = useState({ x: -500, y: -500, visible: false });

  useEffect(() => {
    const isFinePointer = window.matchMedia?.("(pointer: fine)").matches;
    if (!isFinePointer) return;

    const handleMove = (event) => {
      setPos({ x: event.clientX, y: event.clientY, visible: true });

      const card = event.target?.closest?.(".glass-card");
      if (card) {
        const rect = card.getBoundingClientRect();
        card.style.setProperty("--mx", `${event.clientX - rect.left}px`);
        card.style.setProperty("--my", `${event.clientY - rect.top}px`);
      }
    };

    const handleLeave = () => {
      setPos(prev => ({ ...prev, visible: false }));
    };

    window.addEventListener("pointermove", handleMove, { passive: true });
    document.addEventListener("pointerleave", handleLeave);

    return () => {
      window.removeEventListener("pointermove", handleMove);
      document.removeEventListener("pointerleave", handleLeave);
    };
  }, []);

  if (!pos.visible) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 hidden md:block transition-opacity duration-300"
      style={{
        background: `radial-gradient(560px circle at ${pos.x}px ${pos.y}px, rgba(56, 189, 248, 0.085), rgba(79, 70, 229, 0.035) 38%, transparent 70%)`,
      }}
    />
  );
};
