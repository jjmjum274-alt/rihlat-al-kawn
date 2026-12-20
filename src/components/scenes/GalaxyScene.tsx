import { Suspense, useCallback, useEffect, useRef, useState } from "react";
import { Canvas, useFrame, useLoader } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import { DoubleSide, SRGBColorSpace, TextureLoader, type Mesh } from "three";
import spiralAsset from "../../assets/spiral-galaxy.webp.asset.json";
import ellipticalAsset from "../../assets/elliptical-galaxy.webp.asset.json";
import irregularAsset from "../../assets/irregular-galaxy.webp.asset.json";
import type { SceneProps } from "./types";

const galaxyTypes = [
  { id: "spiral", title: "المجرة الحلزونية", english: "Spiral Galaxy", image: spiralAsset.url, fact: "قرص دوّار من النجوم والغاز والغبار له أذرع حلزونية ونواة منتفخة، وتتكوّن فيها نجوم جديدة باستمرار. درب التبانة والمرأة المسلسلة من هذا النوع." },
  { id: "elliptical", title: "المجرة الإهليلجية", english: "Elliptical Galaxy", image: ellipticalAsset.url, fact: "كتلة بيضاوية ملساء من نجوم قديمة في الغالب، قليلة الغاز والغبار، ولذلك يقل فيها تكوّن النجوم الجديدة." },
  { id: "irregular", title: "المجرة غير المنتظمة", english: "Irregular Galaxy", image: irregularAsset.url, fact: "مجرة بلا شكل محدد، غالبًا أصغر حجمًا وغنية بالغاز، وتنشط فيها مناطق تكوّن النجوم. من أمثلتها سحابتا ماجلان." },
];

function GalaxyPlane({ image, playing, onReady }: { image: string; playing: boolean; onReady: () => void }) {
  const mesh = useRef<Mesh>(null);
  const reportedReady = useRef(false);
  const texture = useLoader(TextureLoader, image);
  texture.colorSpace = SRGBColorSpace;
  useFrame((_, delta) => {
    if (playing && mesh.current) mesh.current.rotation.z += Math.min(delta, 0.05) * 0.02;
    if (!reportedReady.current) {
      reportedReady.current = true;
      onReady();
    }
  });
  return <mesh ref={mesh}><planeGeometry args={[7.2, 7.2]} /><meshBasicMaterial map={texture} side={DoubleSide} toneMapped={false} /></mesh>;
}

export function GalaxyScene({ playing, resetKey, showLabels }: SceneProps) {
  const [selected, setSelected] = useState(0);
  const [ready, setReady] = useState(false);
  const current = galaxyTypes[selected] ?? galaxyTypes[0]!;
  const handleReady = useCallback(() => setReady(true), []);
  useEffect(() => { setSelected(0); setReady(false); }, [resetKey]);

  return (
    <div className="scene galaxy-scene">
      <div className="scene-heading">
        <p className="slide-kicker">06 — أشكال الكون</p>
        <h2 className="slide-title">أنواع المجرات</h2>
      </div>
      <div className="galaxy-viewer" data-scene-ready={ready ? "true" : undefined}>
        <Canvas key={`${current.id}-${resetKey}`} camera={{ position: [0, 0, 8], fov: 48 }} dpr={[1, 1.5]}>
          <color attach="background" args={["#02030a"]} />
          <Suspense fallback={null}><GalaxyPlane image={current.image} playing={playing} onReady={handleReady} /></Suspense>
          <OrbitControls enablePan={false} minDistance={4.6} maxDistance={11} rotateSpeed={0.65} zoomSpeed={0.75} />
        </Canvas>
        {!ready && <div className="viewer-loading slide-body">جارٍ تجهيز المجرة…</div>}
        <div className="viewer-hint slide-chrome">اسحب للتدوير • عجلة الفأرة للتقريب</div>
      </div>
      <div className="definition-card"><span className="slide-kicker">ما هي المجرة؟</span><p>المجرة تجمع هائل من النجوم والغاز والغبار والمادة المظلمة، تربطها معًا الجاذبية. ويضم الكون عددًا هائلًا من المجرات.</p></div>
      {showLabels && <div className="galaxy-copy" key={current.id}><span className="slide-kicker">{current.english}</span><h3 className="slide-subtitle">{current.title}</h3><p className="slide-body definition-text">{current.fact}</p></div>}
      <div className="galaxy-selector" aria-label="اختيار نوع المجرة">
        {galaxyTypes.map((type, index) => <button key={type.id} className={selected === index ? "is-active" : ""} onClick={() => { setSelected(index); setReady(false); }}><img src={type.image} alt="" /><span className="slide-chrome">{type.title}</span></button>)}
      </div>
    </div>
  );
}