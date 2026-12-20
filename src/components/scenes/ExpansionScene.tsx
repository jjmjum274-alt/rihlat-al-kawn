import { useEffect, useRef, useState } from "react";
import spiralAsset from "../../assets/spiral-galaxy.webp.asset.json";
import ellipticalAsset from "../../assets/elliptical-galaxy.webp.asset.json";
import irregularAsset from "../../assets/irregular-galaxy.webp.asset.json";
import { expansionPosition } from "../../lib/physics";
import type { SceneProps } from "./types";

const galaxies = [
  { x: 180, y: 180, size: 130, image: spiralAsset.url, name: "مجرة حلزونية" },
  { x: 820, y: 170, size: 115, image: ellipticalAsset.url, name: "مجرة إهليلجية" },
  { x: 150, y: 500, size: 120, image: irregularAsset.url, name: "مجرة غير منتظمة" },
  { x: 850, y: 510, size: 150, image: spiralAsset.url, name: "مجرة حلزونية" },
  { x: 520, y: 90, size: 95, image: ellipticalAsset.url, name: "مجرة بعيدة" },
  { x: 520, y: 540, size: 110, image: irregularAsset.url, name: "مجرة بعيدة" },
];

export function ExpansionScene({ playing, resetKey, showLabels }: SceneProps) {
  const [speed, setSpeed] = useState(1);
  const expansion = useRef(0);
  const galaxyRefs = useRef<Array<SVGGElement | null>>([]);
  const arrowRefs = useRef<Array<SVGLineElement | null>>([]);
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    expansion.current = 0;
  }, [resetKey]);

  useEffect(() => {
    let frame = 0;
    let previous = performance.now();
    const render = (now: number) => {
      const delta = Math.min((now - previous) / 1000, 0.05);
      previous = now;
      if (playing) expansion.current = (expansion.current + delta * speed * 1.5) % 100;
      galaxies.forEach((galaxy, index) => {
        const x = 500 + expansionPosition(galaxy.x - 500, expansion.current);
        const y = 340 + expansionPosition(galaxy.y - 340, expansion.current);
        galaxyRefs.current[index]?.setAttribute("transform", `translate(${x} ${y})`);
        const line = arrowRefs.current[index];
        if (line) {
          line.setAttribute("x2", String(x));
          line.setAttribute("y2", String(y));
        }
      });
      if (progressRef.current) progressRef.current.style.transform = `scaleX(${expansion.current / 100})`;
      frame = requestAnimationFrame(render);
    };
    frame = requestAnimationFrame(render);
    return () => cancelAnimationFrame(frame);
  }, [playing, speed, resetKey]);

  return (
    <div className="scene expansion-scene">
      <div className="scene-heading">
        <p className="slide-kicker">02 — الفضاء يتسع</p>
        <h2 className="slide-title">تمدد الكون</h2>
      </div>
      <div className="expansion-stage">
        <svg viewBox="0 0 1000 680" role="img" aria-label="مجرات تتباعد عن نقطة الرصد مع أسهم توضح اتجاه التمدد">
          <defs><marker id="expansion-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0L10 5L0 10Z" fill="var(--primary)" /></marker></defs>
          <g className="expansion-grid"><path d="M0 170H1000M0 340H1000M0 510H1000M250 0V680M500 0V680M750 0V680" /></g>
          {galaxies.map((galaxy, index) => (
            <line key={`arrow-${galaxy.name}-${index}`} ref={(node) => { arrowRefs.current[index] = node; }} x1="500" y1="340" x2={galaxy.x} y2={galaxy.y} className="expansion-arrow" markerEnd="url(#expansion-arrow)" />
          ))}
          <g className="observer-galaxy" transform="translate(500 340)"><circle r="10" /><circle r="24" /><text y="52">نقطة الرصد</text></g>
          {galaxies.map((galaxy, index) => (
            <g key={`${galaxy.name}-${index}`} ref={(node) => { galaxyRefs.current[index] = node; }} transform={`translate(${galaxy.x} ${galaxy.y})`}>
              <image href={galaxy.image} x={-galaxy.size / 2} y={-galaxy.size / 2} width={galaxy.size} height={galaxy.size} />
              {showLabels && <text y={galaxy.size / 2 + 30}>{galaxy.name}</text>}
            </g>
          ))}
        </svg>
      </div>
      <div className="expansion-explanation">
        <span className="slide-kicker">الفكرة الأساسية</span>
        <h3 className="slide-subtitle">الفضاء نفسه يتمدد</h3>
        <p className="slide-body">ليست المجرات مقذوفات في فراغ ثابت؛ بل تزداد المسافات بينها مع اتساع نسيج الفضاء.</p>
        <p className="slide-body definition-text">التعريف العلمي: تمدد الكون هو ازدياد المسافات بين المجرات البعيدة مع الزمن. ويُستدل عليه بانزياح ضوء المجرات نحو الأحمر (Redshift)، أي أن أطوال موجاته تزداد كلما ابتعد مصدره.</p>
        <label className="speed-control slide-chrome">سرعة المحاكاة <b dir="ltr">×{speed}</b><input aria-label="سرعة التمدد" type="range" min="0.25" max="2" step="0.25" value={speed} onChange={(event) => setSpeed(Number(event.target.value))} /></label>
        <div className="expansion-progress"><div ref={progressRef} /></div>
      </div>
    </div>
  );
}