import { useState, useEffect, useRef } from "react";

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Rajdhani:wght@300;400;500;600;700&family=Space+Mono:wght@400;700&display=swap');

  :root {
    --venom-black: #030509;
    --venom-dark: #080d14;
    --venom-surface: #0c1220;
    --venom-blue: #0a1628;
    --ink: #0d0d12;
    --white: #e8eeff;
    --white-muted: #8899bb;
    --accent: #4f7fff;
    --accent-bright: #7aa3ff;
    --accent-glow: rgba(79,127,255,0.35);
    --venom-purple: #6e3bff;
    --venom-cyan: #00e5ff;
    --red: #ff2d55;
    --border: rgba(79,127,255,0.12);
    --radius: 20px;
    --font-display: 'Bebas Neue', sans-serif;
    --font-body: 'Rajdhani', sans-serif;
    --font-mono: 'Space Mono', monospace;
  }

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  html { scroll-behavior: smooth; }

  body {
    background: var(--venom-black);
    color: var(--white);
    font-family: var(--font-body);
    overflow-x: hidden;
    line-height: 1.6;
    cursor: none;
  }

  a { color: var(--accent); text-decoration: none; }

  /* ─── CUSTOM CURSOR ─── */
  .cursor-dot {
    width: 8px; height: 8px;
    background: var(--venom-cyan);
    border-radius: 50%;
    position: fixed; top: 0; left: 0;
    pointer-events: none; z-index: 9999;
    transform: translate(-50%,-50%);
    transition: transform 0.05s;
    box-shadow: 0 0 12px var(--venom-cyan), 0 0 24px rgba(0,229,255,0.4);
  }
  .cursor-ring {
    width: 36px; height: 36px;
    border: 1.5px solid rgba(79,127,255,0.6);
    border-radius: 50%;
    position: fixed; top: 0; left: 0;
    pointer-events: none; z-index: 9998;
    transform: translate(-50%,-50%);
    transition: transform 0.12s ease, width 0.2s, height 0.2s, opacity 0.2s;
  }
  .cursor-ring.hovered {
    width: 60px; height: 60px;
    background: rgba(79,127,255,0.08);
    border-color: var(--accent-bright);
  }

  /* ─── NOISE OVERLAY ─── */
  .noise {
    position: fixed; inset: 0; z-index: 1000; pointer-events: none;
    opacity: 0.028;
    background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E");
    background-size: 200px;
  }

  /* ─── ANIMATED BACKGROUND ─── */
  .bg-orbs {
    position: fixed; inset: 0; overflow: hidden; z-index: 0; pointer-events: none;
  }
  .orb {
    position: absolute; border-radius: 50%; filter: blur(120px);
    animation: orbFloat 18s ease-in-out infinite;
  }
  .orb-1 { width: 600px; height: 600px; background: radial-gradient(circle, rgba(79,127,255,0.12) 0%, transparent 70%); top: -200px; left: -200px; animation-delay: 0s; }
  .orb-2 { width: 500px; height: 500px; background: radial-gradient(circle, rgba(110,59,255,0.1) 0%, transparent 70%); top: 40%; right: -150px; animation-delay: -6s; }
  .orb-3 { width: 400px; height: 400px; background: radial-gradient(circle, rgba(0,229,255,0.06) 0%, transparent 70%); bottom: -100px; left: 30%; animation-delay: -12s; }
  @keyframes orbFloat {
    0%, 100% { transform: translate(0,0) scale(1); }
    33% { transform: translate(40px,-30px) scale(1.05); }
    66% { transform: translate(-20px,40px) scale(0.95); }
  }

  /* ─── GRID LINES ─── */
  .grid-overlay {
    position: fixed; inset: 0; z-index: 0; pointer-events: none;
    background-image:
      linear-gradient(rgba(79,127,255,0.025) 1px, transparent 1px),
      linear-gradient(90deg, rgba(79,127,255,0.025) 1px, transparent 1px);
    background-size: 80px 80px;
  }

  /* ─── HEADER ─── */
  .site-header {
    position: fixed; top: 0; left: 0; right: 0; z-index: 500;
    display: flex; align-items: center; justify-content: space-between;
    padding: 1.2rem 3rem;
    background: rgba(3,5,9,0.75);
    backdrop-filter: blur(24px);
    border-bottom: 1px solid rgba(79,127,255,0.08);
    animation: slideDown 0.8s ease forwards;
  }
  @keyframes slideDown { from { transform: translateY(-100%); opacity: 0; } to { transform: translateY(0); opacity: 1; } }

  .brand {
    font-family: var(--font-display);
    font-size: 1.8rem;
    letter-spacing: 0.12em;
    background: linear-gradient(135deg, var(--accent-bright), var(--venom-cyan));
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    position: relative;
  }
  .brand::after {
    content: ''; position: absolute; bottom: -4px; left: 0; right: 0;
    height: 1px;
    background: linear-gradient(90deg, var(--accent), transparent);
  }

  .nav-list { display: flex; gap: 2rem; list-style: none; }
  .nav-link {
    font-family: var(--font-mono); font-size: 0.75rem;
    color: var(--white-muted); letter-spacing: 0.1em;
    text-transform: uppercase;
    position: relative; transition: color 0.3s;
    cursor: none;
  }
  .nav-link::before {
    content: attr(data-num);
    color: var(--accent); margin-right: 0.4em; font-size: 0.65rem;
  }
  .nav-link::after {
    content: ''; position: absolute; bottom: -4px; left: 0; right: 100%;
    height: 1px; background: var(--venom-cyan);
    transition: right 0.3s ease;
  }
  .nav-link:hover { color: var(--white); }
  .nav-link:hover::after { right: 0; }

  /* ─── HERO ─── */
  .hero-section {
    min-height: 100vh; display: flex; align-items: center;
    padding: 8rem 3rem 5rem;
    position: relative; z-index: 1;
    max-width: 1200px; margin: 0 auto;
    gap: 4rem;
  }

  .hero-copy { flex: 1.4; animation: heroIn 1s 0.3s ease both; }
  @keyframes heroIn { from { opacity: 0; transform: translateX(-50px); } to { opacity: 1; transform: translateX(0); } }

  .hero-eyebrow {
    font-family: var(--font-mono); font-size: 0.75rem; letter-spacing: 0.25em;
    text-transform: uppercase; color: var(--venom-cyan);
    display: flex; align-items: center; gap: 0.75rem; margin-bottom: 1.5rem;
  }
  .hero-eyebrow::before {
    content: ''; width: 40px; height: 1px; background: var(--venom-cyan);
    box-shadow: 0 0 8px var(--venom-cyan);
  }

  .hero-name {
    font-family: var(--font-display);
    font-size: clamp(4.5rem, 8vw, 8rem);
    line-height: 0.92; letter-spacing: 0.03em;
    margin-bottom: 1rem;
    position: relative;
  }
  .hero-name .line1 {
    display: block; color: var(--white);
    animation: textReveal 0.8s 0.5s ease both;
  }
  .hero-name .line2 {
    display: block;
    background: linear-gradient(135deg, var(--accent), var(--venom-cyan), var(--venom-purple));
    background-size: 200% 200%;
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    animation: textReveal 0.8s 0.7s ease both, gradShift 4s 1.5s ease infinite;
  }
  @keyframes textReveal { from { opacity: 0; transform: translateY(30px); clip-path: inset(0 0 100% 0); } to { opacity: 1; transform: translateY(0); clip-path: inset(0 0 0% 0); } }
  @keyframes gradShift { 0%,100% { background-position: 0% 50%; } 50% { background-position: 100% 50%; } }

  .hero-role {
    font-family: var(--font-mono); font-size: 0.95rem; color: var(--accent-bright);
    margin-bottom: 1.5rem; letter-spacing: 0.05em;
    animation: textReveal 0.8s 0.9s ease both;
  }
  .hero-role span { color: var(--venom-cyan); }

  .hero-desc {
    font-size: 1.15rem; color: var(--white-muted); max-width: 500px;
    line-height: 1.75; margin-bottom: 2.5rem; font-weight: 400;
    animation: textReveal 0.8s 1.1s ease both;
  }

  .hero-actions {
    display: flex; gap: 1rem; flex-wrap: wrap;
    animation: textReveal 0.8s 1.3s ease both;
  }

  /* ─── BUTTONS ─── */
  .btn {
    display: inline-flex; align-items: center; gap: 0.5rem;
    padding: 0.85rem 2rem; border-radius: 4px;
    font-family: var(--font-mono); font-size: 0.8rem; font-weight: 700;
    letter-spacing: 0.12em; text-transform: uppercase;
    cursor: none; position: relative; overflow: hidden;
    transition: transform 0.2s, box-shadow 0.3s;
    border: 1px solid transparent;
  }
  .btn::before {
    content: ''; position: absolute; inset: 0;
    background: linear-gradient(135deg, transparent 0%, rgba(255,255,255,0.06) 100%);
    opacity: 0; transition: opacity 0.3s;
  }
  .btn:hover::before { opacity: 1; }
  .btn:hover { transform: translateY(-2px); }
  .btn-primary {
    background: linear-gradient(135deg, var(--accent), var(--venom-purple));
    color: #fff;
    box-shadow: 0 0 24px rgba(79,127,255,0.3);
  }
  .btn-primary:hover { box-shadow: 0 0 40px rgba(79,127,255,0.5), 0 0 80px rgba(79,127,255,0.2); }
  .btn-ghost {
    background: transparent;
    border-color: rgba(79,127,255,0.4);
    color: var(--accent-bright);
  }
  .btn-ghost:hover { border-color: var(--venom-cyan); color: var(--venom-cyan); box-shadow: 0 0 20px rgba(0,229,255,0.15), inset 0 0 20px rgba(0,229,255,0.05); }

  /* ─── HERO PANEL (avatar + stats) ─── */
  .hero-panel {
    flex: 1; display: flex; flex-direction: column; align-items: center; gap: 2rem;
    animation: heroIn 1s 0.5s ease both;
  }

  .avatar-wrapper {
    position: relative; width: 260px; height: 260px;
  }
  .avatar-ring {
    position: absolute; inset: -12px; border-radius: 50%;
    background: conic-gradient(from 0deg, var(--accent), var(--venom-cyan), var(--venom-purple), var(--accent));
    animation: spinRing 6s linear infinite;
    padding: 2px;
  }
  .avatar-ring-inner {
    width: 100%; height: 100%; border-radius: 50%; background: var(--venom-black);
  }
  @keyframes spinRing { to { transform: rotate(360deg); } }
  .avatar-glow {
    position: absolute; inset: -30px; border-radius: 50%;
    background: radial-gradient(circle, rgba(79,127,255,0.2) 0%, transparent 70%);
    animation: glowPulse 3s ease-in-out infinite;
  }
  @keyframes glowPulse { 0%,100% { opacity: 0.5; transform: scale(1); } 50% { opacity: 1; transform: scale(1.1); } }
  .avatar-img {
    width: 100%; height: 100%; border-radius: 50%; object-fit: cover;
    position: relative; z-index: 2;
    border: 3px solid rgba(79,127,255,0.2);
    background: linear-gradient(135deg, var(--venom-surface), var(--venom-blue));
    display: flex; align-items: center; justify-content: center;
    font-size: 5rem;
  }

  .stat-row { display: flex; gap: 1.5rem; }
  .stat-card {
    flex: 1; background: rgba(12,18,32,0.8); border: 1px solid var(--border);
    border-radius: 12px; padding: 1.25rem 1rem; text-align: center;
    backdrop-filter: blur(12px);
    transition: border-color 0.3s, box-shadow 0.3s;
  }
  .stat-card:hover { border-color: var(--accent); box-shadow: 0 0 24px rgba(79,127,255,0.15); }
  .stat-num {
    font-family: var(--font-display); font-size: 2.2rem; letter-spacing: 0.05em;
    background: linear-gradient(135deg, var(--venom-cyan), var(--accent));
    -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;
  }
  .stat-label { font-family: var(--font-mono); font-size: 0.65rem; color: var(--white-muted); letter-spacing: 0.1em; text-transform: uppercase; }

  /* ─── SECTION COMMON ─── */
  .section-wrapper { position: relative; z-index: 1; }
  .section-inner { max-width: 1200px; margin: 0 auto; padding: 6rem 3rem; }
  .section-label {
    font-family: var(--font-mono); font-size: 0.7rem; letter-spacing: 0.3em;
    text-transform: uppercase; color: var(--venom-cyan);
    display: flex; align-items: center; gap: 1rem; margin-bottom: 1rem;
  }
  .section-label::before { content: ''; height: 1px; width: 50px; background: var(--venom-cyan); box-shadow: 0 0 8px var(--venom-cyan); }
  .section-label::after { content: ''; height: 1px; flex: 1; background: linear-gradient(90deg, rgba(0,229,255,0.3), transparent); }
  .section-title {
    font-family: var(--font-display); font-size: clamp(2.8rem, 4vw, 4rem);
    letter-spacing: 0.04em; line-height: 1; margin-bottom: 3rem;
    color: var(--white);
  }
  .section-title em { font-style: normal; color: var(--accent-bright); }

  /* ─── SKILLS ─── */
  .skills-section { background: linear-gradient(180deg, var(--venom-black) 0%, var(--venom-dark) 100%); }
  .skill-grid {
    display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1rem;
  }
  .skill-card {
    background: rgba(12,18,32,0.7); border: 1px solid var(--border);
    border-radius: 16px; padding: 1.5rem 1.25rem;
    transition: transform 0.3s, border-color 0.3s, box-shadow 0.3s;
    backdrop-filter: blur(8px); position: relative; overflow: hidden;
    cursor: none;
  }
  .skill-card::before {
    content: ''; position: absolute; top: 0; left: 0; right: 0; height: 2px;
    background: linear-gradient(90deg, var(--accent), var(--venom-cyan));
    transform: scaleX(0); transform-origin: left; transition: transform 0.4s;
  }
  .skill-card:hover::before { transform: scaleX(1); }
  .skill-card:hover {
    transform: translateY(-6px);
    border-color: rgba(79,127,255,0.35);
    box-shadow: 0 20px 60px rgba(0,0,0,0.4), 0 0 30px rgba(79,127,255,0.1);
  }
  .skill-icon { font-size: 2rem; margin-bottom: 0.75rem; display: block; }
  .skill-name { font-family: var(--font-body); font-size: 1.1rem; font-weight: 700; display: block; margin-bottom: 0.3rem; color: var(--white); }
  .skill-cat { font-family: var(--font-mono); font-size: 0.7rem; letter-spacing: 0.1em; text-transform: uppercase; color: var(--accent); }
  .skill-bar-track { height: 3px; background: rgba(79,127,255,0.1); border-radius: 2px; margin-top: 1rem; }
  .skill-bar-fill {
    height: 100%; border-radius: 2px;
    background: linear-gradient(90deg, var(--accent), var(--venom-cyan));
    box-shadow: 0 0 8px rgba(0,229,255,0.5);
    transition: width 1.2s cubic-bezier(0.4,0,0.2,1);
  }

  /* ─── PROJECTS ─── */
  .projects-section { background: var(--venom-dark); }
  .project-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 1.5rem; }
  .project-card {
    background: rgba(12,18,32,0.8); border: 1px solid var(--border);
    border-radius: 20px; padding: 2rem;
    display: flex; flex-direction: column; gap: 1rem;
    transition: transform 0.4s cubic-bezier(0.34,1.56,0.64,1), box-shadow 0.4s, border-color 0.3s;
    position: relative; overflow: hidden; cursor: none;
    backdrop-filter: blur(12px);
  }
  .project-card::after {
    content: ''; position: absolute; inset: 0; border-radius: 20px;
    background: linear-gradient(135deg, rgba(79,127,255,0.04), rgba(110,59,255,0.04));
    opacity: 0; transition: opacity 0.4s;
  }
  .project-card:hover::after { opacity: 1; }
  .project-card:hover {
    transform: translateY(-8px) scale(1.01);
    border-color: rgba(79,127,255,0.3);
    box-shadow: 0 30px 80px rgba(0,0,0,0.5), 0 0 40px rgba(79,127,255,0.12);
  }
  .project-num {
    font-family: var(--font-display); font-size: 3.5rem; color: rgba(79,127,255,0.08);
    line-height: 1; letter-spacing: 0.05em; position: absolute; top: 1rem; right: 1.5rem;
  }
  .project-title { font-family: var(--font-body); font-size: 1.4rem; font-weight: 700; color: var(--white); position: relative; z-index: 1; }
  .project-desc { color: var(--white-muted); font-size: 0.95rem; line-height: 1.7; flex: 1; position: relative; z-index: 1; }
  .project-tech { display: flex; flex-wrap: wrap; gap: 0.5rem; position: relative; z-index: 1; }
  .tech-tag {
    background: rgba(79,127,255,0.1); border: 1px solid rgba(79,127,255,0.2);
    color: var(--accent-bright); padding: 0.3rem 0.75rem;
    border-radius: 4px; font-family: var(--font-mono); font-size: 0.7rem; letter-spacing: 0.05em;
  }
  .project-link-row { display: flex; align-items: center; justify-content: space-between; position: relative; z-index: 1; margin-top: auto; }
  .project-cta {
    font-family: var(--font-mono); font-size: 0.75rem; letter-spacing: 0.1em;
    text-transform: uppercase; color: var(--venom-cyan);
    display: flex; align-items: center; gap: 0.4rem;
    transition: gap 0.3s; cursor: none;
  }
  .project-card:hover .project-cta { gap: 0.8rem; }

  /* ─── ABOUT ─── */
  .about-section { background: var(--venom-black); }
  .about-grid { display: grid; grid-template-columns: 1.4fr 1fr; gap: 4rem; align-items: start; }
  .about-text p { color: var(--white-muted); font-size: 1.05rem; line-height: 1.8; margin-bottom: 1.25rem; }
  .about-text strong { color: var(--white); }
  .highlight-bar {
    display: flex; align-items: flex-start; gap: 1rem;
    padding: 1.25rem; background: rgba(12,18,32,0.8); border: 1px solid var(--border);
    border-radius: 14px; margin-bottom: 1rem;
    transition: border-color 0.3s, transform 0.3s;
    cursor: none;
  }
  .highlight-bar:hover { border-color: var(--accent); transform: translateX(6px); }
  .highlight-icon { font-size: 1.4rem; flex-shrink: 0; margin-top: 0.1rem; }
  .highlight-bar strong { display: block; font-size: 1rem; font-weight: 700; color: var(--white); margin-bottom: 0.3rem; }
  .highlight-bar p { color: var(--white-muted); font-size: 0.9rem; margin: 0; }
  .edu-block {
    margin-top: 1.5rem; padding: 1.5rem;
    background: linear-gradient(135deg, rgba(79,127,255,0.06), rgba(110,59,255,0.06));
    border: 1px solid rgba(79,127,255,0.15); border-radius: 16px;
  }
  .edu-label { font-family: var(--font-mono); font-size: 0.7rem; color: var(--venom-cyan); letter-spacing: 0.15em; text-transform: uppercase; margin-bottom: 0.5rem; }
  .edu-degree { font-size: 1.05rem; font-weight: 700; color: var(--white); }
  .edu-school { color: var(--accent-bright); font-size: 0.95rem; }
  .edu-year { font-family: var(--font-mono); font-size: 0.8rem; color: var(--white-muted); margin-top: 0.25rem; }

  /* ─── CONTACT ─── */
  .contact-section { background: var(--venom-dark); }
  .contact-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 4rem; align-items: center; }
  .contact-info-list { list-style: none; padding: 0; margin: 1.5rem 0 2rem; display: grid; gap: 1rem; }
  .contact-info-item {
    display: flex; align-items: center; gap: 1rem;
    padding: 1rem 1.25rem; background: rgba(12,18,32,0.8);
    border: 1px solid var(--border); border-radius: 12px;
    transition: border-color 0.3s, box-shadow 0.3s;
  }
  .contact-info-item:hover { border-color: var(--venom-cyan); box-shadow: 0 0 20px rgba(0,229,255,0.08); }
  .contact-icon { font-size: 1.2rem; }
  .contact-label { font-family: var(--font-mono); font-size: 0.65rem; letter-spacing: 0.1em; text-transform: uppercase; color: var(--white-muted); display: block; margin-bottom: 0.15rem; }
  .contact-val { color: var(--white); font-size: 1rem; font-weight: 600; }
  .contact-val a { color: var(--accent-bright); }

  .contact-cta-box {
    padding: 3rem; background: rgba(12,18,32,0.7); border: 1px solid var(--border);
    border-radius: 24px; backdrop-filter: blur(16px);
    text-align: center;
  }
  .contact-cta-box h3 { font-family: var(--font-display); font-size: 2.5rem; letter-spacing: 0.05em; margin-bottom: 0.75rem; }
  .contact-cta-box p { color: var(--white-muted); margin-bottom: 2rem; }

  /* ─── FOOTER ─── */
  .site-footer {
    padding: 2rem 3rem; border-top: 1px solid rgba(79,127,255,0.08);
    display: flex; justify-content: space-between; align-items: center;
    position: relative; z-index: 1;
  }
  .footer-brand { font-family: var(--font-display); font-size: 1.2rem; letter-spacing: 0.1em; color: var(--accent); }
  .footer-text { font-family: var(--font-mono); font-size: 0.75rem; color: var(--white-muted); }

  /* ─── SCROLL INDICATOR ─── */
  .scroll-indicator {
    position: absolute; bottom: 2.5rem; left: 50%; transform: translateX(-50%);
    display: flex; flex-direction: column; align-items: center; gap: 0.5rem;
    color: var(--white-muted); font-family: var(--font-mono); font-size: 0.65rem; letter-spacing: 0.2em;
    text-transform: uppercase; animation: bounce 2s ease-in-out infinite;
  }
  @keyframes bounce { 0%,100% { transform: translateX(-50%) translateY(0); } 50% { transform: translateX(-50%) translateY(-6px); } }
  .scroll-line { width: 1px; height: 40px; background: linear-gradient(180deg, var(--venom-cyan), transparent); }

  /* ─── FLOATING BADGE ─── */
  .available-badge {
    display: inline-flex; align-items: center; gap: 0.5rem;
    padding: 0.5rem 1rem; background: rgba(0,229,255,0.06);
    border: 1px solid rgba(0,229,255,0.2); border-radius: 999px;
    font-family: var(--font-mono); font-size: 0.7rem; letter-spacing: 0.1em;
    color: var(--venom-cyan); margin-bottom: 2rem;
  }
  .status-dot {
    width: 6px; height: 6px; background: #00e676; border-radius: 50%;
    box-shadow: 0 0 8px #00e676;
    animation: statusPulse 2s ease-in-out infinite;
  }
  @keyframes statusPulse { 0%,100% { opacity: 1; } 50% { opacity: 0.4; } }

  /* ─── ANIMATE IN ─── */
  .animate-in { opacity: 0; transform: translateY(30px); transition: opacity 0.7s ease, transform 0.7s ease; }
  .animate-in.visible { opacity: 1; transform: translateY(0); }
  .animate-in-left { opacity: 0; transform: translateX(-30px); transition: opacity 0.7s ease, transform 0.7s ease; }
  .animate-in-left.visible { opacity: 1; transform: translateX(0); }

  /* ─── RESPONSIVE ─── */
  @media (max-width: 900px) {
    .hero-section { flex-direction: column; text-align: center; padding: 7rem 1.5rem 4rem; }
    .hero-eyebrow { justify-content: center; }
    .hero-actions { justify-content: center; }
    .hero-panel { flex-direction: row; flex-wrap: wrap; justify-content: center; }
    .about-grid, .contact-grid { grid-template-columns: 1fr; gap: 2.5rem; }
    .site-header { padding: 1rem 1.5rem; }
    .section-inner { padding: 4rem 1.5rem; }
    .stat-row { justify-content: center; }
    .site-footer { flex-direction: column; gap: 0.5rem; text-align: center; }
  }
  @media (max-width: 640px) {
    .nav-list { gap: 1.2rem; }
    .hero-name { font-size: 3.5rem; }
    .section-title { font-size: 2.5rem; }
    .skill-grid { grid-template-columns: repeat(2, 1fr); }
  }
`;

const skills = [
  { name: "React.js", cat: "Frontend", icon: "⚛️", level: 88 },
  { name: "JavaScript", cat: "Language", icon: "🟨", level: 88 },
  { name: "TypeScript", cat: "Language", icon: "🔷", level: 84 },
  { name: "HTML5", cat: "Frontend", icon: "🌐", level: 92 },
  { name: "CSS3 / SCSS", cat: "Styling", icon: "🎨", level: 88 },
  { name: "Bootstrap", cat: "UI Framework", icon: "🅱️", level: 82 },

  { name: "React Native", cat: "Mobile", icon: "📱", level: 84 },
  { name: "Flutter", cat: "Mobile", icon: "💙", level: 72 },

  { name: "Node.js", cat: "Backend", icon: "🟢", level: 82 },
  { name: "Express.js", cat: "Backend", icon: "🚂", level: 78 },
  { name: "REST APIs", cat: "Backend", icon: "🔌", level: 88 },

  { name: "Supabase", cat: "Database", icon: "⚡", level: 80 },
  { name: "MySQL", cat: "Database", icon: "🐬", level: 78 },
  { name: "MongoDB", cat: "Database", icon: "🍃", level: 72 },
  { name: "Sequelize", cat: "ORM", icon: "🗄️", level: 76 },

  { name: "LLM / AI", cat: "AI", icon: "🧠", level: 72 },
  { name: "PostHog", cat: "Analytics", icon: "📊", level: 72 },

  { name: "k6", cat: "Performance Testing", icon: "🚀", level: 68 },
  { name: "Regression Testing", cat: "Testing", icon: "🔄", level: 78 },
  { name: "Sanity Testing", cat: "Testing", icon: "✅", level: 80 },

  { name: "Git & GitHub", cat: "Version Control", icon: "🐙", level: 88 },
  { name: "Postman", cat: "API Testing", icon: "📮", level: 84 },
  { name: "NPM", cat: "Package Manager", icon: "📦", level: 84 },
];

const projects = [
  {
    title: "Chess Tournament Platform",
    desc: "React Native and TypeScript based tournament platform with tournament management, search and filtering, schedules, CRM workflows, API integration, analytics, and performance testing.",
    tech: [
      "React Native",
      "TypeScript",
      "Node.js",
      "Supabase",
      "REST API",
      "PostHog",
      "k6",
    ],
    link: "#",
  },
  {
    title: "Sales Automation CRM",
    desc: "CRM application for lead management, customer tracking, sales workflows, and activity management with API integration, authentication, and role-based access.",
    tech: [
      "Flutter",
      "Dart",
      "Node.js",
      "REST API",
    ],
    link: "#",
  },
  {
    title: "HRMS",
    desc: "Human Resource Management System with employee management, attendance, leave requests, payroll, authentication, and role-based access.",
    tech: [
      "Flutter",
      "Node.js",
      "Express.js",
      "MySQL",
      "Sequelize",
    ],
    link: "#",
  },
];

const navItems = [
  { label: "Home", href: "#home", num: "01" },
  { label: "Skills", href: "#skills", num: "02" },
  { label: "Projects", href: "#projects", num: "03" },
  { label: "About", href: "#about", num: "04" },
  { label: "Contact", href: "#contact", num: "05" },
];

function useCursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const posRef = useRef({ x: 0, y: 0 });
  const ringPos = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const move = (e) => {
      posRef.current = { x: e.clientX, y: e.clientY };
      if (dotRef.current) {
        dotRef.current.style.left = e.clientX + "px";
        dotRef.current.style.top = e.clientY + "px";
      }
    };
    const hover = (e) => {
      if (e.target.closest("a, button, .btn, .skill-card, .project-card, .highlight-bar, .contact-info-item, .stat-card")) {
        ringRef.current?.classList.add("hovered");
      } else {
        ringRef.current?.classList.remove("hovered");
      }
    };
    let raf;
    const lerp = (a, b, t) => a + (b - a) * t;
    const animate = () => {
      ringPos.current.x = lerp(ringPos.current.x, posRef.current.x, 0.1);
      ringPos.current.y = lerp(ringPos.current.y, posRef.current.y, 0.1);
      if (ringRef.current) {
        ringRef.current.style.left = ringPos.current.x + "px";
        ringRef.current.style.top = ringPos.current.y + "px";
      }
      raf = requestAnimationFrame(animate);
    };
    animate();
    window.addEventListener("mousemove", move);
    window.addEventListener("mouseover", hover);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("mousemove", move); window.removeEventListener("mouseover", hover); };
  }, []);
  return { dotRef, ringRef };
}

function useScrollReveal() {
  useEffect(() => {
    const els = document.querySelectorAll(".animate-in, .animate-in-left");
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((e, i) => {
        if (e.isIntersecting) {
          setTimeout(() => e.target.classList.add("visible"), i * 80);
        }
      });
    }, { threshold: 0.1 });
    els.forEach(el => obs.observe(el));
    return () => obs.disconnect();
  }, []);
}

function useSkillBars() {
  useEffect(() => {
    const bars = document.querySelectorAll(".skill-bar-fill");
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          const target = e.target.dataset.level;
          e.target.style.width = target + "%";
        }
      });
    }, { threshold: 0.3 });
    bars.forEach(b => { b.style.width = "0%"; obs.observe(b); });
    return () => obs.disconnect();
  }, []);
}

export default function Portfolio() {
  const { dotRef, ringRef } = useCursor();
  useScrollReveal();
  useSkillBars();

  return (
    <>
      <style>{styles}</style>
      <div className="cursor-dot" ref={dotRef} />
      <div className="cursor-ring" ref={ringRef} />
      <div className="noise" />
      <div className="bg-orbs">
        <div className="orb orb-1" />
        <div className="orb orb-2" />
        <div className="orb orb-3" />
      </div>
      <div className="grid-overlay" />

      {/* ─── HEADER ─── */}
      <header className="site-header">
        <div className="brand">DHARSHINI</div>
        <nav>
          <ul className="nav-list">
            {navItems.map(item => (
              <li key={item.href}>
                <a href={item.href} className="nav-link" data-num={item.num}>{item.label}</a>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      {/* ─── HERO ─── */}
      <section id="home" style={{ position: "relative" }}>
        <div className="hero-section">
          <div className="hero-copy">
            <div className="available-badge">
              <span className="status-dot" />
              Available for opportunities
            </div>
            <div className="hero-eyebrow">Full Stack Developer</div>

            <h1 className="hero-name">
              <span className="line1">HELLO, I'M</span>
              <span className="line2">DHARSHINI</span>
            </h1>

            <p className="hero-role">
              <span>{"{ "}</span>
              React · React Native · TypeScript · Node.js
              <span>{" }"}</span>
            </p>

            <p className="hero-desc">
              Full Stack Developer building modern web and mobile applications
              with React, React Native, TypeScript, Node.js, and Supabase.
              Experienced in API integration, AI/LLM workflows, analytics,
              and application performance testing.
            </p>
            <div className="hero-actions">
              <a href="#projects" className="btn btn-primary">View Projects →</a>
              <a href="#contact" className="btn btn-ghost">Let's Talk</a>
            </div>
          </div>
          <div className="hero-panel">
            <div className="avatar-wrapper">
              <div className="avatar-glow" />
              <div className="avatar-ring">
                <div className="avatar-ring-inner" />
              </div>
              <div className="avatar-img" style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", zIndex: 2 }}>
                👩‍💻
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-num">1+</div>
              <div className="stat-label">Years Exp</div>
            </div>

            <div className="stat-card">
              <div className="stat-num">3+</div>
              <div className="stat-label">Key Projects</div>
            </div>

            <div className="stat-card">
              <div className="stat-num">10+</div>
              <div className="stat-label">Technologies</div>
            </div>
          </div>
        </div>
        <div className="scroll-indicator">
          <div className="scroll-line" />
          <span>Scroll</span>
        </div>
      </section>

      {/* ─── SKILLS ─── */}
      <section id="skills" className="section-wrapper skills-section">
        <div className="section-inner">
          <div className="section-label animate-in">Capabilities</div>
          <h2 className="section-title animate-in">Technical <em>Skills</em></h2>
          <div className="skill-grid">
            {skills.map((skill, i) => (
              <div
                key={skill.name}
                className="skill-card animate-in"
                style={{ transitionDelay: `${i * 60}ms` }}
              >
                <span className="skill-icon">{skill.icon}</span>
                <span className="skill-name">{skill.name}</span>
                <span className="skill-cat">{skill.cat}</span>
                <div className="skill-bar-track">
                  <div className="skill-bar-fill" data-level={skill.level} style={{ width: "0%" }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── PROJECTS ─── */}
      <section id="projects" className="section-wrapper projects-section">
        <div className="section-inner">
          <div className="section-label animate-in">Showcase</div>
          <h2 className="section-title animate-in">Selected <em>Projects</em></h2>
          <div className="project-grid">
            {projects.map((p, i) => (
              <article
                key={p.title}
                className="project-card animate-in"
                style={{ transitionDelay: `${i * 80}ms` }}
              >
                <span className="project-num">0{i + 1}</span>
                <h3 className="project-title">{p.title}</h3>
                <p className="project-desc">{p.desc}</p>
                <div className="project-tech">
                  {p.tech.map(t => <span key={t} className="tech-tag">{t}</span>)}
                </div>
                <div className="project-link-row">
                  <a href={p.link} className="project-cta">View Project <span>→</span></a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ─── ABOUT ─── */}
      <section id="about" className="section-wrapper about-section">
        <div className="section-inner">
          <div className="section-label animate-in">Background</div>
          <h2 className="section-title animate-in">About <em>Me</em></h2>
          <div className="about-grid">
            <div className="about-text animate-in-left">
              <p>
                I'm a junior software developer with <strong>1 year of experience</strong> at
                KnowledgeQ Interactive Consultancy Services. I specialize in building responsive,
                performant web applications using <strong>React.js</strong>, scalable backend
                services with <strong>Node.js</strong>, and cross-platform mobile apps with
                <strong> Flutter</strong>.
              </p>
              <p>
                My work spans the full development stack — from designing intuitive UI components
                and REST APIs to implementing authentication systems and optimizing performance.
                I thrive in collaborative environments and take pride in writing clean,
                maintainable code.
              </p>
              <div className="edu-block">
                <div className="edu-label">Education</div>
                <div className="edu-degree">B.Sc. Computer Science</div>
                <div className="edu-school">APA Arts and Science College, Palani</div>
                <div className="edu-year">2021 – 2024</div>
              </div>
            </div>
            <div>
              {[
                { icon: "⚡", title: "Fast Learner", desc: "I rapidly adapt to new tools, frameworks, and codebases without losing momentum." },
                { icon: "🤝", title: "Team Player", desc: "I communicate progress clearly and collaborate effectively with cross-functional teams." },
                { icon: "🧠", title: "Problem Solver", desc: "I break down complex challenges into clean, well-structured solutions." },
                { icon: "🚀", title: "Shipping Mindset", desc: "I balance quality with speed — building features that are production-ready." },
              ].map((h, i) => (
                <div
                  key={h.title}
                  className="highlight-bar animate-in"
                  style={{ transitionDelay: `${i * 100}ms` }}
                >
                  <span className="highlight-icon">{h.icon}</span>
                  <div>
                    <strong>{h.title}</strong>
                    <p>{h.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─── CONTACT ─── */}
      <section id="contact" className="section-wrapper contact-section">
        <div className="section-inner">
          <div className="section-label animate-in">Connect</div>
          <h2 className="section-title animate-in">Let's <em>Build</em> Together</h2>
          <div className="contact-grid">
            <div className="animate-in-left">
              <p style={{ color: "var(--white-muted)", fontSize: "1.05rem", lineHeight: 1.8, marginBottom: "1rem" }}>
                I'm open to <strong style={{ color: "var(--white)" }}>junior developer roles</strong>,
                freelance web/mobile projects, and collaborations. If you have something interesting
                in mind, I'd love to hear about it.
              </p>
              <ul className="contact-info-list">
                <li className="contact-info-item">
                  <span className="contact-icon">✉️</span>
                  <div>
                    <span className="contact-label">Email</span>
                    <span className="contact-val"><a href="mailto:dharshinidd567@gmail.com">dharshinidd567@gmail.com</a></span>
                  </div>
                </li>
                <li className="contact-info-item">
                  <span className="contact-icon">📞</span>
                  <div>
                    <span className="contact-label">Phone</span>
                    <span className="contact-val">9384494199</span>
                  </div>
                </li>
                <li className="contact-info-item">
                  <span className="contact-icon">📍</span>
                  <div>
                    <span className="contact-label">Location</span>
                    <span className="contact-val">Coimbatore, India</span>
                  </div>
                </li>
              </ul>
            </div>
            <div className="contact-cta-box animate-in">
              <h3>Start a Project</h3>
              <p>Ready to turn your idea into reality? Let's connect and make it happen.</p>
              <a href="mailto:dharshinidd567@gmail.com" className="btn btn-primary" style={{ display: "inline-flex", fontSize: "0.85rem" }}>
                Send a Message →
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ─── FOOTER ─── */}
      <footer className="site-footer">
        <div className="footer-brand">DHARSHINI.DEV</div>
        <div className="footer-text">© {new Date().getFullYear()} · Built with React & TypeScript</div>
      </footer>
    </>
  );
}