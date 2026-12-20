import { useMemo, useState } from "react";
import spiralAsset from "../../assets/spiral-galaxy.webp.asset.json";
import { estimateUniverseAge, hubbleVelocity } from "../../lib/physics";
import type { SceneProps } from "./types";

const distances = [2, 5, 8, 12, 16, 20];

export function HubbleScene({ showLabels }: SceneProps) {
  const [constant, setConstant] = useState(70);
  const [distance, setDistance] = useState(10);
  const velocity = hubbleVelocity(distance, constant);
  const points = useMemo(() => distances.map((item, index) => ({
    distance: item,
    velocity: hubbleVelocity(item, constant),
    x: 100 + index * 92,
  })), [constant]);

  return (
    <div className="scene hubble-scene">
      <div className="scene-heading">
        <p className="slide-kicker">03 — المسافة والسرعة</p>
        <h2 className="slide-title">قانون هابل</h2>
      </div>
      <div className="hubble-definition"><span className="slide-kicker">التعريف العلمي</span><p className="definition-text">قانون هابل: تبتعد المجرات البعيدة عنا بسرعة تتناسب طرديًا مع بعدها (v = H₀ × d)، وثابت هابل H₀ نحو 70 كم/ث لكل ميغا فرسخ فلكي، وهو دليل على تمدد الكون. والميغا فرسخ (Mpc) وحدة طول تساوي نحو 3.26 مليون سنة ضوئية.</p></div>
      <div className="hubble-layout">
        <div className="hubble-space">
          <div className="observer-marker"><span /> نحن هنا</div>
          {points.slice(1).map((point, index) => (
            <div key={point.distance} className="hubble-galaxy" style={{ left: `${13 + index * 17}%`, top: `${18 + (index % 3) * 25}%` }}>
              <img src={spiralAsset.url} alt={`مجرة على بعد ${point.distance} مليون فرسخ فلكي`} />
              {showLabels && <span className="slide-chrome">{point.distance} Mpc</span>}
              <i style={{ width: `${28 + point.velocity / 28}px` }} />
            </div>
          ))}
          <div className="hubble-formula"><span dir="ltr">v = H₀ × d</span><small>السرعة = ثابت هابل × المسافة</small></div>
        </div>
        <div className="hubble-panel">
          <div className="graph-header">
            <div><span className="slide-kicker">علاقة خطية</span><h3 className="slide-body-lg">سرعة الابتعاد مقابل المسافة</h3></div>
            <span className="data-chip slide-chrome" dir="ltr">H₀ = {constant}</span>
          </div>
          <svg className="hubble-graph" viewBox="0 0 650 400" role="img" aria-label={`رسم بياني يوضح أن سرعة الابتعاد الحالية ${velocity} كيلومتر في الثانية عند مسافة ${distance} مليون فرسخ فلكي`}>
            <defs><linearGradient id="graph-line" x1="0" x2="1"><stop stopColor="var(--accent)"/><stop offset="1" stopColor="var(--primary)"/></linearGradient></defs>
            {[0, 1, 2, 3, 4].map((line) => <path key={line} d={`M70 ${330 - line * 68}H610`} className="graph-grid" />)}
            {[0, 1, 2, 3, 4, 5].map((line) => <path key={line} d={`M${70 + line * 108} 40V330`} className="graph-grid" />)}
            <path d="M70 330H610M70 330V40" className="graph-axis" />
            <text x="340" y="382" className="graph-label">المسافة (مليون فرسخ فلكي)</text>
            <text x="22" y="200" transform="rotate(-90 22 200)" className="graph-label">سرعة الابتعاد (كم/ث)</text>
            <path d={`M70 330 L610 ${330 - (constant * 20) / 1800 * 260}`} stroke="url(#graph-line)" className="graph-data-line" />
            {points.map((point) => {
              const x = 70 + (point.distance / 20) * 540;
              const y = 330 - (point.velocity / 1800) * 260;
              return <g key={point.distance}><circle cx={x} cy={y} r="9" className="graph-point"/><text x={x} y={y - 18} className="graph-value">{point.velocity}</text></g>;
            })}
            <g className="selected-distance">
              <path d={`M${70 + (distance / 20) * 540} 330V${330 - (velocity / 1800) * 260}`} />
              <circle cx={70 + (distance / 20) * 540} cy={330 - (velocity / 1800) * 260} r="14" />
            </g>
          </svg>
          <div className="hubble-controls">
            <label className="slide-chrome">ثابت هابل <b dir="ltr">{constant} km/s/Mpc</b><input aria-label="ثابت هابل" type="range" min="50" max="90" value={constant} onChange={(event) => setConstant(Number(event.target.value))} /></label>
            <label className="slide-chrome">مسافة المجرة <b dir="ltr">{distance} Mpc</b><input aria-label="مسافة المجرة" type="range" min="2" max="20" value={distance} onChange={(event) => setDistance(Number(event.target.value))} /></label>
          </div>
          <div className="hubble-readout">
            <div><span className="slide-caption">سرعة الابتعاد</span><strong dir="ltr">{velocity.toLocaleString("en-US")} km/s</strong></div>
            <div><span className="slide-caption">تقدير مبسط لعمر الكون</span><strong>{estimateUniverseAge(constant)} مليار سنة</strong></div>
          </div>
        </div>
      </div>
    </div>
  );
}