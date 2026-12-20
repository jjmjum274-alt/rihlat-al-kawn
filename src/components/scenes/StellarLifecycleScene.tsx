import { useEffect, useState } from "react";
import nebulaAsset from "../../assets/cosmic-nebula.webp.asset.json";
import type { SceneProps } from "./types";

type MassPath = "sun" | "massive";
interface StarStage { title: string; english: string; fact: string; visual: string }

const beginning: StarStage[] = [
  { title: "السديم", english: "Nebula", fact: "سحابة من الغاز والغبار تبدأ بالانهيار بفعل الجاذبية.", visual: "nebula" },
  { title: "النجم الأولي", english: "Protostar", fact: "يرتفع ضغط المركز وحرارته مع استمرار التقلص.", visual: "protostar" },
  { title: "النسق الأساسي", english: "Main Sequence", fact: "اندماج الهيدروجين إلى هيليوم يحافظ على توازن النجم.", visual: "main" },
];

const endings: Record<MassPath, StarStage[]> = {
  sun: [
    { title: "العملاق الأحمر", english: "Red Giant", fact: "يتمدد الغلاف الخارجي ويبرد بعد نفاد هيدروجين المركز.", visual: "red-giant" },
    { title: "السديم الكوكبي", english: "Planetary Nebula", fact: "يندثر الغلاف الخارجي تاركًا قشرة غازية مضيئة.", visual: "planetary" },
    { title: "القزم الأبيض", english: "White Dwarf", fact: "نواة ساخنة كثيفة تبرد ببطء عبر زمن طويل.", visual: "white-dwarf" },
  ],
  massive: [
    { title: "العملاق الأحمر الأعظم", english: "Red Supergiant", fact: "نجم هائل يصنع عناصر أثقل في طبقاته الداخلية.", visual: "red-giant" },
    { title: "المستعر الأعظم", english: "Supernova", fact: "ينهار المركز ويندفع الغلاف الخارجي في انفجار هائل.", visual: "supernova" },
    { title: "النجم النيوتروني", english: "Neutron Star", fact: "نواة فائقة الكثافة قد نراها منبضًا كمنارة كونية.", visual: "neutron" },
    { title: "الثقب الأسود", english: "Black Hole", fact: "إذا كانت الكتلة المتبقية كبيرة يستمر الانهيار الثقالي.", visual: "black-hole" },
  ],
};

export function StellarLifecycleScene({ playing, resetKey, showLabels }: SceneProps) {
  const [path, setPath] = useState<MassPath>("sun");
  const [stage, setStage] = useState(0);
  const stages = [...beginning, ...endings[path]];
  const current = stages[stage] ?? stages[0]!;

  useEffect(() => setStage(0), [resetKey, path]);
  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => setStage((value) => (value + 1) % stages.length), 8000);
    return () => window.clearInterval(timer);
  }, [playing, stages.length]);

  return (
    <div className={`scene lifecycle-scene ${playing ? "" : "is-paused"}`}>
      <div className="scene-heading lifecycle-heading">
        <p className="slide-kicker">04 — من سديم إلى بقايا</p>
        <h2 className="slide-title">دورة حياة النجوم</h2>
      </div>
      <div className="mass-selector" aria-label="اختيار كتلة النجم">
        <button className={path === "sun" ? "is-active" : ""} onClick={() => setPath("sun")}><span>نجم شبيه بالشمس</span><small>كتلة منخفضة إلى متوسطة</small></button>
        <button className={path === "massive" ? "is-active" : ""} onClick={() => setPath("massive")}><span>نجم فائق الكتلة</span><small>أكثر من 8 كتل شمسية</small></button>
      </div>
      <div className={`star-theater stage-${current.visual}`}>
        <img className="stellar-nebula" src={nebulaAsset.url} alt="سديم ولادة النجوم" />
        <div className="star-model" key={`${path}-${stage}`} aria-label={current.title}>
          <div className="star-corona" />
          <div className="star-surface" />
          <div className="pulsar-beam beam-one" />
          <div className="pulsar-beam beam-two" />
          <div className="accretion-disk" />
          <div className="black-hole-core" />
          <div className="supernova-shell" />
        </div>
        <div className="light-rays" />
      </div>
      <div className="definition-card"><span className="slide-kicker">ما هو النجم؟</span><p>النجم كرة ضخمة من الغاز الساخن المتوهج، أغلبه هيدروجين وهيليوم، تتماسك بفعل جاذبيتها وتنتج الضوء والحرارة من الاندماج النووي في مركزها.</p></div>
      {showLabels && (
        <div className="stage-caption" key={current.title}>
          <span className="slide-kicker">{current.english}</span>
          <h3 className="slide-subtitle">{current.title}</h3>
          <p className="slide-body">{current.fact}</p>
        </div>
      )}
      <div className="lifecycle-track" aria-label="مراحل تطور النجم">
        {stages.map((item, index) => (
          <button key={item.title} onClick={() => setStage(index)} className={index === stage ? "is-active" : ""} aria-label={`عرض مرحلة ${item.title}`}>
            <i /><span className="slide-chrome">{item.title}</span>
          </button>
        ))}
      </div>
      <div className="path-legend slide-chrome"><span className={path === "sun" ? "active" : ""}>عملاق أحمر ← سديم كوكبي ← قزم أبيض</span><span className={path === "massive" ? "active" : ""}>مستعر أعظم ← نجم نيوتروني أو ثقب أسود</span></div>
    </div>
  );
}