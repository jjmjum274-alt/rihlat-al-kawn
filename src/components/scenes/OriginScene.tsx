import { useEffect, useState } from "react";
import nebulaAsset from "../../assets/cosmic-nebula.webp.asset.json";
import spiralAsset from "../../assets/spiral-galaxy.webp.asset.json";
import type { SceneProps } from "./types";

const stages = [
  { time: "قبل 13.8 مليار سنة", title: "البداية", subtitle: "حالة شديدة الكثافة والحرارة", english: "The Big Bang", definition: "نظرية الانفجار العظيم: بدأ الكون قبل نحو 13.8 مليار سنة من حالة شديدة الكثافة والحرارة، ثم أخذ الفضاء نفسه يتمدد ويبرد. وهو ليس انفجارًا داخل مكان، بل تمدد للمكان والزمان معًا." },
  { time: "أجزاء من الثانية", title: "الانفجار العظيم", subtitle: "تمدد سريع للفضاء", english: "Rapid Expansion", definition: "التضخم الكوني فرضية علمية تقول إن الفضاء تضخم بسرعة هائلة في جزء ضئيل جدًا من الثانية الأولى، وهذا يفسر تجانس الكون واتساعه الكبير." },
  { time: "الدقائق الأولى", title: "المادة الأولية", subtitle: "تتشكل الجسيمات والنوى الخفيفة", english: "First Matter", definition: "في الدقائق الأولى برد الكون بما يكفي لتتحد البروتونات والنيوترونات وتتكون نوى خفيفة، أغلبها هيدروجين وهيليوم، وتسمى هذه العملية التخليق النووي البدائي." },
  { time: "380 ألف سنة", title: "إشعاع الخلفية", subtitle: "يصبح الكون شفافًا للضوء", english: "Cosmic Microwave Background", definition: "بعد نحو 380 ألف سنة اتحدت الإلكترونات مع النوى لتكوّن ذرات متعادلة، فصار الكون شفافًا للضوء. ذلك الضوء القديم ما زال يصلنا اليوم ويسمى إشعاع الخلفية الكونية الميكروي." },
  { time: "مئات الملايين من السنين", title: "النجوم الأولى", subtitle: "تجمعت المادة بفعل الجاذبية", english: "First Stars", definition: "انهارت سحب الغاز تحت تأثير الجاذبية فتشكلت أولى النجوم، فأضاءت الكون وبدأت تصنع عناصر أثقل من الهيدروجين والهيليوم عبر الاندماج النووي." },
  { time: "اليوم", title: "المجرات والعناقيد", subtitle: "شبكة كونية واسعة ما زالت تتمدد", english: "The Cosmic Web", definition: "تجمعت النجوم والغاز والمادة المظلمة في مجرات، وتجمعت المجرات في عناقيد، فتكونت شبكة كونية من خيوط وفراغات واسعة ما زالت تتمدد حتى اليوم." },
];

const particles = Array.from({ length: 42 }, (_, index) => {
  const angle = index * 2.39996;
  const radius = 80 + (index % 9) * 34;
  return {
    x: 500 + Math.cos(angle) * radius,
    y: 340 + Math.sin(angle) * radius * 0.65,
    size: 2 + (index % 4),
  };
});

export function OriginScene({ playing, resetKey, showLabels }: SceneProps) {
  const [stage, setStage] = useState(0);

  useEffect(() => setStage(0), [resetKey]);
  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => {
      setStage((current) => (current >= stages.length - 1 ? 0 : current + 1));
    }, 8000);
    return () => window.clearInterval(timer);
  }, [playing]);

  const current = stages[stage] ?? stages[0]!;

  return (
    <div className={`scene origin-scene origin-stage-${stage}`}>
      <img className="scene-backdrop origin-nebula" src={nebulaAsset.url} alt="خلفية سديم كوني" />
      <div className="scene-heading">
        <p className="slide-kicker">01 — البداية</p>
        <h2 className="slide-title">نشأة الكون</h2>
      </div>
      <div className="origin-visual" aria-label={`مرحلة ${current.title}`}>
        <svg viewBox="0 0 1000 680" role="img" aria-label="محاكاة مراحل نشأة الكون">
          <defs>
            <radialGradient id="bang-core">
              <stop offset="0%" stopColor="var(--cosmic-white)" />
              <stop offset="24%" stopColor="var(--cosmic-gold)" />
              <stop offset="58%" stopColor="var(--cosmic-orange)" />
              <stop offset="100%" stopColor="var(--primary)" stopOpacity="0" />
            </radialGradient>
            <filter id="soft-glow"><feGaussianBlur stdDeviation="10" /></filter>
          </defs>
          <g className="origin-rings">
            {[90, 160, 240, 320].map((radius) => (
              <circle key={radius} cx="500" cy="340" r={radius} fill="none" stroke="var(--primary)" strokeOpacity="0.22" strokeWidth="2" />
            ))}
          </g>
          <circle className="bang-aura" cx="500" cy="340" r="250" fill="url(#bang-core)" filter="url(#soft-glow)" />
          <circle className="bang-core" cx="500" cy="340" r="34" fill="url(#bang-core)" />
          <g className="origin-particles">
            {particles.map((particle, index) => (
              <circle key={index} cx={particle.x} cy={particle.y} r={particle.size} fill={index % 3 === 0 ? "var(--accent)" : "var(--primary)"} />
            ))}
          </g>
          <g className="origin-stars">
            {particles.slice(0, 16).map((particle, index) => (
              <g key={index} transform={`translate(${particle.x} ${particle.y})`}>
                <circle r={8 + (index % 4) * 3} fill="url(#bang-core)" />
                <path d="M-22 0H22M0-22V22" stroke="var(--cosmic-white)" strokeOpacity="0.55" />
              </g>
            ))}
          </g>
        </svg>
        <div className="origin-galaxies" aria-hidden="true">
          <img src={spiralAsset.url} alt="" />
          <img src={spiralAsset.url} alt="" />
          <img src={spiralAsset.url} alt="" />
        </div>
      </div>
      {showLabels && (
        <div className="origin-caption" key={stage}>
          <span className="slide-kicker">{current.time}</span>
          <h3 className="slide-subtitle">{current.title}</h3>
          <p className="slide-body">{current.subtitle}</p>
          <p className="slide-body definition-text">{current.definition}</p>
          <span className="slide-caption english-label">{current.english}</span>
        </div>
      )}
      <div className="origin-timeline" aria-label="الخط الزمني لنشأة الكون">
        {stages.map((item, index) => (
          <button key={item.title} className={index === stage ? "timeline-step is-active" : "timeline-step"} onClick={() => setStage(index)} aria-label={`عرض مرحلة ${item.title}`}>
            <span className="timeline-dot" />
            <span className="slide-chrome">{item.title}</span>
          </button>
        ))}
      </div>
    </div>
  );
}