import { useEffect, useState } from "react";
import nebulaAsset from "../../assets/cosmic-nebula.webp.asset.json";
import type { SceneProps } from "./types";

const remnants = [
  { id: "planetary", title: "السديم الكوكبي", english: "Planetary Nebula", fact: "أغلفة غازية متوهجة قذفها نجم متوسط الكتلة قرب نهاية حياته.", detail: "غاز متمدد حول قزم أبيض" },
  { id: "white-dwarf", title: "القزم الأبيض", english: "White Dwarf", fact: "بقايا نواة نجم، كثيفة وساخنة، لا يحدث فيها اندماج نووي.", detail: "كتلة تقارب الشمس في حجم صغير" },
  { id: "neutron", title: "النجم النيوتروني", english: "Neutron Star", fact: "نواة شديدة الكثافة تدور بسرعة وقد تطلق حزمًا من الإشعاع.", detail: "المنارات النابضة أحد أشكاله" },
  { id: "black-hole", title: "الثقب الأسود", english: "Black Hole", fact: "منطقة شديدة الانحناء في الزمكان لا يفلت منها الضوء خلف أفق الحدث.", detail: "نرى أثره في المادة المحيطة به" },
  { id: "supernova", title: "بقايا المستعر الأعظم", english: "Supernova Remnant", fact: "صدفة متوسعة من الغاز الساخن والعناصر الثقيلة بعد الانفجار.", detail: "تنثر عناصر جديدة في الفضاء" },
];

export function RemnantsScene({ playing, resetKey, showLabels }: SceneProps) {
  const [selected, setSelected] = useState(0);
  const current = remnants[selected] ?? remnants[0]!;
  useEffect(() => setSelected(0), [resetKey]);

  return (
    <div className={`scene remnants-scene ${playing ? "" : "is-paused"}`}>
      <div className="scene-heading">
        <p className="slide-kicker">05 — ما الذي يبقى؟</p>
        <h2 className="slide-title">بقايا النجوم</h2>
      </div>
      <div className={`remnant-display remnant-${current.id}`} key={current.id}>
        <div className="remnant-model">
          <img src={nebulaAsset.url} alt="سحابة غازية كونية" />
          <div className="remnant-core" />
          <div className="remnant-ring" />
          <div className="remnant-jet jet-a" />
          <div className="remnant-jet jet-b" />
        </div>
        <div className="definition-card"><span className="slide-kicker">ما هي بقايا النجم؟</span><p>هي ما يتبقى من النجم بعد نفاد وقوده النووي: قزم أبيض أو نجم نيوتروني أو ثقب أسود، مع غلاف غازي يتناثر في الفضاء.</p></div>
        {showLabels && <div className="remnant-copy"><span className="slide-kicker">{current.english}</span><h3 className="slide-subtitle">{current.title}</h3><p className="slide-body">{current.fact}</p><span className="data-chip slide-chrome">{current.detail}</span></div>}
      </div>
      <div className="remnant-selector" aria-label="اختر نوع بقايا النجم">
        {remnants.map((item, index) => <button key={item.id} onClick={() => setSelected(index)} className={selected === index ? "is-active" : ""}><span className={`mini-remnant mini-${item.id}`} /><span className="slide-chrome">{item.title}</span></button>)}
      </div>
    </div>
  );
}