import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, CircleHelp, Expand, LayoutGrid, Maximize2, Minimize2, NotebookText, Orbit, Pause, Play, RotateCcw, Tags, X, ZoomIn, ZoomOut } from "lucide-react";
import { slides } from "../lib/slides";
import nebulaAsset from "../assets/cosmic-nebula.webp.asset.json";
import spiralAsset from "../assets/spiral-galaxy.webp.asset.json";
import { SlideLayout } from "./presentation/SlideLayout";
import { CoverScene } from "./scenes/CoverScene";
import { OriginScene } from "./scenes/OriginScene";
import { ExpansionScene } from "./scenes/ExpansionScene";
import { HubbleScene } from "./scenes/HubbleScene";
import { StellarLifecycleScene } from "./scenes/StellarLifecycleScene";
import { RemnantsScene } from "./scenes/RemnantsScene";
import { GalaxyScene } from "./scenes/GalaxyScene";
import { MilkyWayScene } from "./scenes/MilkyWayScene";

interface CosmicPresentationProps {
  slide: number;
  onSlideChange: (slide: number) => void;
}

export function CosmicPresentation({ slide, onSlideChange }: CosmicPresentationProps) {
  const activeIndex = Math.min(Math.max(slide - 1, 0), slides.length - 1);
  const activeSlide = slides[activeIndex] ?? slides[0]!;
  const [playing, setPlaying] = useState(true);
  const [showLabels, setShowLabels] = useState(true);
  const [zoom, setZoom] = useState(1);
  const [resetKey, setResetKey] = useState(0);
  const [gridOpen, setGridOpen] = useState(false);
  const [notesOpen, setNotesOpen] = useState(false);
  const [helpOpen, setHelpOpen] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [chromeVisible, setChromeVisible] = useState(true);
  const touchStart = useRef<number | null>(null);

  const goTo = useCallback((index: number) => {
    const next = Math.min(Math.max(index, 0), slides.length - 1);
    onSlideChange(next + 1);
    setGridOpen(false);
    setZoom(1);
  }, [onSlideChange]);

  const toggleFullscreen = useCallback(async () => {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else await document.documentElement.requestFullscreen();
    } catch {
      setIsFullscreen((value) => !value);
    }
  }, []);

  useEffect(() => {
    const onFullscreen = () => { setIsFullscreen(Boolean(document.fullscreenElement)); setChromeVisible(true); };
    document.addEventListener("fullscreenchange", onFullscreen);
    return () => document.removeEventListener("fullscreenchange", onFullscreen);
  }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setPlaying(false);
  }, []);

  useEffect(() => {
    document.title = `${activeIndex + 1}/${slides.length} — ${activeSlide.title}`;
  }, [activeIndex, activeSlide.title]);

  useEffect(() => {
    if (!isFullscreen || !chromeVisible) return;
    const timer = window.setTimeout(() => setChromeVisible(false), 3600);
    return () => window.clearTimeout(timer);
  }, [isFullscreen, chromeVisible, activeIndex]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement;
      if (target.closest("input, textarea, select, button")) return;
      if (event.key === "ArrowRight" || event.key === "PageDown" || event.key === " ") { event.preventDefault(); goTo(activeIndex + 1); }
      if (event.key === "ArrowLeft" || event.key === "PageUp") { event.preventDefault(); goTo(activeIndex - 1); }
      if (event.key.toLowerCase() === "f") void toggleFullscreen();
      if (event.key.toLowerCase() === "g") setGridOpen((value) => !value);
      if (event.key.toLowerCase() === "h") setHelpOpen((value) => !value);
      if (event.key.toLowerCase() === "l") setShowLabels((value) => !value);
      if (event.key.toLowerCase() === "p") setPlaying((value) => !value);
      if (event.key.toLowerCase() === "r") setResetKey((value) => value + 1);
      if (event.key === "Escape") { setGridOpen(false); setNotesOpen(false); setHelpOpen(false); }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeIndex, goTo, toggleFullscreen]);

  const sceneProps = { playing, resetKey, showLabels };
  const scene = (() => {
    switch (activeSlide.id) {
      case "cover": return <CoverScene {...sceneProps} onNext={() => goTo(1)} />;
      case "origin": return <OriginScene {...sceneProps} />;
      case "expansion": return <ExpansionScene {...sceneProps} />;
      case "hubble": return <HubbleScene {...sceneProps} />;
      case "lifecycle": return <StellarLifecycleScene {...sceneProps} />;
      case "remnants": return <RemnantsScene {...sceneProps} />;
      case "galaxies": return <GalaxyScene {...sceneProps} />;
      case "milky-way": return <MilkyWayScene {...sceneProps} />;
    }
  })();

  return (
    <main className={`cosmic-app ${isFullscreen ? "is-presenting" : ""} ${chromeVisible ? "chrome-visible" : ""}`} onPointerMove={() => { if (isFullscreen) setChromeVisible(true); }}>
      <header className="presentation-topbar">
        <div className="brand-lockup"><span className="brand-symbol"><Orbit aria-hidden="true" /></span><div><strong>رحلة الكون</strong><span>مختبر بصري للفضاء</span></div></div>
        <div className="topbar-status"><span className="status-dot" /><span>{activeSlide.kicker}</span><b>{String(activeIndex + 1).padStart(2, "0")} / {String(slides.length).padStart(2, "0")}</b></div>
        <div className="topbar-actions">
          <button className={gridOpen ? "icon-button is-active" : "icon-button"} onClick={() => setGridOpen((value) => !value)} aria-label="عرض جميع المشاهد" title="جميع المشاهد (G)"><LayoutGrid /></button>
          <button className={helpOpen ? "icon-button is-active" : "icon-button"} onClick={() => setHelpOpen((value) => !value)} aria-label="دليل التحكم" title="دليل التحكم (H)"><CircleHelp /></button>
          <button className={notesOpen ? "icon-button is-active" : "icon-button"} onClick={() => setNotesOpen((value) => !value)} aria-label="ملاحظات المقدم" title="ملاحظات المقدم"><NotebookText /></button>
          <button className="present-button" onClick={() => void toggleFullscreen()}><Expand aria-hidden="true" /><span>بدء العرض</span></button>
        </div>
      </header>

      <section className="presentation-stage" aria-label={activeSlide.title}>
        {gridOpen ? (
          <div className="slide-grid" aria-label="جميع مشاهد العرض">
            {slides.map((item, index) => <button key={item.id} className={index === activeIndex ? "grid-card is-active" : "grid-card"} onClick={() => goTo(index)} aria-label={`فتح مشهد ${item.title}`}><div className="grid-card-visual"><img src={index === 0 || item.id === "origin" ? nebulaAsset.url : spiralAsset.url} alt="" /><span>{String(index + 1).padStart(2, "0")}</span></div><div><small>{item.kicker}</small><strong>{item.title}</strong><p>{item.description}</p></div></button>)}
          </div>
        ) : (
          <div className="slide-canvas" data-testid="slide-canvas" onTouchStart={(event) => { touchStart.current = event.changedTouches[0]?.clientX ?? null; }} onTouchEnd={(event) => { const end = event.changedTouches[0]?.clientX; if (touchStart.current !== null && end !== undefined) { const distance = end - touchStart.current; if (distance < -55) goTo(activeIndex + 1); if (distance > 55) goTo(activeIndex - 1); } touchStart.current = null; }}>
            <div className="slide-transition" key={activeSlide.id}><SlideLayout zoom={zoom}>{scene}</SlideLayout></div>
          </div>
        )}
      </section>

      {notesOpen && <aside className="notes-panel"><div><span className="slide-kicker">ملاحظات المقدم</span><button className="icon-button" onClick={() => setNotesOpen(false)} aria-label="إغلاق الملاحظات"><X /></button></div><p>{activeSlide.notes}</p></aside>}
      {helpOpen && <aside className="help-panel" aria-label="اختصارات لوحة المفاتيح"><div className="help-header"><div><span className="slide-kicker">دليل المدرس</span><h2>تحكم سريع أثناء الشرح</h2></div><button className="icon-button" onClick={() => setHelpOpen(false)} aria-label="إغلاق دليل التحكم"><X /></button></div><div className="shortcut-grid"><span>المشهد التالي<kbd>→</kbd></span><span>المشهد السابق<kbd>←</kbd></span><span>تشغيل أو إيقاف الحركة<kbd>P</kbd></span><span>ملء الشاشة<kbd>F</kbd></span><span>إظهار التسميات أو إخفاؤها<kbd>L</kbd></span><span>إعادة المشهد<kbd>R</kbd></span><span>جميع المشاهد<kbd>G</kbd></span><span>هذا الدليل<kbd>H</kbd></span></div><p>على شاشة اللمس: اسحب لليسار للتالي ولليمين للسابق.</p></aside>}

      <footer className="presentation-controls">
        <div className="scene-progress">{slides.map((item, index) => <button key={item.id} className={index === activeIndex ? "is-active" : ""} onClick={() => goTo(index)} aria-label={`الانتقال إلى ${item.title}`} />)}</div>
        <div className="controls-row">
          <div className="control-group navigation-controls"><button className="control-button" onClick={() => goTo(activeIndex - 1)} disabled={activeIndex === 0}><ChevronRight /><span>السابق</span></button><button className={playing ? "play-button is-playing" : "play-button"} onClick={() => setPlaying((value) => !value)} aria-label={playing ? "إيقاف الحركة" : "تشغيل الحركة"}>{playing ? <Pause /> : <Play />}<span>{playing ? "إيقاف" : "تشغيل"}</span></button><button className="control-button" onClick={() => goTo(activeIndex + 1)} disabled={activeIndex === slides.length - 1}><span>التالي</span><ChevronLeft /></button></div>
          <div className="current-scene-label"><small>{activeSlide.englishTitle}</small><strong>{activeSlide.title}</strong></div>
          <div className="control-group tool-controls"><button className="icon-button" onClick={() => setResetKey((value) => value + 1)} aria-label="إعادة المشهد" title="إعادة المشهد (R)"><RotateCcw /></button><span className="control-separator" /><button className="icon-button" onClick={() => setZoom((value) => Math.max(0.75, value - 0.15))} aria-label="تصغير المشهد" title="تصغير"><ZoomOut /></button><span className="zoom-value" dir="ltr">{Math.round(zoom * 100)}%</span><button className="icon-button" onClick={() => setZoom((value) => Math.min(1.6, value + 0.15))} aria-label="تكبير المشهد" title="تكبير"><ZoomIn /></button><span className="control-separator" /><button className={showLabels ? "icon-button is-active" : "icon-button"} onClick={() => setShowLabels((value) => !value)} aria-label={showLabels ? "إخفاء التسميات" : "إظهار التسميات"} title="التسميات (L)"><Tags /></button><button className="icon-button" onClick={() => void toggleFullscreen()} aria-label={isFullscreen ? "الخروج من ملء الشاشة" : "ملء الشاشة"} title="ملء الشاشة (F)">{isFullscreen ? <Minimize2 /> : <Maximize2 />}</button></div>
        </div>
      </footer>
      {isFullscreen && !chromeVisible && <button className="reveal-chrome" onClick={() => setChromeVisible(true)}>إظهار أدوات التحكم</button>}
    </main>
  );
}
