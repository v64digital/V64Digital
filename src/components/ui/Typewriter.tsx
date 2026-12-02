import { useEffect, useState } from "react";

export function Typewriter({ phrases, className = "" }: { phrases: string[]; className?: string }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (phrases.length < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => setIndex((current) => (current + 1) % phrases.length), 3200);
    return () => window.clearInterval(timer);
  }, [phrases.length]);

  return (
    <span className={`typewriter ${className}`}>
      <span key={phrases[index]}>{phrases[index]}</span>
      <span className="typewriter-caret" aria-hidden="true" />
    </span>
  );
}
