import { useEffect, useRef, useState, type ChangeEvent, type CSSProperties, type MouseEvent as ReactMouseEvent, type ReactNode } from "react";
import AvatarIllustration from "./components/Avatarillustration";
import resumePdf from "./assets/Dharshini.S_Resume.pdf";
const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Rajdhani:wght@300;400;500;600;700&family=Space+Mono:wght@400;700&display=swap');

  :root {
    --black: #020408;
    --dark: #070d18;
    --surface: #0b1422;
    --white: #ddeeff;
    --muted: #7a90b8;
    --accent: #3d7eff;
    --accent2: #7aa3ff;
    --cyan: #00e5ff;
    --purple: #6e3bff;
    --green: #00e676;
    --red: #ff2d55;
    --border: rgba(61,126,255,0.13);
    --font-d: 'Bebas Neue', sans-serif;
    --font-b: 'Rajdhani', sans-serif;
    --font-m: 'Space Mono', monospace;
  }

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  html { scroll-behavior: smooth; }
  body { background: var(--black); color: var(--white); font-family: var(--font-b); overflow-x: hidden; line-height: 1.6; cursor: none; }
  a { color: var(--accent); text-decoration: none; }

  /* CURSOR */
  .c-dot { width:7px; height:7px; background:var(--cyan); border-radius:50%; position:fixed; top:0; left:0; pointer-events:none; z-index:9999; transform:translate(-50%,-50%); box-shadow:0 0 10px var(--cyan),0 0 22px rgba(0,229,255,0.5); }
  .c-ring { width:34px; height:34px; border:1.5px solid rgba(61,126,255,0.55); border-radius:50%; position:fixed; top:0; left:0; pointer-events:none; z-index:9998; transform:translate(-50%,-50%); transition:width .18s,height .18s,background .18s,border-color .18s; }
  .c-ring.on { width:58px; height:58px; background:rgba(61,126,255,0.07); border-color:var(--accent2); }

  /* CANVAS */
  #pcvs { position:fixed; inset:0; z-index:0; pointer-events:none; }

  /* GRID */
  .grid-bg { position:fixed; inset:0; z-index:0; pointer-events:none; background-image:linear-gradient(rgba(61,126,255,0.022) 1px,transparent 1px),linear-gradient(90deg,rgba(61,126,255,0.022) 1px,transparent 1px); background-size:80px 80px; }

  /* NOISE */
  .noise { position:fixed; inset:0; z-index:1000; pointer-events:none; opacity:0.025; background-image:url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E"); background-size:200px; }

  /* HEADER */
  .hdr { position:fixed; top:0; left:0; right:0; z-index:500; display:flex; align-items:center; justify-content:space-between; padding:1.1rem 3rem; background:rgba(2,4,8,0.82); backdrop-filter:blur(22px); border-bottom:1px solid rgba(61,126,255,0.07); animation:hdrin .7s ease both; }
  @keyframes hdrin { from{transform:translateY(-100%);opacity:0} to{transform:translateY(0);opacity:1} }
  .brand { font-family:var(--font-d); font-size:1.75rem; letter-spacing:.12em; background:linear-gradient(120deg,var(--accent2),var(--cyan)); -webkit-background-clip:text; -webkit-text-fill-color:transparent; background-clip:text; cursor:none; }
  .brand:hover { animation:glitch .45s steps(2) infinite; }
  @keyframes glitch { 0%{text-shadow:2px 0 var(--cyan),-2px 0 var(--purple)} 33%{text-shadow:-2px 0 var(--cyan),2px 0 var(--red)} 66%{text-shadow:2px 2px var(--purple),-2px -2px var(--cyan)} 100%{text-shadow:2px 0 var(--cyan),-2px 0 var(--purple)} }
  .nav-list { display:flex; gap:2rem; list-style:none; }
  .nav-link { font-family:var(--font-m); font-size:.72rem; color:var(--muted); letter-spacing:.1em; text-transform:uppercase; position:relative; transition:color .3s; cursor:none; }
  .nav-link::before { content:attr(data-n); color:var(--accent); margin-right:.4em; font-size:.6rem; }
  .nav-link::after { content:''; position:absolute; bottom:-4px; left:0; right:100%; height:1px; background:var(--cyan); transition:right .3s; }
  .nav-link:hover { color:var(--white); }
  .nav-link:hover::after { right:0; }

  /* HERO */
  .hero-wrap { position:relative; z-index:1; }
  .hero { min-height:100vh; display:flex; align-items:center; padding:8rem 3rem 5rem; max-width:1200px; margin:0 auto; gap:4rem; }
  .hero-copy { flex:1.4; animation:hcopy 1s .2s ease both; }
  @keyframes hcopy { from{opacity:0;transform:translateX(-60px)} to{opacity:1;transform:translateX(0)} }

  .badge { display:inline-flex; align-items:center; gap:.5rem; padding:.45rem 1rem; background:rgba(0,229,255,0.05); border:1px solid rgba(0,229,255,0.18); border-radius:999px; font-family:var(--font-m); font-size:.68rem; letter-spacing:.1em; color:var(--cyan); margin-bottom:2rem; animation:fadein .6s .8s ease both; }
  @keyframes fadein { from{opacity:0;transform:translateY(8px)} to{opacity:1;transform:translateY(0)} }
  .pulse { width:6px; height:6px; background:var(--green); border-radius:50%; box-shadow:0 0 8px var(--green); animation:pa 2s infinite; }
  @keyframes pa { 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:.35;transform:scale(1.4)} }

  .eyebrow { font-family:var(--font-m); font-size:.72rem; letter-spacing:.28em; text-transform:uppercase; color:var(--cyan); display:flex; align-items:center; gap:.7rem; margin-bottom:1.4rem; animation:fadein .6s 1s ease both; }
  .eyebrow::before { content:''; width:36px; height:1px; background:var(--cyan); box-shadow:0 0 8px var(--cyan); }

  .hero-name { font-family:var(--font-d); font-size:clamp(4rem,8vw,7.5rem); line-height:.9; letter-spacing:.03em; margin-bottom:1rem; }
  .hero-name .l1 { display:block; color:var(--white); animation:ry .8s .4s ease both; }
  .hero-name .l2 { display:block; background:linear-gradient(120deg,var(--accent),var(--cyan),var(--purple)); background-size:300% 300%; -webkit-background-clip:text; -webkit-text-fill-color:transparent; background-clip:text; animation:ry .8s .6s ease both,gs 5s 1.5s ease infinite; }
  @keyframes ry { from{opacity:0;transform:translateY(40px)} to{opacity:1;transform:translateY(0)} }
  @keyframes gs { 0%,100%{background-position:0% 50%} 50%{background-position:100% 50%} }

  .hero-role { font-family:var(--font-m); font-size:.92rem; color:var(--accent2); margin-bottom:1.4rem; letter-spacing:.05em; min-height:1.4em; animation:fadein .6s 1.1s ease both; }
  .tw-cur { color:var(--cyan); animation:blink .8s step-end infinite; }
  @keyframes blink { 0%,100%{opacity:1} 50%{opacity:0} }

  .hero-desc { font-size:1.1rem; color:var(--muted); max-width:480px; line-height:1.8; margin-bottom:2.5rem; animation:fadein .6s 1.3s ease both; }
  .hero-acts { display:flex; gap:1rem; flex-wrap:wrap; animation:fadein .6s 1.5s ease both; }

  /* BUTTONS */
  .btn { display:inline-flex; align-items:center; gap:.5rem; padding:.82rem 2rem; border-radius:4px; font-family:var(--font-m); font-size:.78rem; font-weight:700; letter-spacing:.12em; text-transform:uppercase; cursor:none; position:relative; overflow:hidden; transition:transform .2s,box-shadow .3s; border:1px solid transparent; will-change:transform; }
  .btn-shine::after { content:''; position:absolute; inset:0; background:linear-gradient(90deg,transparent,rgba(255,255,255,0.07),transparent); transform:translateX(-100%); transition:transform .55s; pointer-events:none; }
  .btn-shine:hover::after { transform:translateX(100%); }
  .btn-primary { background:linear-gradient(135deg,var(--accent),var(--purple)); color:#fff; box-shadow:0 0 20px rgba(61,126,255,0.3); }
  .btn-primary:hover { box-shadow:0 0 40px rgba(61,126,255,0.55),0 0 70px rgba(61,126,255,0.18); }
  .btn-ghost { background:transparent; border-color:rgba(61,126,255,0.38); color:var(--accent2); }
  .btn-ghost:hover { border-color:var(--cyan); color:var(--cyan); box-shadow:0 0 18px rgba(0,229,255,0.14),inset 0 0 18px rgba(0,229,255,0.05); }
  .btn-dl { background:rgba(0,230,118,0.07); border-color:rgba(0,230,118,0.32); color:var(--green); }
  .btn-dl:hover { border-color:var(--green); box-shadow:0 0 18px rgba(0,230,118,0.2); }

  /* AVATAR */
  .hero-panel { flex:1; display:flex; flex-direction:column; align-items:center; gap:2rem; animation:hpanel 1s .5s ease both; }
  @keyframes hpanel { from{opacity:0;transform:translateX(60px)} to{opacity:1;transform:translateX(0)} }
  .av-wrap { position:relative; width:250px; height:250px; }
  .av-ring { position:absolute; inset:-12px; border-radius:50%; padding:2px; animation:spinR 7s linear infinite; background:conic-gradient(from 0deg,var(--accent),var(--cyan),var(--purple),var(--accent)); }
  .av-ring-in { width:100%; height:100%; border-radius:50%; background:var(--black); }
  @keyframes spinR { to{transform:rotate(360deg)} }
  .av-glow { position:absolute; inset:-32px; border-radius:50%; background:radial-gradient(circle,rgba(61,126,255,0.18) 0%,transparent 70%); animation:gp 3s ease-in-out infinite; }
  @keyframes gp { 0%,100%{opacity:.5;transform:scale(1)} 50%{opacity:1;transform:scale(1.12)} }
  .av-ring2 { position:absolute; inset:-22px; border-radius:50%; border:1px dashed rgba(0,229,255,0.16); animation:spinR 14s linear infinite reverse; }
  .av-img { width:100%; height:100%; border-radius:50%; position:absolute; inset:0; z-index:2; border:2px solid rgba(61,126,255,0.2); background:linear-gradient(135deg,var(--surface),#0a1628); display:flex; align-items:center; justify-content:center; font-size:4.5rem; }

  /* STATS */
  .stat-row { display:flex; gap:1.2rem; }
  .stat-card { flex:1; background:rgba(11,20,34,0.85); border:1px solid var(--border); border-radius:12px; padding:1.2rem 1rem; text-align:center; backdrop-filter:blur(12px); transition:border-color .3s,box-shadow .3s,transform .3s; position:relative; overflow:hidden; }
  .stat-card::before { content:''; position:absolute; bottom:0; left:0; right:0; height:2px; background:linear-gradient(90deg,var(--accent),var(--cyan)); transform:scaleX(0); transition:transform .35s; }
  .stat-card:hover { border-color:var(--accent); box-shadow:0 0 24px rgba(61,126,255,0.18); transform:translateY(-4px); }
  .stat-card:hover::before { transform:scaleX(1); }
  .stat-n { font-family:var(--font-d); font-size:2.2rem; letter-spacing:.04em; background:linear-gradient(135deg,var(--cyan),var(--accent)); -webkit-background-clip:text; -webkit-text-fill-color:transparent; background-clip:text; }
  .stat-l { font-family:var(--font-m); font-size:.62rem; color:var(--muted); letter-spacing:.1em; text-transform:uppercase; }

  /* SECTION */
  .sw { position:relative; z-index:1; }
  .si { max-width:1200px; margin:0 auto; padding:6rem 3rem; }
  .s-lbl { font-family:var(--font-m); font-size:.68rem; letter-spacing:.3em; text-transform:uppercase; color:var(--cyan); display:flex; align-items:center; gap:1rem; margin-bottom:.8rem; }
  .s-lbl::before { content:''; height:1px; width:46px; background:var(--cyan); box-shadow:0 0 8px var(--cyan); }
  .s-lbl::after { content:''; height:1px; flex:1; background:linear-gradient(90deg,rgba(0,229,255,0.25),transparent); }
  .s-title { font-family:var(--font-d); font-size:clamp(2.6rem,4vw,3.8rem); letter-spacing:.04em; line-height:1; margin-bottom:2.8rem; color:var(--white); }
  .s-title em { font-style:normal; color:var(--accent2); }

  /* SKILLS */
  .skills-sec { background:linear-gradient(180deg,var(--black) 0%,var(--dark) 100%); }
  .cat-block { margin-bottom:2.5rem; }
  .cat-title { font-family:var(--font-m); font-size:.72rem; letter-spacing:.2em; text-transform:uppercase; color:var(--accent); margin-bottom:1.1rem; display:flex; align-items:center; gap:.75rem; }
  .cat-title::after { content:''; flex:1; height:1px; background:linear-gradient(90deg,rgba(61,126,255,0.25),transparent); }

  .sk-grid { display:grid; grid-template-columns:repeat(auto-fill,minmax(148px,1fr)); gap:.6rem; }
  .sk-tag { background:rgba(11,20,34,0.75); border:1px solid var(--border); border-radius:10px; padding:.7rem .9rem; display:flex; align-items:center; gap:.55rem; transition:transform .3s cubic-bezier(.34,1.56,.64,1),border-color .25s,box-shadow .25s,background .25s; cursor:none; position:relative; overflow:hidden; }
  /* top bar sweep */
  .sk-tag::before { content:''; position:absolute; top:0; left:0; right:0; height:2px; background:linear-gradient(90deg,var(--accent),var(--cyan)); transform:scaleX(0); transform-origin:left; transition:transform .35s; }
  .sk-tag:hover::before { transform:scaleX(1); }
  /* shimmer */
  .sk-tag::after { content:''; position:absolute; inset:0; background:linear-gradient(90deg,transparent,rgba(255,255,255,0.04),transparent); transform:translateX(-100%); transition:transform .55s; pointer-events:none; }
  .sk-tag:hover::after { transform:translateX(100%); }
  .sk-tag:hover { transform:translateY(-6px) scale(1.04); border-color:rgba(61,126,255,0.42); box-shadow:0 16px 44px rgba(0,0,0,.4),0 0 20px rgba(61,126,255,0.14); background:rgba(11,20,44,0.9); }
  .sk-ic { font-size:1rem; flex-shrink:0; }
  .sk-nm { font-family:var(--font-b); font-size:.88rem; font-weight:600; color:var(--white); }

  .comp-grid { display:grid; grid-template-columns:repeat(auto-fill,minmax(210px,1fr)); gap:.6rem; margin-top:1.1rem; }
  .comp-item { display:flex; align-items:center; gap:.55rem; padding:.7rem .95rem; background:rgba(61,126,255,0.04); border:1px solid rgba(61,126,255,0.09); border-radius:8px; font-size:.88rem; color:var(--muted); transition:border-color .25s,color .25s,transform .25s,background .25s; }
  .comp-item:hover { border-color:rgba(61,126,255,0.3); color:var(--white); transform:translateX(5px); background:rgba(61,126,255,0.07); }
  .comp-dot { width:4px; height:4px; border-radius:50%; background:var(--cyan); flex-shrink:0; }

  /* PROJECTS */
  .proj-sec { background:var(--dark); }
  .proj-grid { display:grid; grid-template-columns:repeat(auto-fit,minmax(320px,1fr)); gap:1.5rem; }
  .proj-card { background:rgba(11,20,34,0.85); border:1px solid var(--border); border-radius:20px; padding:2rem; display:flex; flex-direction:column; gap:.9rem; position:relative; overflow:hidden; cursor:none; backdrop-filter:blur(12px); transition:transform .4s cubic-bezier(.34,1.56,.64,1),box-shadow .4s,border-color .3s; }
  /* sweep light */
  .proj-card::before { content:''; position:absolute; top:0; left:-100%; width:60%; height:100%; background:linear-gradient(90deg,transparent,rgba(61,126,255,0.045),transparent); transition:left .7s ease; pointer-events:none; }
  .proj-card:hover::before { left:150%; }
  .proj-card::after { content:''; position:absolute; inset:0; border-radius:20px; background:linear-gradient(135deg,rgba(61,126,255,0.04),rgba(110,59,255,0.04)); opacity:0; transition:opacity .4s; pointer-events:none; }
  .proj-card:hover::after { opacity:1; }
  .proj-card:hover { transform:translateY(-10px) scale(1.012); border-color:rgba(61,126,255,0.32); box-shadow:0 30px 80px rgba(0,0,0,.5),0 0 40px rgba(61,126,255,0.14); }
  .proj-n { font-family:var(--font-d); font-size:3.2rem; color:rgba(61,126,255,0.07); line-height:1; position:absolute; top:1rem; right:1.5rem; }
  .proj-bdg { display:inline-flex; align-items:center; gap:.35rem; padding:.28rem .7rem; border-radius:999px; font-family:var(--font-m); font-size:.62rem; letter-spacing:.07em; font-weight:700; text-transform:uppercase; width:fit-content; }
  .bdg-fl { background:rgba(33,150,243,0.1); border:1px solid rgba(33,150,243,0.28); color:#64b5f6; }
  .bdg-rx { background:rgba(0,229,255,0.07); border:1px solid rgba(0,229,255,0.22); color:var(--cyan); }
  .proj-title { font-family:var(--font-b); font-size:1.35rem; font-weight:700; color:var(--white); position:relative; z-index:1; }
  .proj-desc { color:var(--muted); font-size:.92rem; line-height:1.72; flex:1; position:relative; z-index:1; }
  .proj-hl { list-style:none; padding:0; position:relative; z-index:1; }
  .proj-hl li { display:flex; align-items:flex-start; gap:.45rem; color:var(--muted); font-size:.86rem; margin-bottom:.35rem; }
  .proj-hl li::before { content:'▸'; color:var(--cyan); flex-shrink:0; margin-top:.05rem; }
  .proj-tech { display:flex; flex-wrap:wrap; gap:.45rem; position:relative; z-index:1; }
  .t-tag { background:rgba(61,126,255,0.09); border:1px solid rgba(61,126,255,0.18); color:var(--accent2); padding:.28rem .7rem; border-radius:4px; font-family:var(--font-m); font-size:.68rem; letter-spacing:.04em; transition:background .2s,border-color .2s; }
  .t-tag:hover { background:rgba(61,126,255,0.18); border-color:var(--accent); }

  /* ABOUT */
  .about-sec { background:var(--black); }
  .about-grid { display:grid; grid-template-columns:1.4fr 1fr; gap:4rem; align-items:start; }
  .about-text p { color:var(--muted); font-size:1.02rem; line-height:1.82; margin-bottom:1.2rem; }
  .about-text strong { color:var(--white); }
  .hl-bar { display:flex; align-items:flex-start; gap:1rem; padding:1.2rem; background:rgba(11,20,34,0.85); border:1px solid var(--border); border-radius:13px; margin-bottom:.9rem; transition:border-color .3s,transform .3s,box-shadow .3s; cursor:none; position:relative; overflow:hidden; }
  .hl-bar::before { content:''; position:absolute; left:0; top:0; bottom:0; width:2px; background:linear-gradient(180deg,var(--accent),var(--cyan)); transform:scaleY(0); transform-origin:top; transition:transform .35s; }
  .hl-bar:hover::before { transform:scaleY(1); }
  .hl-bar:hover { border-color:var(--accent); transform:translateX(7px); box-shadow:0 0 24px rgba(61,126,255,0.1); }
  .hl-ic { font-size:1.35rem; flex-shrink:0; margin-top:.1rem; }
  .hl-bar strong { display:block; font-size:.98rem; font-weight:700; color:var(--white); margin-bottom:.25rem; }
  .hl-bar p { color:var(--muted); font-size:.88rem; margin:0; }
  .edu-block { margin-top:1.4rem; padding:1.4rem; background:linear-gradient(135deg,rgba(61,126,255,0.05),rgba(110,59,255,0.05)); border:1px solid rgba(61,126,255,0.14); border-radius:15px; }
  .edu-lbl { font-family:var(--font-m); font-size:.68rem; color:var(--cyan); letter-spacing:.14em; text-transform:uppercase; margin-bottom:.45rem; }
  .edu-deg { font-size:1rem; font-weight:700; color:var(--white); }
  .edu-sch { color:var(--accent2); font-size:.9rem; }
  .edu-yr { font-family:var(--font-m); font-size:.75rem; color:var(--muted); margin-top:.2rem; }

  /* CONTACT */
  .contact-sec { background:var(--dark); }
  .contact-grid { display:grid; grid-template-columns:1fr 1.2fr; gap:4rem; align-items:start; }
  .ci-list { list-style:none; padding:0; margin:1.4rem 0 2rem; display:grid; gap:.9rem; }
  .ci-item { display:flex; align-items:center; gap:.9rem; padding:.95rem 1.2rem; background:rgba(11,20,34,0.85); border:1px solid var(--border); border-radius:12px; transition:border-color .3s,box-shadow .3s,transform .3s; }
  .ci-item:hover { border-color:var(--cyan); box-shadow:0 0 20px rgba(0,229,255,0.08); transform:translateX(4px); }
  .ci-ic { font-size:1.15rem; }
  .ci-lbl { font-family:var(--font-m); font-size:.62rem; letter-spacing:.1em; text-transform:uppercase; color:var(--muted); display:block; margin-bottom:.12rem; }
  .ci-val { color:var(--white); font-size:.98rem; font-weight:600; }
  .ci-val a { color:var(--accent2); }
  .c-form-box { padding:2.5rem; background:rgba(11,20,34,0.78); border:1px solid var(--border); border-radius:22px; backdrop-filter:blur(16px); }
  .c-form-box h3 { font-family:var(--font-d); font-size:1.9rem; letter-spacing:.05em; margin-bottom:.4rem; }
  .c-form-box p { color:var(--muted); margin-bottom:1.6rem; font-size:.92rem; }
  .fg { margin-bottom:1.15rem; }
  .flbl { font-family:var(--font-m); font-size:.68rem; letter-spacing:.12em; text-transform:uppercase; color:var(--accent2); display:block; margin-bottom:.45rem; }
  .finp,.ftxt,.fsel { width:100%; padding:.88rem 1.05rem; background:rgba(7,13,24,0.85); border:1px solid rgba(61,126,255,0.18); border-radius:9px; color:var(--white); font-family:var(--font-b); font-size:.98rem; outline:none; transition:border-color .3s,box-shadow .3s; cursor:none; }
  .finp:focus,.ftxt:focus,.fsel:focus { border-color:var(--accent); box-shadow:0 0 0 3px rgba(61,126,255,0.11); }
  .finp::placeholder,.ftxt::placeholder { color:var(--muted); opacity:.55; }
  .ftxt { resize:vertical; min-height:105px; }
  .fsel { appearance:none; background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8'%3E%3Cpath fill='%237a90b8' d='M1 1l5 5 5-5'/%3E%3C/svg%3E"); background-repeat:no-repeat; background-position:right 1rem center; }
  .fsel option { background:#07121e; }
  .f-row { display:grid; grid-template-columns:1fr 1fr; gap:1rem; }
  .ferr { color:var(--red); font-family:var(--font-m); font-size:.68rem; margin-top:.3rem; }
  .fsuccess { display:flex; align-items:center; gap:.7rem; flex-direction:column; justify-content:center; text-align:center; padding:2rem; background:rgba(0,230,118,0.06); border:1px solid rgba(0,230,118,0.22); border-radius:10px; color:var(--green); font-family:var(--font-m); font-size:.78rem; margin-top:1rem; animation:fadein .4s ease; }

  /* RESUME */
  .resume-sec { background:var(--black); }
  .resume-card { background:linear-gradient(135deg,rgba(11,20,34,0.95),rgba(7,13,24,0.95)); border:1px solid rgba(61,126,255,0.18); border-radius:22px; padding:3rem; display:flex; align-items:center; justify-content:space-between; gap:3rem; flex-wrap:wrap; position:relative; overflow:hidden; }
  .resume-card::before { content:''; position:absolute; top:0; left:0; right:0; height:2px; background:linear-gradient(90deg,var(--accent),var(--cyan),var(--purple)); }
  .resume-card::after { content:''; position:absolute; top:0; left:-100%; width:50%; height:100%; background:linear-gradient(90deg,transparent,rgba(61,126,255,0.04),transparent); animation:scanLine 4s linear infinite; pointer-events:none; }
  @keyframes scanLine { to{left:200%} }
  .resume-info h3 { font-family:var(--font-d); font-size:2.4rem; letter-spacing:.05em; margin-bottom:.45rem; }
  .resume-info p { color:var(--muted); font-size:.98rem; line-height:1.72; max-width:460px; }
  .r-chips { display:flex; gap:.8rem; flex-wrap:wrap; margin-top:1.2rem; }
  .r-chip { display:flex; align-items:center; gap:.35rem; padding:.38rem .88rem; background:rgba(61,126,255,0.07); border:1px solid rgba(61,126,255,0.18); border-radius:999px; font-family:var(--font-m); font-size:.68rem; color:var(--accent2); transition:background .2s,border-color .2s; }
  .r-chip:hover { background:rgba(61,126,255,0.14); border-color:var(--accent); }
  .resume-acts { display:flex; flex-direction:column; gap:.7rem; align-items:center; position:relative; z-index:1; }

  /* FOOTER */
  .ftr { padding:2rem 3rem; border-top:1px solid rgba(61,126,255,0.07); display:flex; justify-content:space-between; align-items:center; position:relative; z-index:1; }
  .ftr-brand { font-family:var(--font-d); font-size:1.15rem; letter-spacing:.1em; color:var(--accent); }
  .ftr-txt { font-family:var(--font-m); font-size:.72rem; color:var(--muted); }

  .scroll-ind { position:absolute; bottom:2.5rem; left:50%; transform:translateX(-50%); display:flex; flex-direction:column; align-items:center; gap:.45rem; color:var(--muted); font-family:var(--font-m); font-size:.62rem; letter-spacing:.2em; text-transform:uppercase; animation:sb 2s ease-in-out infinite; }
  @keyframes sb { 0%,100%{transform:translateX(-50%) translateY(0)} 50%{transform:translateX(-50%) translateY(-7px)} }
  .scroll-line { width:1px; height:38px; background:linear-gradient(180deg,var(--cyan),transparent); }

  /* ANIMATE IN */
  .ain { opacity:0; transform:translateY(32px); transition:opacity .7s ease,transform .7s ease; }
  .ain.vis { opacity:1; transform:translateY(0); }
  .ain-l { opacity:0; transform:translateX(-32px); transition:opacity .7s ease,transform .7s ease; }
  .ain-l.vis { opacity:1; transform:translateX(0); }
  .ain-r { opacity:0; transform:translateX(32px); transition:opacity .7s ease,transform .7s ease; }
  .ain-r.vis { opacity:1; transform:translateX(0); }

  /* RESPONSIVE */
  @media(max-width:900px){
    .hero{flex-direction:column;text-align:center;padding:7rem 1.5rem 4rem;}
    .eyebrow{justify-content:center;}
    .hero-acts{justify-content:center;}
    .hero-panel{flex-direction:row;flex-wrap:wrap;justify-content:center;}
    .about-grid,.contact-grid{grid-template-columns:1fr;gap:2.5rem;}
    .hdr{padding:1rem 1.5rem;}
    .si{padding:4rem 1.5rem;}
    .stat-row{justify-content:center;}
    .ftr{flex-direction:column;gap:.5rem;text-align:center;}
    .resume-card{flex-direction:column;text-align:center;}
    .r-chips{justify-content:center;}
  }
  @media(max-width:640px){
    .nav-list{gap:1.1rem;}
    .hero-name{font-size:3.4rem;}
    .s-title{font-size:2.4rem;}
    .sk-grid{grid-template-columns:repeat(2,1fr);}
    .f-row{grid-template-columns:1fr;}
  }
`;

const skillCats = [
  { label:"Frontend", icon:"🖥️", skills:[
    {n:"React.js",ic:"⚛️"},{n:"JavaScript ES6+",ic:"🟡"},{n:"TypeScript",ic:"🔷"},
    {n:"HTML5 / CSS3",ic:"🌐"},{n:"SCSS (Sass)",ic:"🎨"},{n:"Redux Toolkit",ic:"🔄"},{n:"Bootstrap",ic:"🅱️"},
  ]},
  { label:"Mobile Development", icon:"📱", skills:[
    {n:"Flutter",ic:"💙"},{n:"Dart",ic:"🎯"},{n:"Cross-platform Dev",ic:"🔀"},
  ]},
  { label:"Backend", icon:"⚙️", skills:[
    {n:"Node.js",ic:"🟢"},{n:"Express.js",ic:"🚂"},{n:"REST API",ic:"🔌"},{n:"JWT Auth",ic:"🔐"},{n:"OAuth",ic:"🛡️"},
  ]},
  { label:"Database & ORM", icon:"🗄️", skills:[
    {n:"MySQL",ic:"🐬"},{n:"Sequelize ORM",ic:"🔗"},{n:"DB Design",ic:"🏛️"},
  ]},
  { label:"Tools & Platforms", icon:"🛠️", skills:[
    {n:"Git & GitHub",ic:"🐙"},{n:"Postman",ic:"📮"},{n:"VS Code",ic:"💻"},{n:"Figma",ic:"🎨"},{n:"AWS Basics",ic:"☁️"},{n:"Docker Basics",ic:"🐳"},
  ]},
  { label:"Collaboration", icon:"🤝", skills:[
    {n:"Git Workflows",ic:"🌿"},{n:"Agile / Scrum",ic:"📋"},{n:"Code Reviews",ic:"👁️"},{n:"Branching & PRs",ic:"🔀"},
  ]},
];

const competencies = [
  "Bug Fixing & Debugging","Feature Enhancement","Performance Optimization",
  "Responsive Design","Cross-browser Compatibility","Modern UI & Animations",
  "Application Upgrades","Clean Code Practices","Problem Solving","Team Collaboration",
];

const projects = [
  { title:"Sales Automation", badge:"fl", bl:"Flutter", desc:"Cross-platform mobile app automating sales workflows for field teams with real-time sync and reporting.",
    hl:["Built with Flutter & Dart for Android/iOS","Lead tracking, follow-up reminders & reports","Real-time REST API data sync","Offline mode with local caching","JWT-based authentication"],
    tech:["Flutter","Dart","REST API","JWT","MySQL"] },
  { title:"HRMS", badge:"fl", bl:"Flutter", desc:"Complete Human Resource Management System — employees, attendance, payroll, and leave in one cross-platform app.",
    hl:["Employee onboarding, leave & attendance module","Payroll processing with summary reports","Role-based access: Admin / HR / Employee","Node.js + Express backend with Sequelize ORM","MySQL DB with migrations & associations"],
    tech:["Flutter","Node.js","Express.js","MySQL","Sequelize"] },
  { title:"Fingertip", badge:"rx", bl:"React", desc:"Smart business management web platform with analytics dashboard, modular UI, and full backend integration.",
    hl:["React.js + Redux Toolkit + TypeScript","Interactive dashboard with KPIs & charts","Module-based responsive UI with SCSS","REST API integration with Node.js backend","JWT auth with role-based access control"],
    tech:["React.js","Redux","TypeScript","SCSS","Node.js","JWT"] },
];

const navItems = [
  {label:"Home",href:"#home",n:"01"},{label:"Skills",href:"#skills",n:"02"},
  {label:"Projects",href:"#projects",n:"03"},{label:"About",href:"#about",n:"04"},
  {label:"Contact",href:"#contact",n:"05"},
];

/* ── Particle Canvas ── */
function Particles() {
  const ref = useRef<HTMLCanvasElement | null>(null);
  useEffect(() => {
    const c = ref.current;
    if (!c) return;

    const ctx = c.getContext("2d");
    if (!ctx) return;

    let W = window.innerWidth, H = window.innerHeight;
    c.width = W; c.height = H;
    const onResize = () => { W = window.innerWidth; H = window.innerHeight; c.width = W; c.height = H; };
    window.addEventListener("resize", onResize);
    const pts = Array.from({length:55}, () => ({ x:Math.random()*W, y:Math.random()*H, vx:(Math.random()-.5)*.35, vy:(Math.random()-.5)*.35, r:Math.random()*1.4+.4 }));
    let mx = -999, my = -999;
    const onMove = (e: MouseEvent) => { mx = e.clientX; my = e.clientY; };
    window.addEventListener("mousemove", onMove);
    let raf: number | null = null;
    const draw = () => {
      ctx.clearRect(0,0,W,H);
      pts.forEach(p => {
        p.x += p.vx; p.y += p.vy;
        if (p.x<0) p.x=W; if (p.x>W) p.x=0;
        if (p.y<0) p.y=H; if (p.y>H) p.y=0;
        ctx.beginPath(); ctx.arc(p.x,p.y,p.r,0,Math.PI*2);
        ctx.fillStyle="rgba(61,126,255,0.45)"; ctx.fill();
      });
      for (let i=0;i<pts.length;i++) {
        for (let j=i+1;j<pts.length;j++) {
          const dx=pts[i].x-pts[j].x, dy=pts[i].y-pts[j].y, d=Math.hypot(dx,dy);
          if (d<110) { ctx.beginPath(); ctx.moveTo(pts[i].x,pts[i].y); ctx.lineTo(pts[j].x,pts[j].y); ctx.strokeStyle=`rgba(61,126,255,${.12*(1-d/110)})`; ctx.lineWidth=.5; ctx.stroke(); }
        }
        const dx=pts[i].x-mx, dy=pts[i].y-my, d=Math.hypot(dx,dy);
        if (d<130) { ctx.beginPath(); ctx.moveTo(pts[i].x,pts[i].y); ctx.lineTo(mx,my); ctx.strokeStyle=`rgba(0,229,255,${.2*(1-d/130)})`; ctx.lineWidth=.65; ctx.stroke(); }
      }
      raf = requestAnimationFrame(draw);
    };
    draw();
    return () => { if (raf !== null) cancelAnimationFrame(raf); window.removeEventListener("resize",onResize); window.removeEventListener("mousemove",onMove); };
  }, []);
  return <canvas ref={ref} id="pcvs" />;
}

/* ── Cursor ── */
function useCursor() {
  const dot = useRef<HTMLDivElement | null>(null), ring = useRef<HTMLDivElement | null>(null);
  const pos = useRef({x:0,y:0}), rpos = useRef({x:0,y:0});
  useEffect(() => {
    const move = (e: MouseEvent) => { pos.current={x:e.clientX,y:e.clientY}; if(dot.current){dot.current.style.left=e.clientX+"px";dot.current.style.top=e.clientY+"px";} };
    const over = (e: MouseEvent) => { const t=e.target; if(t instanceof Element&&t.closest("a,button,.btn,.sk-tag,.proj-card,.hl-bar,.ci-item,.stat-card,.comp-item")) ring.current?.classList.add("on"); else ring.current?.classList.remove("on"); };
    let raf: number | null = null; const lerp=(a:number,b:number,t:number)=>a+(b-a)*t;
    const tick = () => { rpos.current.x=lerp(rpos.current.x,pos.current.x,.1); rpos.current.y=lerp(rpos.current.y,pos.current.y,.1); if(ring.current){ring.current.style.left=rpos.current.x+"px";ring.current.style.top=rpos.current.y+"px";} raf=requestAnimationFrame(tick); };
    tick(); window.addEventListener("mousemove",move); window.addEventListener("mouseover",over);
    return () => { if (raf !== null) cancelAnimationFrame(raf); window.removeEventListener("mousemove",move); window.removeEventListener("mouseover",over); };
  }, []);
  return { dot, ring };
}

/* ── Scroll Reveal ── */
function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll(".ain,.ain-l,.ain-r");
    const obs = new IntersectionObserver(entries => { entries.forEach((e,i)=>{ if(e.isIntersecting) setTimeout(()=>e.target.classList.add("vis"),i*70); }); },{threshold:.08});
    els.forEach(el=>obs.observe(el)); return ()=>obs.disconnect();
  },[]);
}

/* ── Typewriter ── */
function useTypewriter(phrases: string[]) {
  const [text,setText] = useState(""); const [pi,setPi] = useState(0); const [del,setDel] = useState(false);
  useEffect(()=>{
    const full=phrases[pi]; let t: ReturnType<typeof setTimeout> | undefined;
    if(!del&&text.length<full.length) t=setTimeout(()=>setText(full.slice(0,text.length+1)),65);
    else if(!del&&text.length===full.length) t=setTimeout(()=>setDel(true),1800);
    else if(del&&text.length>0) t=setTimeout(()=>setText(text.slice(0,-1)),35);
    else if(del&&text.length===0) { setDel(false); setPi((pi+1)%phrases.length); }
    return ()=>clearTimeout(t);
  },[text,del,pi,phrases]);
  return text;
}

/* ── Counter ── */
type CounterProps = {
  target: number;
  suffix?: string;
};

function Counter({ target, suffix = "" }: CounterProps) {
  const [v,setV] = useState(0); const ref = useRef<HTMLSpanElement | null>(null);
  useEffect(()=>{
    const obs = new IntersectionObserver(entries=>{
      if(entries[0].isIntersecting){ let s=0; const step=()=>{ s+=Math.ceil((target-s)/8)||1; if(s>=target){setV(target);return;} setV(s); requestAnimationFrame(step); }; requestAnimationFrame(step); obs.disconnect(); }
    },{threshold:.5});
    if(ref.current) obs.observe(ref.current); return ()=>obs.disconnect();
  },[target]);
  return <span ref={ref}>{v}{suffix}</span>;
}

/* ── Magnetic Button ── */
type MagBtnProps = {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  href?: string;
  style?: CSSProperties;
};

function MagBtn({ children, className, onClick, href, style }: MagBtnProps) {
  const anchorRef = useRef<HTMLAnchorElement | null>(null);
  const buttonRef = useRef<HTMLButtonElement | null>(null);
  const mm = (e: ReactMouseEvent<HTMLAnchorElement | HTMLButtonElement>) => {
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    el.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.18}px,${(e.clientY - r.top - r.height / 2) * 0.18}px)`;
  };
  const ml = (e: ReactMouseEvent<HTMLAnchorElement | HTMLButtonElement>) => {
    e.currentTarget.style.transform = "translate(0,0)";
  };
  const sharedProps = { className: `btn btn-shine ${className || ""}`, onMouseMove: mm, onMouseLeave: ml, style };
  return href
    ? <a href={href} ref={anchorRef} {...sharedProps}>{children}</a>
    : <button onClick={onClick} ref={buttonRef} {...sharedProps}>{children}</button>;
}

/* ── Contact Form ── */
type ContactFormData = {
  name: string;
  email: string;
  purpose: string;
  message: string;
};

type ContactFormErrors = Partial<Record<keyof ContactFormData, string>>;

function ContactForm() {
  const [form,setForm] = useState<ContactFormData>({name:"",email:"",purpose:"",message:""});
  const [errors,setErrors] = useState<ContactFormErrors>({}); const [submitted,setSubmitted] = useState(false); const [loading,setLoading] = useState(false);
  const validate = (): ContactFormErrors => { const e: ContactFormErrors = {}; if(!form.name.trim())e.name="Name is required"; if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))e.email="Valid email required"; if(!form.purpose)e.purpose="Select a purpose"; if(form.message.length<20)e.message="At least 20 characters"; return e; };
  const change = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => { const field = e.target.name as keyof ContactFormData; setForm(p=>({...p,[field]:e.target.value})); if(errors[field]) setErrors(p=>({...p,[field]:""})); };
  const submit = () => { const e=validate(); if(Object.keys(e).length){setErrors(e);return;} setLoading(true); const s=encodeURIComponent(`[${form.purpose}] Message from ${form.name}`); const b=encodeURIComponent(`Hi Dharshini,\n\n${form.message}\n\nBest regards,\n${form.name}\n${form.email}`); window.location.href=`mailto:dharshinidd567@gmail.com?subject=${s}&body=${b}`; setTimeout(()=>{setLoading(false);setSubmitted(true);},800); };
  if(submitted) return <div className="c-form-box"><h3>Start a Project</h3><div className="fsuccess"><span style={{fontSize:"2.2rem"}}>✅</span><div style={{color:"var(--white)",fontFamily:"var(--font-b)",fontSize:"1rem"}}>Message sent — Thank you, {form.name}!</div><div>Your email client has been opened.</div></div></div>;
  return (
    <div className="c-form-box">
      <h3>Start a Project</h3>
      <p>Fill out the form and I'll get back to you within 24 hours.</p>
      <div className="f-row">
        <div className="fg"><label className="flbl">Your Name</label><input className="finp" name="name" placeholder="John Doe" value={form.name} onChange={change}/>{errors.name&&<div className="ferr">⚠ {errors.name}</div>}</div>
        <div className="fg"><label className="flbl">Email</label><input className="finp" name="email" type="email" placeholder="john@company.com" value={form.email} onChange={change}/>{errors.email&&<div className="ferr">⚠ {errors.email}</div>}</div>
      </div>
      <div className="fg">
        <label className="flbl">Purpose</label>
        <select className="fsel" name="purpose" value={form.purpose} onChange={change}>
          <option value="">Select purpose...</option>
          <option value="Job Opportunity">💼 Job Opportunity</option>
          <option value="Flutter Project">💙 Flutter Project</option>
          <option value="React Project">⚛️ React Project</option>
          <option value="Full Stack Project">🔧 Full Stack Project</option>
          <option value="Freelance">🚀 Freelance Work</option>
          <option value="Collaboration">🤝 Collaboration</option>
          <option value="Other">💬 Other</option>
        </select>
        {errors.purpose&&<div className="ferr">⚠ {errors.purpose}</div>}
      </div>
      <div className="fg"><label className="flbl">Message</label><textarea className="ftxt" name="message" placeholder="Tell me about your project or opportunity..." value={form.message} onChange={change}/>{errors.message&&<div className="ferr">⚠ {errors.message}</div>}</div>
      <MagBtn className="btn-primary" onClick={submit} style={{width:"100%",justifyContent:"center",marginTop:".5rem"}}>{loading?"Opening Mail…":"Send Message →"}</MagBtn>
    </div>
  );
}

function doDownload() {
  const a = document.createElement("a");
  a.href = resumePdf;
  a.download = "Dharshini.S_Resume.pdf";
  a.click();
}

/* ══ MAIN ══ */
export default function Portfolio() {
  const { dot, ring } = useCursor();
  useReveal();
  const tw = useTypewriter(["{ React.js Developer }","{ Flutter Developer }","{ Full Stack Builder }","{ UI/UX Enthusiast }"]);

  return (
    <>
      <style>{styles}</style>
      <div className="c-dot" ref={dot} />
      <div className="c-ring" ref={ring} />
      <div className="noise" />
      <Particles />
      <div className="grid-bg" />

      {/* HEADER */}
      <header className="hdr">
        <div className="brand">DHARSHINI</div>
        <nav><ul className="nav-list">{navItems.map(it=><li key={it.href}><a href={it.href} className="nav-link" data-n={it.n}>{it.label}</a></li>)}</ul></nav>
      </header>

      {/* HERO */}
      <section id="home" className="hero-wrap">
        <div className="hero">
          <div className="hero-copy">
            <div className="badge"><span className="pulse"/>Available for opportunities</div>
            <div className="eyebrow">Junior Software Developer · 1 Year Experience</div>
            <h1 className="hero-name">
              <span className="l1">HELLO, I'M</span>
              <span className="l2">DHARSHINI</span>
            </h1>
            <p className="hero-role">{tw}<span className="tw-cur">|</span></p>
            <p className="hero-desc">I build scalable cross-platform mobile apps with Flutter and modern web applications with React.js — production-ready, clean, and delightful to use.</p>
            <div className="hero-acts">
              <MagBtn href="#projects" className="btn-primary">View Projects →</MagBtn>
              <MagBtn href="#contact" className="btn-ghost">Let's Talk</MagBtn>
              <MagBtn className="btn-dl" onClick={doDownload}>⬇ Resume</MagBtn>
            </div>
          </div>
          <div className="hero-panel">
            <AvatarIllustration />
            {/*
              <div className="av-img">👩‍💻</div>
            */}
            <div className="stat-row">
              <div className="stat-card"><div className="stat-n"><Counter target={1} suffix="+"/></div><div className="stat-l">Yrs Exp</div></div>
              <div className="stat-card"><div className="stat-n"><Counter target={3} suffix="+"/></div><div className="stat-l">Projects</div></div>
              <div className="stat-card"><div className="stat-n"><Counter target={20} suffix="+"/></div><div className="stat-l">Skills</div></div>
            </div>
          </div>
        </div>
        <div className="scroll-ind"><div className="scroll-line"/><span>Scroll</span></div>
      </section>

      {/* SKILLS */}
      <section id="skills" className="sw skills-sec">
        <div className="si">
          <div className="s-lbl ain">Capabilities</div>
          <h2 className="s-title ain">Technical <em>Skills</em></h2>
          {skillCats.map((cat,ci)=>(
            <div key={cat.label} className="cat-block ain" style={{transitionDelay:`${ci*55}ms`}}>
              <div className="cat-title">{cat.icon} {cat.label}</div>
              <div className="sk-grid">
                {cat.skills.map((sk,si)=>(
                  <div key={sk.n} className="sk-tag" style={{transitionDelay:`${si*30}ms`}}>
                    <span className="sk-ic">{sk.ic}</span><span className="sk-nm">{sk.n}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
          <div className="cat-block ain" style={{transitionDelay:"330ms"}}>
            <div className="cat-title">🎯 Core Competencies</div>
            <div className="comp-grid">
              {competencies.map(c=><div key={c} className="comp-item"><span className="comp-dot"/>{c}</div>)}
            </div>
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="sw proj-sec">
        <div className="si">
          <div className="s-lbl ain">Showcase</div>
          <h2 className="s-title ain">Real-World <em>Projects</em></h2>
          <div className="proj-grid">
            {projects.map((p,i)=>(
              <article key={p.title} className="proj-card ain" style={{transitionDelay:`${i*90}ms`}}>
                <span className="proj-n">0{i+1}</span>
                <div className={`proj-bdg ${p.badge==="fl"?"bdg-fl":"bdg-rx"}`}>{p.badge==="fl"?"💙":"⚛️"} {p.bl}</div>
                <h3 className="proj-title">{p.title}</h3>
                <p className="proj-desc">{p.desc}</p>
                <ul className="proj-hl">{p.hl.map((h,hi)=><li key={hi}>{h}</li>)}</ul>
                <div className="proj-tech">{p.tech.map(t=><span key={t} className="t-tag">{t}</span>)}</div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="sw about-sec">
        <div className="si">
          <div className="s-lbl ain">Background</div>
          <h2 className="s-title ain">About <em>Me</em></h2>
          <div className="about-grid">
            <div className="about-text ain-l">
              <p>I'm a junior software developer with <strong>1 year of experience</strong> at KnowledgeQ Interactive Consultancy Services. Specializing in <strong>React.js</strong> web apps, <strong>Flutter</strong> mobile apps, and <strong>Node.js</strong> backend services.</p>
              <p>I work across the full stack — UI components, REST APIs, auth systems, and database design. <strong>Strong in building real-time, scalable applications with clean UI/UX.</strong></p>
              <div className="edu-block">
                <div className="edu-lbl">Education</div>
                <div className="edu-deg">B.Sc. Computer Science</div>
                <div className="edu-sch">APA Arts and Science College, Palani</div>
                <div className="edu-yr">2021 – 2024</div>
              </div>
            </div>
            <div>
              {[{ic:"⚡",t:"Fast Learner",d:"Rapidly adapts to new tools, frameworks, and codebases."},{ic:"🤝",t:"Team Player",d:"Communicates clearly and collaborates with cross-functional teams."},{ic:"🧠",t:"Problem Solver",d:"Breaks complex challenges into clean, well-structured solutions."},{ic:"🚀",t:"Shipping Mindset",d:"Balances quality with speed — building production-ready features."}].map((h,i)=>(
                <div key={h.t} className="hl-bar ain" style={{transitionDelay:`${i*90}ms`}}>
                  <span className="hl-ic">{h.ic}</span>
                  <div><strong>{h.t}</strong><p>{h.d}</p></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* RESUME */}
      <section className="sw resume-sec">
        <div className="si">
          <div className="resume-card ain">
            <div className="resume-info">
              <h3>Download My <em style={{fontStyle:"normal",color:"var(--cyan)"}}>Resume</em></h3>
              <p>ATS-optimized resume covering skills, real-world projects, and experience — ready to share with top company recruiters.</p>
              <div className="r-chips">
                <span className="r-chip">⚛️ React Developer</span>
                <span className="r-chip">💙 Flutter Developer</span>
                <span className="r-chip">🔧 Full Stack</span>
                <span className="r-chip">📅 1 Year Exp</span>
              </div>
            </div>
            <div className="resume-acts">
              <MagBtn className="btn-primary" onClick={doDownload} style={{minWidth:200,justifyContent:"center"}}>⬇ Download Resume</MagBtn>
              <MagBtn href="mailto:dharshinidd567@gmail.com" className="btn-ghost" style={{minWidth:200,justifyContent:"center"}}>✉ Email Directly</MagBtn>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="sw contact-sec">
        <div className="si">
          <div className="s-lbl ain">Connect</div>
          <h2 className="s-title ain">Let's <em>Build</em> Together</h2>
          <div className="contact-grid">
            <div className="ain-l">
              <p style={{color:"var(--muted)",fontSize:"1.02rem",lineHeight:1.82,marginBottom:"1rem"}}>Open to <strong style={{color:"var(--white)"}}>junior developer roles</strong>, freelance React & Flutter projects, and collaborations.</p>
              <ul className="ci-list">
                <li className="ci-item"><span className="ci-ic">✉️</span><div><span className="ci-lbl">Email</span><span className="ci-val"><a href="mailto:dharshinidd567@gmail.com">dharshinidd567@gmail.com</a></span></div></li>
                <li className="ci-item"><span className="ci-ic">📞</span><div><span className="ci-lbl">Phone</span><span className="ci-val">9384494199</span></div></li>
                <li className="ci-item"><span className="ci-ic">📍</span><div><span className="ci-lbl">Location</span><span className="ci-val">Coimbatore, India</span></div></li>
                <li className="ci-item"><span className="ci-ic">💼</span><div><span className="ci-lbl">Open To</span><span className="ci-val">Jobs · Freelance · Collaboration</span></div></li>
              </ul>
            </div>
            <div className="ain-r"><ContactForm/></div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="ftr">
        <div className="ftr-brand">React Developer | Flutter Developer</div>
        <div className="ftr-txt">© {new Date().getFullYear()} Dharshini | Built with React & TypeScript</div>
      </footer>
    </>
  );
}
