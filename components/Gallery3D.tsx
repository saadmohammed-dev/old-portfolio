'use client';
import type { ReactNode } from 'react';
import { memo, useCallback, useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import type { Project } from '@/lib/data';

type Props = { items: Project[]; lang: 'en' | 'ar'; labels: { live: string; code: string; prev: string; next: string; hint: string }; onSlow: () => void; force: boolean; header?: ReactNode };

// Curved project panels on a cylinder, driven by scroll progress (a ref, never React state).
// One canvas. Rendering only runs while the section is on screen and the target moved.
function Gallery3D({ items, lang, labels, onSlow, force, header }: Props) {
  const sec = useRef<HTMLDivElement>(null);
  const host = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const activeRef = useRef(0);
  const N = items.length;
  const STEP = 0.95;

  const goTo = useCallback((i: number) => {
    const s = sec.current; if (!s) return;
    const top = s.getBoundingClientRect().top + scrollY;
    const span = s.offsetHeight - innerHeight;
    scrollTo({ top: top + (Math.max(0, Math.min(N - 1, i)) / (N - 1)) * span, behavior: 'smooth' });
  }, [N]);

  useEffect(() => {
    const s = sec.current!, el = host.current!;
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 1.5));
    el.appendChild(renderer.domElement);
    renderer.domElement.style.cssText = 'width:100%;height:100%;display:block';
    const scene = new THREE.Scene();
    const cam = new THREE.PerspectiveCamera(40, 1, 0.1, 100);
    cam.position.set(0, 0, 0.0);
    const cssAcc = () => getComputedStyle(document.documentElement).getPropertyValue('--acc').trim() || '#f2a93b';
    const acc = new THREE.Color(cssAcc());

    const R = 6.4, H = 3.2, W = 5.12;           // 16:10 panel
    const ringG = new THREE.Group(); scene.add(ringG);
    const loader = new THREE.TextureLoader();
    const mats: THREE.MeshBasicMaterial[] = [];
    const frames: THREE.LineLoop[] = [];
    const ready = new Array(N).fill(false);
    const holders: THREE.Group[] = [];
    let need = true;
    items.forEach((p, i) => {
      const theta = W / R;
      // cylinder segment faces the centre (camera). thetaStart so its middle sits at +z... we rotate the group instead.
      const geo = new THREE.CylinderGeometry(R, R, H, 40, 1, true, -theta / 2, theta);
      const tex = loader.load(`img/p/${p.img}`, () => { ready[i] = true; need = true; });
      tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 4; tex.wrapS = THREE.RepeatWrapping; tex.repeat.x = -1; tex.offset.x = 1;
      const mat = new THREE.MeshBasicMaterial({ map: tex, side: THREE.BackSide, color: 0x555555 });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.rotation.y = Math.PI;
      const holder = new THREE.Group(); holders.push(holder); holder.rotation.y = -i * STEP; holder.add(mesh); ringG.add(holder);
      // thin amber edge on the active one
      const edge = new THREE.LineLoop(new THREE.EdgesGeometry(geo), new THREE.LineBasicMaterial({ color: acc, transparent: true, opacity: 0 }));
      holder.add(edge); frames.push(edge);
      mats.push(mat);
    });
    // grid floor
    const grid = new THREE.GridHelper(60, 60, acc, acc);
    (grid.material as THREE.Material).transparent = true; (grid.material as THREE.Material).opacity = 0.14;
    grid.position.y = -H / 2 - 0.35; scene.add(grid);

    const resize = () => { const w = el.clientWidth, h = el.clientHeight; renderer.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); need = true; };

    let target = 0, cur = 0, raf = 0, visible = false, last = 0;
    let px = 0, py = 0, tpx = 0, tpy = 0;
    const calc = () => {
      const r = s.getBoundingClientRect();
      const span = Math.max(1, s.offsetHeight - innerHeight);
      const p = Math.min(1, Math.max(0, -r.top / span));
      target = p * (N - 1) * STEP;
      need = true;
    };
    // fps probe: if the machine can't hold ~28fps in the first second of visible rendering, hand off to the simple view
    let probeFrames = 0, probeStart = 0, probed = force;
    const loop = (t: number) => {
      raf = 0;
      if (!visible || document.hidden) return;
      const d = target - cur;
      const dt = Math.min(0.25, last ? (t - last) / 1000 : 0.016); last = t;
      cur += d * (1 - Math.exp(-dt / 0.09)); if (Math.abs(d) < 0.0004) cur = target;
      const kk = 1 - Math.exp(-dt / 0.2); px += (tpx - px) * kk; py += (tpy - py) * kk;
      const moving = Math.abs(target - cur) > 0.0004 || Math.abs(tpx - px) > 0.001 || Math.abs(tpy - py) > 0.001;
      if (need || moving) {
        need = false;
        ringG.rotation.y = cur;
        cam.rotation.y = -px * 0.12; cam.rotation.x = -py * 0.06;
        let a = Math.round(cur / STEP); a = Math.max(0, Math.min(N - 1, a));
        for (let i = 0; i < N; i++) {
          const dist = Math.abs(cur - i * STEP) / STEP; const k = Math.max(0, 1 - dist);
          holders[i].scale.y = 0.86 + 0.14 * k;
          const g = 0.3 + 0.7 * k; mats[i].color.setRGB(g, g, g);
          (frames[i].material as THREE.LineBasicMaterial).opacity = k > 0.6 ? (k - 0.6) / 0.4 : 0;
        }
        if (a !== activeRef.current) { activeRef.current = a; setActive(a); }
        renderer.render(scene, cam);
        if (!probed) { if (!probeStart) probeStart = t; probeFrames++; if (t - probeStart > 1500) { probed = true; if (probeFrames / ((t - probeStart) / 1000) < 20) onSlow(); } }
      }
      raf = requestAnimationFrame(loop);
    };
    const start = () => { if (!raf && visible) raf = requestAnimationFrame(loop); };
    const io = new IntersectionObserver(es => { visible = es[0].isIntersecting; if (visible) { calc(); start(); } }, { rootMargin: '100px' });
    io.observe(s);
    const onScroll = () => { if (visible) { calc(); start(); } };
    const onMove = (e: PointerEvent) => { tpx = e.clientX / innerWidth - 0.5; tpy = e.clientY / innerHeight - 0.5; need = true; start(); };
    const ro = new ResizeObserver(() => { resize(); calc(); start(); }); ro.observe(el);
    addEventListener('scroll', onScroll, { passive: true });
    addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('visibilitychange', start);
    resize(); calc();
    return () => {
      cancelAnimationFrame(raf); io.disconnect(); ro.disconnect();
      removeEventListener('scroll', onScroll); removeEventListener('pointermove', onMove); document.removeEventListener('visibilitychange', start);
      scene.traverse(o => { const m = o as THREE.Mesh; m.geometry?.dispose?.(); const mt = m.material as THREE.MeshBasicMaterial | undefined; (mt as THREE.MeshBasicMaterial)?.map?.dispose?.(); mt?.dispose?.(); });
      renderer.dispose(); renderer.domElement.remove();
    };
  }, [items, N, STEP, onSlow, force]);

  const p = items[active];
  return (
    <div ref={sec} style={{ height: `${N * 90 + 60}vh` }} className="relative" aria-label="Featured projects, 3D gallery">
      <div className="sticky top-0 h-[100svh] overflow-hidden flex flex-col pt-16" style={{ background: 'var(--bg2)' }}>
        <div className="max-w-6xl w-full mx-auto px-5 pt-3 shrink-0">{header}</div>
        <div className="relative flex-1 min-h-0">
          <div ref={host} className="absolute inset-0" aria-hidden="true" />
          <div className="absolute inset-x-0 top-0 h-10 pointer-events-none" style={{ background: 'linear-gradient(to bottom,var(--bg2),transparent)' }} />
          <div className="absolute inset-x-0 bottom-0 h-10 pointer-events-none" style={{ background: 'linear-gradient(to top,var(--bg2),transparent)' }} />
        </div>
        <div className="shrink-0 px-5 py-4" style={{ background: 'var(--bg2)', borderTop: '1px solid var(--line)' }}>
          <div className="max-w-6xl mx-auto flex flex-col md:flex-row md:items-center gap-4 justify-between">
            <div className="max-w-xl min-w-0">
              <div className="flex items-center gap-3">
                <span className="text-xs font-bold tracking-widest" style={{ color: 'var(--acc)' }}>{String(active + 1).padStart(2, '0')} / {String(N).padStart(2, '0')}</span>
                <h3 className="text-2xl sm:text-3xl font-extrabold leading-tight">{p.name}</h3>
              </div>
              <p className="mt-1 text-sm sm:text-base" style={{ color: 'var(--muted)' }}>{lang === 'ar' ? p.ar : p.en}</p>
              <div className="flex flex-wrap gap-1.5 mt-2">{p.stack.map(s => <span key={s} className="chip">{s}</span>)}</div>
            </div>
            <div className="flex flex-col items-start md:items-end gap-3">
              <div className="flex gap-2">
                <a className="btn btn-pri" href={p.live} target="_blank" rel="noopener noreferrer">{labels.live} ↗</a>
                <a className="btn btn-ghost" href={p.repo} target="_blank" rel="noopener noreferrer">{labels.code}</a>
              </div>
              <div className="flex items-center gap-2">
                <button className="btn btn-ghost !px-3 !py-1.5" onClick={() => goTo(active - 1)} aria-label={labels.prev}>←</button>
                {items.map((q, i) => <button key={q.id} onClick={() => goTo(i)} aria-label={q.name} className="h-2 rounded-full transition-all" style={{ width: i === active ? 28 : 8, background: i === active ? 'var(--acc)' : 'var(--line)' }} />)}
                <button className="btn btn-ghost !px-3 !py-1.5" onClick={() => goTo(active + 1)} aria-label={labels.next}>→</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
export default memo(Gallery3D);
