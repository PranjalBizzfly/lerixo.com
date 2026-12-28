// The 3D scene in a page's header. It plays on its own and can be dragged round with a mouse or finger.
// Which model a page gets is decided in sceneFor.ts. Until the WebGL chunk has loaded, or without WebGL,
// the page's icon is shown instead.
import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Pause, Play } from 'lucide-react';
import { cn } from '../../lib/cn';
import { sceneFor } from './sceneFor';
import type { SceneHandle } from './engine';
import './scene3d.css';

const STORE = 'wt-scene-paused';
/** The visitor's own choice wins; otherwise follow the reduced-motion setting. */
const startsPlaying = () => {
  try {
    const saved = localStorage.getItem(STORE);
    if (saved) return saved === '0';
  } catch { /* storage blocked: use the system setting */ }
  return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
};

export function PageScene({ path, className, size = 'hero' }: { path?: string; className?: string; size?: 'hero' | 'doc' | 'mini' }) {
  const { pathname } = useLocation();
  const { model, icon: Icon, seed } = sceneFor(path ?? pathname);
  const host = useRef<HTMLDivElement>(null);
  const handle = useRef<SceneHandle | null>(null);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    let gone = false, seen = false, inView = false;
    const play = startsPlaying();
    setPlaying(play);
    const start = async () => {
      try {
        const { mountScene } = await import('./engine');
        const svg = el.querySelector('.s3-icon svg')?.outerHTML;
        if (gone || !svg) return;
        handle.current = mountScene({ host: el, model, iconSvg: svg, seed, playing: play });
        handle.current.setVisible(inView); // it may have been scrolled away while loading
      } catch { /* no WebGL, or the chunk failed to load: the icon stays */ }
    };
    const io = new IntersectionObserver(([e]) => {
      inView = e.isIntersecting;
      if (e.isIntersecting && !seen) { seen = true; void start(); }
      handle.current?.setVisible(e.isIntersecting);
    }, { rootMargin: '120px' });
    io.observe(el);
    return () => { gone = true; io.disconnect(); handle.current?.dispose(); handle.current = null; delete el.dataset.ready; };
  }, [model, seed]);

  const toggle = () => {
    const next = !playing;
    setPlaying(next);
    handle.current?.setPlaying(next);
    try { localStorage.setItem(STORE, next ? '0' : '1'); } catch { /* choice lasts for this page only */ }
  };

  return (
    <div ref={host} className={cn('s3', `s3-${size}`, className)} data-scene={model}>
      <span className="s3-icon" aria-hidden><Icon /></span>
      {size !== 'mini' && (
        <button type="button" onClick={toggle} className="s3-toggle" aria-label={playing ? 'Pause animation' : 'Play animation'} title={playing ? 'Pause animation' : 'Play animation'}>
          {playing ? <Pause aria-hidden /> : <Play aria-hidden />}
        </button>
      )}
    </div>
  );
}
