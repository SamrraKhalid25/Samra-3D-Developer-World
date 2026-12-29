import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { World } from './scene/World';
import { Hud } from './components/Hud';
import { STAGES } from './data/content';
import { smoothstep, worldState } from './lib/state';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeStage, setActiveStage] = useState(0);
  const stageRef = useRef(0);
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    worldState.reducedMotion = mq.matches;
    worldState.isMobile = window.innerWidth < 768;
    const onResize = () => { worldState.isMobile = window.innerWidth < 768; };
    const onMotion = (e: MediaQueryListEvent) => { worldState.reducedMotion = e.matches; };
    window.addEventListener('resize', onResize, { passive: true });
    mq.addEventListener('change', onMotion);

    if (!worldState.reducedMotion) {
      const onPointer = (e: PointerEvent) => {
        worldState.pointer.tx = (e.clientX / window.innerWidth - 0.5) * 2;
        worldState.pointer.ty = (e.clientY / window.innerHeight - 0.5) * 2;
      };
      window.addEventListener('pointermove', onPointer, { passive: true });
    }

    gsap.ticker.lagSmoothing(0);

    // Inertial smooth scroll driven by the same GSAP ticker as the camera/HUD.
    let lenis: Lenis | null = null;
    const tickLenis = (time: number) => lenis?.raf(time * 1000);
    if (!worldState.reducedMotion) {
      lenis = new Lenis({
        lerp: 0.085,
        wheelMultiplier: 0.95,
        smoothWheel: true,
        syncTouch: false,
        autoRaf: false,
      });
      lenisRef.current = lenis;
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add(tickLenis);
    }

    const { cam, layers } = worldState;

    const tl = gsap.timeline({
      defaults: { ease: 'none' },
      scrollTrigger: {
        trigger: trackRef.current,
        start: 'top top',
        end: 'bottom bottom',
        scrub: true,
      },
    });

    // 00 → 14% : digital void, portal emerges
    tl.to(cam, { x: 0.6, y: 2.35, z: 8.2, tx: 0.5, ty: 2.3, fov: 54, fog: 0.032, roll: -0.012, studioLight: 0.25, duration: 14, ease: 'power1.inOut' }, 0)
      .to(layers, { portal: 0.85, voidGlyphs: 0.9, cityShift: -0.3, cityLift: 0.15, duration: 14 }, 0)
    // 14 → 30% : dramatic fly-through the portal into the studio
      .to(cam, { x: -1.5, y: 2.25, z: 5.1, tx: 0.25, ty: 1.75, tz: -2.6, fov: 50, fog: 0.018, roll: 0.022, studioLight: 1, duration: 16, ease: 'power3.inOut' }, 14)
      .to(layers, { portal: 0, voidGlyphs: 0.12, roomLight: 1, monitorLight: 0.75, cityShift: -0.65, cityLift: 0.3, vignette: 0.68, duration: 16 }, 14)
    // 30 → 46% : ABOUT — window-side angle with dedicated holo projection
      .to(cam, { x: -3.4, y: 2.05, z: 2.65, tx: -1.9, ty: 2.3, tz: -3.8, fov: 50, roll: -0.01, duration: 16, ease: 'sine.inOut' }, 30)
      .to(layers, { aboutHolo: 0.9, scrim: 0.48, vignette: 0.78, monitorLight: 0.5, cityShift: -0.9, duration: 14 }, 30)
    // 46 → 62% : SKILLS — swoop onto dual monitors + 16-node constellation
      .to(cam, { x: 0.2, y: 1.76, z: 1.15, tx: 0.05, ty: 1.72, tz: -2.6, fov: 44, roll: 0.008, duration: 16, ease: 'power2.inOut' }, 46)
      .to(layers, { aboutHolo: 0, skillOrbs: 1, scrim: 0.38, vignette: 0.62, monitorLight: 1, duration: 14 }, 46)
    // 62 → 82% : PROJECTS — pull back into gallery then push in
      .to(cam, { x: 0.1, y: 2.05, z: 2.45, tx: 0.25, ty: 2.15, tz: -2.1, fov: 52, roll: -0.006, duration: 12, ease: 'power2.out' }, 62)
      .to(cam, { x: 0.35, y: 1.95, z: 1.35, tx: 0.35, ty: 2.0, tz: -2.1, fov: 47, roll: 0, duration: 8, ease: 'sine.inOut' }, 74)
      .to(layers, { skillOrbs: 0.25, glassPanels: 1, scrim: 0.64, vignette: 0.72, monitorLight: 0.8, duration: 14 }, 62)
    // 82 → 100% : CONTACT — cinematic zoom into main monitor terminal
      .to(cam, { x: 0.35, y: 1.68, z: -0.05, tx: 0.35, ty: 1.68, tz: -2.75, fov: 40, roll: 0, fog: 0.012, duration: 18, ease: 'power3.inOut' }, 82)
      .to(layers, { glassPanels: 0, skillOrbs: 0, terminalScreen: 1, endingFx: 1, scrim: 0.16, vignette: 0.72, monitorLight: 1, duration: 12 }, 84);

    // Drive HUD directly from the GSAP ticker — zero React re-renders while scrolling
    const panelRanges: [string, number, number][] = [
      ['.panel-intro', -0.02, 0.14],
      ['.panel-transition', 0.14, 0.30],
      ['.panel-about', 0.30, 0.46],
      ['.panel-skills', 0.46, 0.62],
      ['.panel-projects', 0.62, 0.82],
      ['.panel-contact', 0.825, 1.08],
    ];
    const panels = panelRanges.map(([sel, start, end]) => ({
      el: document.querySelector<HTMLElement>(sel),
      start, end,
    }));
    const depthValue = document.getElementById('depthValue');
    const depthFill = document.getElementById('depthFill');
    const depthZone = document.getElementById('depthZone');
    const progressBar = document.getElementById('progressBar');
    const scrollHint = document.getElementById('scrollHint');

    const syncDom = () => {
      const p = tl.progress();
      worldState.progress = p;
      const scrim = document.getElementById('appScrim');
      const vig = document.getElementById('appVignette');
      if (scrim) scrim.style.opacity = layers.scrim.toFixed(2);
      if (vig) vig.style.opacity = layers.vignette.toFixed(2);

      panels.forEach(({ el, start, end }) => {
        if (!el) return;
        const a = smoothstep(start - 0.028, start + 0.028, p) * (1 - smoothstep(end - 0.028, end + 0.028, p));
        el.style.opacity = a.toFixed(3);
        el.style.transform = `translate3d(0, ${((1 - a) * 18).toFixed(1)}px, 0)`;
        el.style.visibility = a < 0.01 ? 'hidden' : 'visible';
        el.style.pointerEvents = a > 0.5 ? 'auto' : 'none';
      });

      const pct = `${String(Math.round(p * 100)).padStart(2, '0')}%`;
      if (depthValue) depthValue.textContent = pct;
      if (depthFill) depthFill.style.height = pct;
      if (progressBar) progressBar.style.width = `${p * 100}%`;
      if (scrollHint) scrollHint.style.opacity = String(1 - smoothstep(0.01, 0.08, p));

      let idx = 0;
      for (let i = 0; i < STAGES.length; i++) {
        if (p >= STAGES[i].mid - 0.11) idx = i;
      }
      if (idx !== stageRef.current) {
        stageRef.current = idx;
        if (depthZone) depthZone.textContent = STAGES[idx].zone;
        setActiveStage(idx);
      }
    };
    gsap.ticker.add(syncDom);
    syncDom();

    return () => {
      gsap.ticker.remove(syncDom);
      if (lenis) {
        gsap.ticker.remove(tickLenis);
        lenis.destroy();
        lenisRef.current = null;
      }
      tl.scrollTrigger?.kill();
      tl.kill();
      window.removeEventListener('resize', onResize);
      mq.removeEventListener('change', onMotion);
    };
  }, []);

  const scrollToProgress = useCallback((p: number) => {
    const top = p * (document.documentElement.scrollHeight - window.innerHeight);
    if (lenisRef.current) {
      lenisRef.current.scrollTo(top, { duration: 1.35 });
    } else {
      window.scrollTo({ top, behavior: worldState.reducedMotion ? 'auto' : 'smooth' });
    }
  }, []);

  const jump = useCallback((stage: number) => {
    scrollToProgress(STAGES[stage]?.mid ?? 0);
  }, [scrollToProgress]);

  const restart = useCallback(() => {
    scrollToProgress(0);
  }, [scrollToProgress]);

  return (
    <div ref={trackRef} className="relative w-full" style={{ height: '600vh' }}>
      <div className="fixed inset-0 overflow-hidden bg-void">
        <World />
        <div id="appScrim" className="content-scrim" aria-hidden="true" />
        <div id="appVignette" className="vignette" aria-hidden="true" />
        <div className="scanlines" aria-hidden="true" />
        <Hud
          activeStage={activeStage}
          onJump={jump}
          onRestart={restart}
          reducedMotion={worldState.reducedMotion}
        />
      </div>
    </div>
  );
}
