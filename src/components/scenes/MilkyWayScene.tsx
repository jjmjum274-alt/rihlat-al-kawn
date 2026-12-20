import { useEffect, useState } from "react";
import spiralAsset from "../../assets/spiral-galaxy.webp.asset.json";
import type { SceneProps } from "./types";

export function MilkyWayScene({ playing, resetKey, showLabels }: SceneProps) {
  const [view, setView] = useState<"top" | "side">("top");
  useEffect(() => setView("top"), [resetKey]);

  return (
    <div className={`scene milky-scene view-${view} ${playing ? "" : "is-paused"}`}>
      <div className="scene-heading">
        <p className="slide-kicker">07 — مجرتنا</p>
        <h2 className="slide-title">مجرة درب التبانة</h2>
      </div>
      <div className="milky-stage">
        <div className="galactic-halo" />
        <div className="milky-disk"><img src={spiralAsset.url} alt="مجرة درب التبانة الحلزونية" /><div className="galactic-bulge" /><div className="sun-location"><i /><span>الشمس</span></div></div>
        {showLabels && <>
          <div className="milky-label label-halo"><span>الهالة المجرية</span><small>Galactic Halo</small></div>
          <div className="milky-label label-disk"><span>القرص المجري</span><small>Galactic Disk</small></div>
          <div className="milky-label label-bulge"><span>الانتفاخ المركزي</span><small>Galactic Bulge</small></div>
        </>}
      </div>
      <div className="milky-copy">
        <span className="slide-kicker">مجرة حلزونية ضخمة</span>
        <h3 className="slide-subtitle">بيتنا في الكون</h3>
        <p className="slide-body">درب التبانة هي المجرة التي يقع فيها نظامنا الشمسي، وتضم مئات المليارات من النجوم. تقع شمسنا داخل قرصها على بعد نحو 26 ألف سنة ضوئية من المركز.</p>
        <div className="perspective-control"><button className={view === "top" ? "is-active" : ""} onClick={() => setView("top")}>من الأعلى</button><button className={view === "side" ? "is-active" : ""} onClick={() => setView("side")}>من الجانب</button></div>
        <div className="milky-facts"><div><strong>100,000</strong><span>سنة ضوئية لقطر المجرة تقريبًا</span></div><div><strong>26,000</strong><span>سنة ضوئية بين الشمس والمركز</span></div></div>
      </div>
    </div>
  );
}