"use client";
import { useEffect, useRef } from "react";

const SEGMENT_COUNT = 7;
const COLORS = "linear-gradient(90deg, #ff0000, #ff7f00, #ffff00, #00ff00, #00ffff, #0000ff, #8b00ff)";

export const StarCursor = () => {
  const pointerRef = useRef(null);
  const trailRefs = useRef([]);
  const trailPoints = useRef(
    Array.from({ length: SEGMENT_COUNT }, () => ({ x: -100, y: -100 }))
  );
  const targetRef = useRef({ x: -100, y: -100 });
  const animationRef = useRef(null);

  useEffect(() => {
    const html = document.documentElement;
    const body = document.body;
    const previousHtmlCursor = html.style.cursor;
    const previousBodyCursor = body.style.cursor;

    html.style.cursor = "none";
    body.style.cursor = "none";

    const handleMouseMove = (event) => {
      targetRef.current.x = event.clientX;
      targetRef.current.y = event.clientY;
    };

    const animate = () => {
      const points = trailPoints.current;
      const deltaX = targetRef.current.x - points[0].x;
      const deltaY = targetRef.current.y - points[0].y;
      points[0].x += deltaX * 0.28;
      points[0].y += deltaY * 0.28;
      for (let i = 1; i < points.length; i += 1) {
        points[i].x += (points[i - 1].x - points[i].x) * 0.24;
        points[i].y += (points[i - 1].y - points[i].y) * 0.24;
      }

      const movementAngle = Math.atan2(deltaY, deltaX) * (180 / Math.PI);
      const speed = Math.min(1.4, Math.sqrt(deltaX * deltaX + deltaY * deltaY) / 24);

      if (pointerRef.current) {
        const head = points[0];
        pointerRef.current.style.transform = `translate3d(${head.x - 8}px, ${head.y - 8}px, 0)`;
      }

      points.forEach((point, index) => {
        const node = trailRefs.current[index-1];
        if (!node) return;
        const strength = 1 - (index-1) * 0.12;
        const length = 28 + (SEGMENT_COUNT - index-1) * 6 + speed * 12;
        node.style.transform = `translate3d(${point.x - length / 2}px, ${point.y - 2}px, 0) rotate(${movementAngle}deg)`;
        node.style.opacity = `${Math.max(0.14, strength - speed * 0.08)}`;
        node.style.width = `${length}px`;
        node.style.filter = `blur(${(index-1) * 0.34 + speed * 0.2}px)`;
      });

      animationRef.current = requestAnimationFrame(animate);
    };

    animationRef.current = requestAnimationFrame(animate);
    window.addEventListener("mousemove", handleMouseMove);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
      html.style.cursor = previousHtmlCursor;
      body.style.cursor = previousBodyCursor;
    };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-[9999]" aria-hidden="true">
      {Array.from({ length: SEGMENT_COUNT }).map((_, index) => (
        <span
          key={index}
          ref={(el) => {
            trailRefs.current[index] = el;
          }}
          className="absolute block h-1 rounded-full opacity-0"
          style={{
            transform: "translate3d(-9999px, -9999px, 0)",
            transformOrigin: "center left",
            background: COLORS,
            boxShadow: "0 0 24px rgba(255,255,255,0.65), 0 0 48px rgba(138,43,226,0.22)",
          }}
        />
      ))}
      <span
        ref={pointerRef}
        className="absolute block h-4 w-4 rounded-full"
        style={{
          transform: "translate3d(-9999px, -9999px, 0)",
          background:
            "radial-gradient(circle at 30% 30%, rgba(255,255,255,0.95), rgba(255,255,255,0.25) 34%, transparent 62%), linear-gradient(135deg, #ff0000, #ff7f00, #ffff00, #00ff00, #00ffff, #0000ff, #8b00ff)",
          boxShadow: "0 0 12px rgba(255,255,255,0.9), 0 0 32px rgba(138,43,226,0.5)",
        }}
      />
    </div>
  );
};

export default StarCursor;
