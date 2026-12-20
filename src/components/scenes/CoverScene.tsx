import { ArrowLeft, Orbit } from "lucide-react";
import nebulaAsset from "../../assets/cosmic-nebula.webp.asset.json";
import spiralAsset from "../../assets/spiral-galaxy.webp.asset.json";
import type { SceneProps } from "./types";

export function CoverScene({ onNext }: SceneProps) {
  return (
    <div className="scene cover-scene">
      <img className="scene-backdrop" src={nebulaAsset.url} alt="سديم كوني بألوان زرقاء وبنفسجية" fetchPriority="high" width={1792} height={1008} />
      <div className="cover-vignette" />
      <img className="cover-galaxy" src={spiralAsset.url} alt="مجرة حلزونية مضيئة" width={1024} height={1024} />
      <div className="cover-copy">
        <div className="cover-mark"><Orbit aria-hidden="true" /><span>رحلة الكون</span></div>
        <p className="slide-kicker">عرض علمي بصري تفاعلي</p>
        <h1 className="slide-title-lg">من البداية<br />إلى ما لا نهاية</h1>
        <p className="slide-body-lg cover-lead">نشأة الكون، تمدده، وحياة النجوم والمجرات<br />في مشاهد حية أمام الصف.</p>
        <button className="primary-action slide-badge" onClick={onNext}>
          ابدأ الرحلة <ArrowLeft aria-hidden="true" />
        </button>
      </div>
      <div className="cover-index slide-chrome">13.8 مليار سنة من التطور الكوني</div>
    </div>
  );
}
