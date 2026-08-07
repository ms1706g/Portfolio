import { useEffect, useState } from "react";

export function CursorGlow() {
  const [position, setPosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const onMove = (event: PointerEvent) => setPosition({ x: event.clientX, y: event.clientY });
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 hidden opacity-50 lg:block"
      style={{
        background: `radial-gradient(420px circle at ${position.x}px ${position.y}px, rgba(54, 209, 191, 0.09), transparent 44%)`,
      }}
    />
  );
}
