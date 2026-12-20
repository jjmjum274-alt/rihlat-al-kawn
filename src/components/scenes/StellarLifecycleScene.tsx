import { useEffect, useState } from "react";
import nebulaAsset from "../../assets/cosmic-nebula.webp.asset.json";
import type { SceneProps } from "./types";

type MassPath = "sun" | "massive";
interface StarStage { title: string; english: string; fact: string; visual: string }

const beginning: StarStage[] = [
  { title: "السديم", english: "Nebula", fact: "السديم سحابة هائلة من الغاز، أغلبه هيدروجين، والغبار الكوني. هو مهد النجوم، إذ تنهار أجزاؤه الكثيفة بفعل جاذبيتها فتولد نجوم جديدة.", visual: "nebula" },
  { title: "النجم الأولي", english: "Protostar", fact: "النجم الأولي كتلة غازية تتقلص بفعل الجاذبية فتسخن وترتفع حرارتها وضغطها، ولم يبدأ بعد اندماج الهيدروجين في مركزها.", visual: "protostar" },
  { title: "النسق الأساسي", english: "Main Sequence", fact: "أطول مراحل حياة النجم، يندمج فيها الهيدروجين إلى هيليوم في المركز، ويتوازن ضغط الإشعاع إلى الخارج مع الجاذبية إلى الداخل. الشمس في منتصف هذه المرحلة.", visual: "main" },
];

const endings: Record<MassPath, StarStage[]> = {
  sun: [
    { title: "العملاق الأحمر", english: "Red Giant", fact: "حين ينفد هيدروجين المركز يتمدد الغلاف الخارجي ويبرد، فيصير النجم أكبر حجمًا بكثير وأحمر اللون، ويشتعل الهيدروجين في طبقة حول النواة.", visual: "red-giant" },
    { title: "السديم الكوكبي", english: "Planetary Nebula", fact: "غلاف غازي مضيء يقذفه نجم متوسط الكتلة في نهاية حياته. سُمّي كوكبيًا لشكله المستدير في المناظير القديمة، ولا علاقة له بالكواكب.", visual: "planetary" },
    { title: "القزم الأبيض", english: "White Dwarf", fact: "نواة النجم المتبقية بعد انتهاء الاندماج، بحجم يقارب الأرض وكتلة قد تصل إلى كتلة الشمس، وتبرد ببطء على مدى مليارات السنين.", visual: "white-dwarf" },
  ],
  massive: [
    { title: "العملاق الأحمر الأعظم", english: "Red Supergiant", fact: "نجم هائل الكتلة ينتفخ في آخر حياته، ويصنع في داخله عناصر أثقل مثل الكربون والأكسجين وصولًا إلى الحديد.", visual: "red-giant" },
    { title: "المستعر الأعظم", english: "Supernova", fact: "انفجار هائل يحدث حين ينهار قلب النجم الضخم بعد توقف الاندماج، فتُقذف طبقاته الخارجية ويلمع لفترة قصيرة بقدر مجرة كاملة.", visual: "supernova" },
    { title: "النجم النيوتروني", english: "Neutron Star", fact: "بقايا شديدة الكثافة بقطر نحو 20 كيلومترًا، أغلبها نيوترونات. إذا دار بسرعة وأطلق حزم إشعاع منتظمة سُمّي نجمًا نابضًا (بولسار).", visual: "neutron" },
    { title: "الثقب الأسود", english: "Black Hole", fact: "منطقة جاذبيتها قوية جدًا فلا يفلت منها شيء، حتى الضوء، بعد أفق الحدث. يتكون من انهيار نجم فائق الكتلة، ونرى أثره في المادة المحيطة به.", visual: "black-hole" },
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
          <p className="slide-body definition-text">{current.fact}</p>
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