'use client';
import { useEffect, useRef } from 'react';
import * as THREE from 'three';

// One light WebGL scene: the photo inside floating wireframes, reacts to the mouse.
// Single canvas, paused when off-screen or when the tab is hidden, capped at ~45fps.
export default function Hero3D() {
  const host = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = host.current!;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'low-power' });
    renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
    el.appendChild(renderer.domElement);
    renderer.domElement.style.cssText = 'width:100%;height:100%;display:block';
    const scene = new THREE.Scene();
    const cam = new THREE.PerspectiveCamera(40, 1, 0.1, 50);
    cam.position.z = 9.8;
    const cssAcc = () => getComputedStyle(document.documentElement).getPropertyValue('--acc').trim() || '#f2a93b';
    const col = new THREE.Color(cssAcc());
    const group = new THREE.Group(); scene.add(group);
    scene.add(new THREE.AmbientLight(0xffffff, 0.55));
    const key = new THREE.PointLight(0xffd9a0, 90, 30); key.position.set(4, 4, 6); scene.add(key);
    const rim = new THREE.PointLight(col.getHex(), 70, 30); rim.position.set(-5, -2, 3); scene.add(rim);

    // photo disc (cropped, not stretched) with a metallic amber bezel
    const tex = new THREE.TextureLoader().load('img/saad.jpg', () => { need = true; });
    tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = renderer.capabilities.getMaxAnisotropy(); tex.minFilter = THREE.LinearMipmapLinearFilter; tex.magFilter = THREE.LinearFilter; tex.generateMipmaps = true;
    const aspect = 900 / 1046; tex.repeat.set(1, aspect); tex.offset.set(0, 1 - aspect);
    const disc = new THREE.Mesh(new THREE.CircleGeometry(1.5, 128), new THREE.MeshBasicMaterial({ map: tex, toneMapped: false }));
    group.add(disc);
    const metal = new THREE.MeshStandardMaterial({ color: col, metalness: 0.9, roughness: 0.28 });
    const bezel = new THREE.Mesh(new THREE.TorusGeometry(1.56, 0.07, 24, 128), metal); group.add(bezel);
    const glow = new THREE.Mesh(new THREE.CircleGeometry(2.3, 64), new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: 0.1, depthWrite: false }));
    glow.position.z = -0.3; group.add(glow);

    // orbit rings at different tilts
    const rings: THREE.Mesh[] = [];
    [[2.15, 0.018, 1.2, 0.3], [2.6, 0.014, -0.5, 1.1], [3.05, 0.01, 0.2, -0.7]].forEach(([r, t, rx, ry], i) => {
      const m = new THREE.Mesh(new THREE.TorusGeometry(r, t, 12, 160), new THREE.MeshStandardMaterial({ color: i === 1 ? 0xffffff : col, metalness: 0.8, roughness: 0.3, transparent: true, opacity: 0.85 }));
      m.rotation.set(rx, ry, 0); group.add(m); rings.push(m);
    });
    // floating faceted shards with real lighting
    const shardMat = new THREE.MeshStandardMaterial({ color: 0x6a6a74, metalness: 0.8, roughness: 0.22, flatShading: true });
    const shardAcc = new THREE.MeshStandardMaterial({ color: col, metalness: 0.9, roughness: 0.25, flatShading: true });
    const shards: { m: THREE.Mesh; o: THREE.Vector3; s: number }[] = [];
    const geos = [new THREE.OctahedronGeometry(0.34), new THREE.IcosahedronGeometry(0.3, 0), new THREE.TetrahedronGeometry(0.36), new THREE.OctahedronGeometry(0.22), new THREE.IcosahedronGeometry(0.2, 0), new THREE.TorusGeometry(0.22, 0.07, 10, 28)];
    const spots = [[-2.9, 1.5, 0.6], [2.8, 1.9, 0.2], [3.1, -1.2, 0.9], [-2.6, -1.8, 0.4], [0.9, 2.9, -0.5], [-0.8, -3.0, 0.3]];
    geos.forEach((g, i) => { const m = new THREE.Mesh(g, i % 2 ? shardAcc : shardMat); const o = new THREE.Vector3(...(spots[i] as [number, number, number])).multiplyScalar(0.62); m.position.copy(o); scene.add(m); shards.push({ m, o, s: 0.6 + i * 0.17 }); });

    const N = 160, pos = new Float32Array(N * 3);
    for (let i = 0; i < N; i++) { const r = 3.4 + Math.random() * 2.6, a = Math.random() * 6.283, b = Math.acos(2 * Math.random() - 1);
      pos.set([r * Math.sin(b) * Math.cos(a), r * Math.sin(b) * Math.sin(a), r * Math.cos(b) - 1], i * 3); }
    const pg = new THREE.BufferGeometry(); pg.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const pts = new THREE.Points(pg, new THREE.PointsMaterial({ color: col, size: 0.04, transparent: true, opacity: 0.7 }));
    scene.add(pts);
    
    let tx = 0, ty = 0, cx = 0, cy = 0, need = true, raf = 0, visible = true, last = 0;
    const resize = () => { const w = el.clientWidth, h = el.clientHeight; renderer.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); need = true; };
    const move = (e: PointerEvent) => { tx = (e.clientX / innerWidth - 0.5); ty = (e.clientY / innerHeight - 0.5); need = true; };
    const loop = (t: number) => {
      raf = 0;
      if (!visible || document.hidden) return;
      raf = requestAnimationFrame(loop);
      const dt = Math.min(0.05, last ? (t - last) / 1000 : 0.016); if (last && t - last < 10) return; last = t;
      const tt = t / 1000;
      if (!reduce) {
        rings.forEach((r, i) => { r.rotation.z += dt * 0.55 * (i % 2 ? -1 : 1) * (i + 1); r.rotation.x += dt * 0.15 * (i + 1); });
        shards.forEach(({ m, o, s }, i) => { m.rotation.x += dt * 1.1 * s; m.rotation.y += dt * 1.5 * s; m.position.y = o.y + Math.sin(tt * 1.6 * s + i) * 0.2; });
        bezel.rotation.z += dt * 0.4; pts.rotation.y += dt * 0.15;
      }
      const kk = 1 - Math.exp(-dt / 0.07); cx += (tx - cx) * kk; cy += (ty - cy) * kk;
      group.rotation.y = cx * 1.2; group.rotation.x = cy * 0.8;
      scene.rotation.y = cx * 0.5; scene.rotation.x = cy * 0.35;
      key.position.x = 4 + cx * 6; key.position.y = 4 - cy * 5;
      col.set(cssAcc()); rim.color.copy(col);
      renderer.render(scene, cam);
    };
    const start = () => { if (!raf) raf = requestAnimationFrame(loop); };
    const io = new IntersectionObserver(es => { visible = es[0].isIntersecting; if (visible) start(); });
    io.observe(el);
    const ro = new ResizeObserver(resize); ro.observe(el);
    addEventListener('pointermove', move, { passive: true });
    document.addEventListener('visibilitychange', start);
    resize(); start();
    return () => {
      cancelAnimationFrame(raf); io.disconnect(); ro.disconnect();
      removeEventListener('pointermove', move); document.removeEventListener('visibilitychange', start);
      scene.traverse(o => { const m = o as THREE.Mesh; m.geometry?.dispose?.(); const mt = m.material as THREE.Material | undefined; mt?.dispose?.(); });
      tex.dispose(); renderer.dispose(); renderer.domElement.remove();
    };
  }, []);
  return <div ref={host} className="w-full h-full" aria-hidden="true" />;
}
