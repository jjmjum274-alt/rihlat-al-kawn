import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

interface SlideLayoutProps {
  children: ReactNode;
  zoom?: number;
}

export function SlideLayout({ children, zoom = 1 }: SlideLayoutProps) {
  const viewportRef = useRef<HTMLDivElement>(null);
  const [fitScale, setFitScale] = useState(0.5);

  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport) return;
    const updateScale = () => {
      const { width, height } = viewport.getBoundingClientRect();
      setFitScale(Math.min(width / 1920, height / 1080));
    };
    updateScale();
    const observer = new ResizeObserver(updateScale);
    observer.observe(viewport);
    return () => observer.disconnect();
  }, []);

  const style = {
    transform: `translate(-50%, -50%) scale(${fitScale * zoom})`,
  } as CSSProperties;

  return (
    <div ref={viewportRef} className="slide-viewport">
      <div className="slide-wrapper" style={style}>
        <section className="slide-content">{children}</section>
      </div>
    </div>
  );
}
