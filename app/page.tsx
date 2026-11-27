'use client';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import dynamic from 'next/dynamic';
const Hero3D = dynamic(() => import('@/components/Hero3D'), { ssr: false });
const Gallery3D = dynamic(() => import('@/components/Gallery3D'), { ssr: false });
import { CONTACT, FILTERS, PROJECTS, SKILLS, T } from '@/lib/data';

type Lang = 'en' | 'ar';
const ABBR: Record<string, string> = { HTML5: 'H5', CSS3: 'C3', JavaScript: 'JS', TypeScript: 'TS', Sass: 'Sa', React: 'Re', 'Next.js': 'N', Bootstrap: 'B', 'Tailwind CSS': 'Tw', 'Git & GitHub': 'Git', Vite: 'Vi', 'REST APIs': 'API', 'Responsive Design': 'RWD', 'RTL / i18n': 'ع' };
const IDS = ['home', 'about', 'skills', 'projects', 'contact'];

const Ico = {
  gh: <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/></svg>,
  in: <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M20.4 20.5h-3.6v-5.600c0-1.300 0-3-1.800-3s-2.100 1.400-2.100 2.900v5.700H9.300V9h3.400v1.600c.5-.9 1.600-1.800 3.400-1.800 3.600 0 4.300 2.400 4.300 5.500v6.200zM5.300 7.400a2.100 2.100 0 1 1 0-4.200 2.100 2.100 0 0 1 0 4.200zM7.100 20.500H3.600V9h3.600v11.500z"/></svg>,
  mail: <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>,
wa: <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M20.5 3.5A11.8 11.8 0 0 0 12 0C5.400 0 .1 5.300.1 11.900c0 2.100.6 4.100 1.600 5.900L0 24l6.400-1.700a11.900 11.900 0 0 0 5.600 1.400c6.600 0 11.900-5.300 11.900-11.900 0-3.200-1.200-6.200-3.400-8.300zM12 21.700c-1.800 0-3.600-.5-5.100-1.400l-.4-.2-3.800 1 1-3.700-.2-.4a9.800 9.800 0 0 1-1.500-5.200c0-5.400 4.400-9.800 9.900-9.800 2.600 0 5.100 1 6.900 2.900a9.700 9.700 0 0 1 2.900 6.900c0 5.400-4.500 9.900-9.700 9.900zm5.400-7.400c-.3-.1-1.800-.9-2-1-.3-.1-.5-.1-.7.1l-.9 1.100c-.2.200-.3.200-.6.100-1.800-.9-2.900-1.600-4.100-3.600-.3-.5.3-.5.900-1.600.1-.2.100-.4 0-.5l-.9-2.100c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.100-.8.400-.3.300-1 1-1 2.500s1.100 2.900 1.200 3.100c.1.200 2.100 3.200 5.100 4.500 1.900.8 2.600.9 3.500.8.600-.1 1.800-.7 2-1.400.3-.7.3-1.300.2-1.400-.1-.1-.3-.2-.6-.3z"/></svg>,
  tel: <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 4h4l2 5-2.500 1.500a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/></svg>,
  ext: <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2"><path d="M7 17 17 7M8 7h9v9"/></svg>,
  sun: <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.900 4.900l1.400 1.400M17.700 17.700l1.400 1.400M2 12h2M20 12h2M4.900 19.100l1.400-1.400M17.700 6.300l1.400-1.400"/></svg>,
  moon: <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 13A9 9 0 1 1 11 3a7 7 0 0 0 10 10z"/></svg>,
};

export default function Page() {
  const [lang, setLang] = useState<Lang>('en');
  const [dark, setDark] = useState(true);
  const [filter, setFilter] = useState<string>('All');
  const [active, setActive] = useState('home');
  const bar = useRef<HTMLDivElement>(null);
  const [menu, setMenu] = useState(false);
  const t = T[lang];
  const decoded = useRef<HTMLImageElement[]>([]);
  useEffect(() => { decoded.current = PROJECTS.map(q => { const im = new Image(); im.decoding = 'sync'; im.src = `img/p/${q.img}`; im.decode?.().catch(() => {}); return im; }); }, []);
  const [mode, setMode] = useState<'pending' | '3d' | 'simple'>('pending');
  const [force3d, setForce3d] = useState(false);
  const [wide, setWide] = useState(false);
  useEffect(() => {
    const q = new URLSearchParams(location.search).get('mode');
    const pref = (() => { try { return sessionStorage.getItem('view'); } catch { return null; } })();
    const gl = (() => { try { const c = document.createElement('canvas'); return !!(c.getContext('webgl2') || c.getContext('webgl')); } catch { return false; } })();
    setWide(matchMedia('(min-width: 900px)').matches);
    const nav = navigator as Navigator & { deviceMemory?: number };
    const capable = gl && matchMedia('(min-width: 900px)').matches && !matchMedia('(prefers-reduced-motion: reduce)').matches
      && (nav.hardwareConcurrency || 8) >= 4 && (nav.deviceMemory || 8) >= 4;
    if (q === '3d') { setForce3d(true); setMode(gl ? '3d' : 'simple'); }
    else if (q === 'simple') setMode('simple');
    else if (pref === 'simple') setMode('simple');
    else setMode(capable ? '3d' : 'simple');
  }, []);
  const setView = (m: '3d' | 'simple') => { setMode(m); try { sessionStorage.setItem('view', m); } catch {} };
  const onSlow = useCallback(() => { setMode('simple'); try { sessionStorage.setItem('view', 'simple'); } catch {} }, []);
  const galleryLabels = useMemo(() => ({ live: T[lang].live, code: T[lang].code, prev: T[lang].prev, next: T[lang].next, hint: T[lang].hint }), [lang]);

  useEffect(() => {
    setLang(localStorage.getItem('lang') === 'ar' ? 'ar' : 'en');
    setDark(localStorage.getItem('theme') !== 'light');
  }, []);
  useEffect(() => {
    document.documentElement.lang = lang; document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.classList.toggle('dark', dark);
    try { localStorage.setItem('lang', lang); localStorage.setItem('theme', dark ? 'dark' : 'light'); } catch {}
  }, [lang, dark]);
  useEffect(() => {
    const show = () => {
      const lim = innerHeight * 1.25;
      document.querySelectorAll('.reveal:not(.in)').forEach(el => { if (el.getBoundingClientRect().top < lim) el.classList.add('in'); });
    };
    document.documentElement.classList.add('js');
    show();
    const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && e.target.classList.add('in')), { threshold: 0, rootMargin: '0px 0px 25% 0px' });
    const watch = () => { document.querySelectorAll('.reveal:not(.in)').forEach(el => io.observe(el)); show(); };
    watch(); const mo = new MutationObserver(watch); mo.observe(document.body, { childList: true, subtree: true });
    const safety = setInterval(show, 400);
    addEventListener('hashchange', show);
    const so = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && setActive(e.target.id)), { rootMargin: '-45% 0px -50% 0px' });
    IDS.forEach(id => { const el = document.getElementById(id); el && so.observe(el); });
    const sc = () => { if (bar.current) bar.current.style.transform = `scaleX(${scrollY / Math.max(1, document.body.scrollHeight - innerHeight)})`; show(); };
    addEventListener('scroll', sc, { passive: true });
    return () => { clearInterval(safety); removeEventListener('hashchange', show); io.disconnect(); so.disconnect(); mo.disconnect(); removeEventListener('scroll', sc); };
  }, []);

  const featured = useMemo(() => PROJECTS.filter(p => p.featured), []);
  const allShown = useMemo(() => PROJECTS.filter(p => filter === 'All' || p.tech.includes(filter as never)), [filter]);
  const projHeader = (
    <div className="flex items-center justify-between gap-4 mb-3 flex-wrap">
      <h2 className="text-3xl sm:text-4xl font-extrabold">{t.projectsT}<span style={{ color: 'var(--acc)' }}>.</span></h2>
      {mode !== 'pending' && wide && (
        <button onClick={() => setView(mode === '3d' ? 'simple' : '3d')} className="btn btn-ghost !py-2 !px-4 !text-sm">{mode === '3d' ? t.simple : t.view3d}</button>
      )}
    </div>
  );
  const others = useMemo(() => PROJECTS.filter(p => !p.featured && (filter === 'All' || p.tech.includes(filter as never))), [filter]);
  const featShown = useMemo(() => featured.filter(p => filter === 'All' || p.tech.includes(filter as never)), [filter]);

  const renderCard = (p: (typeof PROJECTS)[number]) => (
    <article key={p.id} className="card pcard overflow-hidden flex flex-col">
      <a href={p.live} target="_blank" rel="noopener noreferrer" className="block overflow-hidden aspect-[16/10] bg-[var(--bg2)]">
        <img src={`img/p/${p.img}`} alt={`${p.name} screenshot`} width={640} height={400} loading="eager" decoding="sync" className="w-full h-full object-cover object-top" />
      </a>
      <div className="p-5 flex flex-col gap-3 flex-1">
        <h3 className="text-lg font-bold">{p.name}</h3>
        <p className="text-sm leading-relaxed" style={{ color: 'var(--muted)' }}>{lang === 'ar' ? p.ar : p.en}</p>
        <div className="flex flex-wrap gap-1.5">{p.stack.map(s => <span key={s} className="chip">{s}</span>)}</div>
        <div className="flex gap-2 mt-auto pt-2">
          <a className="btn btn-pri !py-2 !px-4 !text-sm" href={p.live} target="_blank" rel="noopener noreferrer">{t.live} {Ico.ext}</a>
          <a className="btn btn-ghost !py-2 !px-4 !text-sm" href={p.repo} target="_blank" rel="noopener noreferrer">{Ico.gh} {t.code}</a>
        </div>
      </div>
    </article>
  );

  return (
    <>
      <div ref={bar} className="fixed top-0 inset-x-0 h-[3px] z-[60] origin-left rtl:origin-right" style={{ background: 'var(--acc)', transform: 'scaleX(0)' }} />
      <header className="fixed top-0 inset-x-0 z-50" style={{ background: 'var(--bg)', borderBottom: '1px solid var(--line)' }}>
        <div className="max-w-6xl mx-auto px-5 h-16 flex items-center justify-between gap-4">
          <a href="#home" className="font-extrabold text-lg tracking-tight">Saad<span style={{ color: 'var(--acc)' }}>.</span>dev</a>
          <nav className="hidden md:flex gap-1">
            {IDS.map((id, i) => (
              <a key={id} href={`#${id}`} className="px-3 py-2 rounded-full text-sm font-medium transition-colors"
                style={{ color: active === id ? 'var(--acc)' : 'var(--muted)', background: active === id ? 'var(--bg2)' : 'transparent' }}>{t.nav[i]}</a>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <button onClick={() => setLang(lang === 'en' ? 'ar' : 'en')} className="btn btn-ghost !py-1.5 !px-3 !text-sm" aria-label="Switch language">{lang === 'en' ? 'العربية' : 'EN'}</button>
            <button onClick={() => setDark(!dark)} className="btn btn-ghost !py-2 !px-2.5" aria-label="Toggle theme">{dark ? Ico.sun : Ico.moon}</button>
            <span className="md:hidden"><button onClick={() => setMenu(!menu)} className="btn btn-ghost !py-2 !px-2.5" aria-label="Menu">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 7h16M4 12h16M4 17h16" /></svg>
            </button></span>
          </div>
        </div>
        {menu && <nav className="md:hidden px-5 pb-4 flex flex-col">{IDS.map((id, i) => <a key={id} onClick={() => setMenu(false)} href={`#${id}`} className="py-2.5 text-sm font-medium" style={{ borderTop: '1px solid var(--line)' }}>{t.nav[i]}</a>)}</nav>}
      </header>

      <main>
        {/* HERO */}
        <section id="home" className="relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden">
          <div className="absolute glow w-[640px] h-[640px] -top-40 ltr:-right-40 rtl:-left-40 opacity-60 pointer-events-none" />
          <div className="max-w-6xl mx-auto px-5 grid md:grid-cols-2 gap-10 items-center w-full relative">
            <div className="order-2 md:order-1">
              <p className="reveal in font-semibold mb-3" style={{ color: 'var(--acc)' }}>{t.hello}</p>
              <h1 className="reveal in text-5xl sm:text-6xl lg:text-7xl font-extrabold leading-[1.05] tracking-tight">Saad Mohammed</h1>
              <h2 className="reveal in mt-3 text-2xl sm:text-3xl font-bold" style={{ color: 'var(--acc)' }}>{t.role}</h2>
              <p className="reveal in mt-5 text-lg max-w-md leading-relaxed" style={{ color: 'var(--muted)' }}>{t.tagline}</p>
              <div className="reveal in mt-8 flex flex-wrap gap-3">
                <a href="#projects" className="btn btn-pri">{t.cta1}</a>
                <a href="#contact" className="btn btn-ghost">{t.cta2}</a>
              </div>
              <div className="reveal in mt-8 flex gap-3" style={{ color: 'var(--muted)' }}>
                <a href={CONTACT.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="hover:text-[var(--acc)] transition-colors">{Ico.gh}</a>
                <a href={CONTACT.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="hover:text-[var(--acc)] transition-colors">{Ico.in}</a>
                <a href={`mailto:${CONTACT.email}`} aria-label="Email" className="hover:text-[var(--acc)] transition-colors">{Ico.mail}</a>
              </div>
            </div>
            <div className="order-1 md:order-2 relative mx-auto w-full max-w-md aspect-square">
              {mode === '3d' ? (
                <Hero3D />
              ) : (
                <>
                  <div className="absolute inset-[6%] rounded-full" style={{ border: '1px dashed var(--acc)', opacity: 0.5 }} />
                  <div className="absolute inset-[16%] rounded-full overflow-hidden" style={{ border: '3px solid var(--acc)', boxShadow: '0 10px 30px -12px var(--acc)', background: '#fff' }}>
                    <img src="img/saad.jpg" alt="Saad Mohammed" width={900} height={1046} className="w-full h-full object-cover object-top" />
                  </div>
                </>
              )}
            </div>
          </div>
        </section>

        {/* ABOUT */}
        <section id="about" className="py-24" style={{ background: 'var(--bg2)' }}>
          <div className="max-w-6xl mx-auto px-5 grid md:grid-cols-5 gap-10">
            <div className="md:col-span-3 reveal">
              <h2 className="text-3xl sm:text-4xl font-extrabold mb-6">{t.aboutT}<span style={{ color: 'var(--acc)' }}>.</span></h2>
              {t.about.map((p, i) => <p key={i} className="mb-4 text-lg leading-relaxed" style={{ color: 'var(--muted)' }}>{p}</p>)}
            </div>
            <div className="md:col-span-2 grid grid-cols-3 md:grid-cols-1 gap-4">
              {t.stats.map(([n, l], i) => (
                <div key={i} className="card p-5">
                  <div className="text-3xl font-extrabold" style={{ color: 'var(--acc)' }}>{n}</div>
                  <div className="text-sm mt-1" style={{ color: 'var(--muted)' }}>{l}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SKILLS */}
        <section id="skills" className="py-24">
          <div className="max-w-6xl mx-auto px-5">
            <h2 className="reveal text-3xl sm:text-4xl font-extrabold mb-10">{t.skillsT}<span style={{ color: 'var(--acc)' }}>.</span></h2>
            <div className="grid md:grid-cols-3 gap-5">
              {SKILLS.map((g, i) => (
                <div key={g.en} className="card p-6">
                  <h3 className="font-bold mb-4" style={{ color: 'var(--acc)' }}>{lang === 'ar' ? g.ar : g.en}</h3>
                  <div className="grid grid-cols-2 gap-3">
                    {g.items.map(s => (
                      <div key={s} className="flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-semibold transition-transform hover:-translate-y-0.5" style={{ background: 'var(--bg2)', border: '1px solid var(--line)' }}>
                        <span className="w-7 h-7 rounded-lg grid place-items-center text-[11px] font-extrabold shrink-0" style={{ background: 'var(--acc)', color: 'var(--accfg)' }}>{ABBR[s] || s.slice(0, 2).toUpperCase()}</span>
                        <span>{s}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* PROJECTS */}
        <section id="projects" className={(mode === '3d' ? 'pt-0' : 'pt-24') + ' pb-16'} style={{ background: 'var(--bg2)' }}>
          <div className="max-w-6xl mx-auto px-5">
            {mode !== '3d' && projHeader}
          </div>
          {mode === '3d' && <Gallery3D items={featured} lang={lang} labels={galleryLabels} onSlow={onSlow} force={force3d} header={projHeader} />}
          <div className="max-w-6xl mx-auto px-5">
            {mode === '3d' && <h3 className="text-xl font-bold mt-14 mb-5">{t.others}</h3>}
            <div className="flex flex-wrap gap-2 mb-10" role="tablist">
              {FILTERS.map(f => (
                <button key={f} onClick={() => setFilter(f)} role="tab" aria-selected={filter === f}
                  className="px-4 py-2 rounded-full text-sm font-semibold transition-all"
                  style={{ background: filter === f ? 'var(--acc)' : 'var(--card)', color: filter === f ? 'var(--accfg)' : 'var(--fg)', border: '1px solid ' + (filter === f ? 'var(--acc)' : 'var(--line)') }}>
                  {f === 'All' ? t.filterAll : f}
                </button>
              ))}
            </div>
            {mode === '3d' ? (
              <div key={'a' + filter} className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">{others.map(p => renderCard(p))}</div>
            ) : (<>
              {featShown.length > 0 && <>
                <h3 className="text-sm font-bold uppercase tracking-widest mb-5" style={{ color: 'var(--muted)' }}>{t.featured}</h3>
                <div key={'f' + filter} className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-14">{featShown.map(p => renderCard(p))}</div>
              </>}
              {others.length > 0 && <>
                <h3 className="text-sm font-bold uppercase tracking-widest mb-5" style={{ color: 'var(--muted)' }}>{t.others}</h3>
                <div key={'o' + filter} className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">{others.map(p => renderCard(p))}</div>
              </>}
            </>)}
            <div className="mt-12 text-center">
              <a href={CONTACT.github + '?tab=repositories'} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">{Ico.gh} {t.allGh}</a>
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="pt-16 pb-20">
          <div className="max-w-4xl mx-auto px-5 text-center">
            <h2 className="reveal text-3xl sm:text-5xl font-extrabold">{t.contactT}<span style={{ color: 'var(--acc)' }}>.</span></h2>
            <p className="reveal mt-4 text-lg" style={{ color: 'var(--muted)' }}>{t.contactP}</p>
            <div className="mt-10 grid lg:grid-cols-2 gap-4 text-start">
              {[
                [Ico.mail, t.email, CONTACT.email, `mailto:${CONTACT.email}`],
                [Ico.wa, 'WhatsApp', CONTACT.phone, CONTACT.whatsapp],
                [Ico.in, 'LinkedIn', 'saad-mohammed-907330289', CONTACT.linkedin],
                [Ico.gh, 'GitHub', 'Saadmohammed16', CONTACT.github],
              ].map(([ic, l, v, href], i) => (
                <a key={i} href={href as string} target={String(href).startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer" className="card pcard p-5 flex items-center gap-4">
                  <span className="w-11 h-11 rounded-xl grid place-items-center" style={{ background: 'var(--acc)', color: 'var(--accfg)' }}>{ic as React.ReactNode}</span>
                  <span className="min-w-0"><span className="block text-xs" style={{ color: 'var(--muted)' }}>{l as string}</span><span className="block font-semibold text-[0.92rem] sm:text-base break-words" dir="ltr">{v as string}</span></span>
                </a>
              ))}
            </div>
          </div>
        </section>
      </main>
      <footer className="py-8 text-center text-sm" style={{ color: 'var(--muted)', borderTop: '1px solid var(--line)' }}>
        © {new Date().getFullYear()} Saad Mohammed. {t.rights}
      </footer>
    </>
  );
}
