// ─── AvatarIllustration.tsx ──────────────────────────────────────────────────
// Fully inline animated SVG — no external image needed.
// Drop this into components/ and import in Hero.tsx
import React from "react";
import "../styles/Avatarillustration.scss";

const AvatarIllustration: React.FC = () => (
  <div className="avatar-scene">
    {/* ── Outer glow rings ── */}
    <div className="ring ring-1" />
    <div className="ring ring-2" />
    <div className="ring ring-3" />

    {/* ── Floating particles ── */}
    {Array.from({ length: 12 }).map((_, i) => (
      <div key={i} className={`particle particle-${i + 1}`} />
    ))}

    {/* ── Code snippets floating around ── */}
    <div className="code-tag code-tag-1">&lt;dev /&gt;</div>
    <div className="code-tag code-tag-2">{ `{ }` }</div>
    <div className="code-tag code-tag-3">const</div>
    <div className="code-tag code-tag-4">React</div>

    {/* ── Main SVG illustration ── */}
    <div className="avatar-svg-wrapper">
      <svg
        viewBox="0 0 400 420"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="avatar-svg"
      >
        <defs>
          <radialGradient id="skinGrad" cx="50%" cy="40%" r="55%">
            <stop offset="0%" stopColor="#FDDBB4" />
            <stop offset="100%" stopColor="#F0A875" />
          </radialGradient>
          <radialGradient id="bgCircle" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#0e1e3a" />
            <stop offset="100%" stopColor="#060d1a" />
          </radialGradient>
          <linearGradient id="shirtGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#4f7fff" />
            <stop offset="100%" stopColor="#6e3bff" />
          </linearGradient>
          <linearGradient id="laptopGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#1a2540" />
            <stop offset="100%" stopColor="#0d1628" />
          </linearGradient>
          <linearGradient id="screenGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#0a1628" />
            <stop offset="100%" stopColor="#06101e" />
          </linearGradient>
          <linearGradient id="hairGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#1a0a00" />
            <stop offset="100%" stopColor="#3d1a00" />
          </linearGradient>
          <filter id="glow" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>
          <filter id="softGlow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="6" result="blur" />
            <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>
          <clipPath id="avatarClip">
            <circle cx="200" cy="200" r="185" />
          </clipPath>
        </defs>

        {/* Background circle */}
        <circle cx="200" cy="200" r="190" fill="url(#bgCircle)" />
        <circle cx="200" cy="200" r="185" fill="none" stroke="rgba(79,127,255,0.15)" strokeWidth="1" />

        {/* Subtle grid inside circle */}
        <g clipPath="url(#avatarClip)" opacity="0.06">
          {[0,1,2,3,4,5,6,7,8,9].map(i => (
            <line key={`h${i}`} x1="15" y1={40 + i*37} x2="385" y2={40 + i*37} stroke="#4f7fff" strokeWidth="0.5"/>
          ))}
          {[0,1,2,3,4,5,6,7,8,9].map(i => (
            <line key={`v${i}`} x1={40 + i*37} y1="15" x2={40 + i*37} y2="385" stroke="#4f7fff" strokeWidth="0.5"/>
          ))}
        </g>

        {/* ── BODY / CHAIR ── */}
        {/* Chair back */}
        <rect x="158" y="290" width="84" height="10" rx="5" fill="#0d1628" />
        <rect x="168" y="300" width="8" height="60" rx="4" fill="#0d1628" />
        <rect x="224" y="300" width="8" height="60" rx="4" fill="#0d1628" />
        {/* Chair seat */}
        <ellipse cx="200" cy="355" rx="55" ry="12" fill="#0f1d32" />

        {/* ── TORSO ── */}
        {/* Main shirt */}
        <path d="M140 270 Q140 240 200 235 Q260 240 260 270 L260 330 Q260 345 200 348 Q140 345 140 330 Z" fill="url(#shirtGrad)" />
        {/* Shirt collar */}
        <path d="M185 235 L200 260 L215 235" fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="1.5" strokeLinejoin="round"/>
        {/* Shirt highlight */}
        <path d="M155 250 Q155 242 185 238" fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth="2" />

        {/* ── ARMS ── */}
        {/* Left arm */}
        <path d="M145 245 Q120 255 115 285 Q112 300 125 302" fill="none" stroke="url(#skinGrad)" strokeWidth="22" strokeLinecap="round"/>
        {/* Left hand */}
        <ellipse cx="128" cy="304" rx="14" ry="10" fill="url(#skinGrad)" />
        {/* Right arm */}
        <path d="M255 245 Q280 255 285 285 Q288 300 275 302" fill="none" stroke="url(#skinGrad)" strokeWidth="22" strokeLinecap="round"/>
        {/* Right hand */}
        <ellipse cx="272" cy="304" rx="14" ry="10" fill="url(#skinGrad)" />

        {/* ── LAPTOP ── */}
        {/* Laptop base */}
        <rect x="118" y="302" width="164" height="10" rx="4" fill="url(#laptopGrad)" />
        <rect x="122" y="298" width="156" height="14" rx="3" fill="#1c2d4a" />
        {/* Laptop screen */}
        <path d="M138 220 Q138 200 200 198 Q262 200 262 220 L258 300 Q258 304 200 304 Q142 304 142 300 Z" fill="url(#laptopGrad)" />
        {/* Screen face */}
        <rect x="145" y="208" width="110" height="82" rx="4" fill="url(#screenGrad)" />

        {/* Code on screen */}
        <g filter="url(#glow)" className="screen-code">
          <text x="152" y="224" fontFamily="monospace" fontSize="6.5" fill="#00e5ff" opacity="0.9">const dharshini = () =&gt; {"{"}</text>
          <text x="155" y="235" fontFamily="monospace" fontSize="6.5" fill="#7aa3ff" opacity="0.8">  return &lt;Portfolio /&gt;</text>
          <text x="152" y="246" fontFamily="monospace" fontSize="6.5" fill="#00e5ff" opacity="0.9">{"}"}</text>
          <text x="152" y="260" fontFamily="monospace" fontSize="5.5" fill="#4f7fff" opacity="0.6">// React · Node · Flutter</text>
          {/* cursor blink */}
          <rect x="152" y="270" width="5" height="8" rx="1" fill="#00e5ff" opacity="0.9">
            <animate attributeName="opacity" values="0.9;0;0.9" dur="1.1s" repeatCount="indefinite"/>
          </rect>
        </g>

        {/* Laptop hinge shadow */}
        <ellipse cx="200" cy="304" rx="78" ry="4" fill="rgba(0,0,0,0.3)" />

        {/* ── NECK ── */}
        <rect x="188" y="195" width="24" height="42" rx="10" fill="url(#skinGrad)" />

        {/* ── HEAD ── */}
        {/* Head shape */}
        <ellipse cx="200" cy="165" rx="58" ry="62" fill="url(#skinGrad)" />

        {/* ── HAIR ── */}
        {/* Back hair */}
        <path d="M142 145 Q138 90 170 72 Q200 58 230 72 Q262 90 258 145" fill="url(#hairGrad)" />
        {/* Top hair */}
        <path d="M145 148 Q142 85 175 68 Q200 56 225 68 Q258 85 255 148 Q248 130 200 125 Q152 130 145 148Z" fill="url(#hairGrad)" />
        {/* Hair shine */}
        <path d="M170 72 Q185 65 195 68 Q188 78 175 80Z" fill="rgba(255,255,255,0.08)" />
        {/* Side hair strands */}
        <path d="M142 145 Q136 168 140 188 Q148 195 152 185 Q148 165 148 148Z" fill="url(#hairGrad)" />
        <path d="M258 145 Q264 168 260 188 Q252 195 248 185 Q252 165 252 148Z" fill="url(#hairGrad)" />
        {/* Bun / ponytail hint */}
        <ellipse cx="200" cy="62" rx="22" ry="14" fill="url(#hairGrad)" />
        <ellipse cx="200" cy="60" rx="14" ry="9" fill="#2a0f00" />

        {/* ── FACE ── */}
        {/* Eyes */}
        <ellipse cx="179" cy="162" rx="9" ry="10" fill="#1a0a00" />
        <ellipse cx="221" cy="162" rx="9" ry="10" fill="#1a0a00" />
        {/* Iris */}
        <ellipse cx="179" cy="163" rx="6" ry="7" fill="#3d1a00" />
        <ellipse cx="221" cy="163" rx="6" ry="7" fill="#3d1a00" />
        {/* Pupil */}
        <ellipse cx="180" cy="164" rx="3.5" ry="4" fill="#0a0500" />
        <ellipse cx="222" cy="164" rx="3.5" ry="4" fill="#0a0500" />
        {/* Eye shine */}
        <circle cx="182" cy="161" r="1.8" fill="white" opacity="0.9" />
        <circle cx="224" cy="161" r="1.8" fill="white" opacity="0.9" />
        {/* Eyelashes top */}
        <path d="M170 155 Q175 150 183 153" fill="none" stroke="#1a0a00" strokeWidth="2" strokeLinecap="round"/>
        <path d="M212 153 Q220 150 228 155" fill="none" stroke="#1a0a00" strokeWidth="2" strokeLinecap="round"/>
        {/* Eyebrows */}
        <path d="M168 150 Q179 144 190 148" fill="none" stroke="#2a0f00" strokeWidth="3" strokeLinecap="round"/>
        <path d="M210 148 Q221 144 232 150" fill="none" stroke="#2a0f00" strokeWidth="3" strokeLinecap="round"/>

        {/* Nose */}
        <path d="M196 170 Q193 182 196 185 Q200 187 204 185 Q207 182 204 170" fill="none" stroke="rgba(180,100,50,0.4)" strokeWidth="1.5" strokeLinecap="round"/>

        {/* Smile */}
        <path d="M186 194 Q200 204 214 194" fill="none" stroke="#c0705a" strokeWidth="2.5" strokeLinecap="round"/>
        {/* Lip */}
        <path d="M188 194 Q200 200 212 194" fill="rgba(200,100,80,0.3)" />

        {/* Cheek blush */}
        <ellipse cx="164" cy="180" rx="12" ry="8" fill="rgba(255,150,120,0.18)" />
        <ellipse cx="236" cy="180" rx="12" ry="8" fill="rgba(255,150,120,0.18)" />

        {/* ── HEADPHONES ── */}
        <path d="M145 155 Q142 120 200 118 Q258 120 255 155" fill="none" stroke="#1a2540" strokeWidth="8" strokeLinecap="round"/>
        <rect x="138" y="150" width="16" height="22" rx="7" fill="#1a2540" />
        <rect x="246" y="150" width="16" height="22" rx="7" fill="#1a2540" />
        {/* Headphone accent */}
        <rect x="140" y="152" width="12" height="18" rx="6" fill="#4f7fff" opacity="0.6" />
        <rect x="248" y="152" width="12" height="18" rx="6" fill="#4f7fff" opacity="0.6" />

        {/* ── FLOATING TECH ICONS around avatar ── */}
        {/* React atom */}
        <g transform="translate(50, 130)" filter="url(#softGlow)" className="float-icon-1">
          <circle cx="0" cy="0" r="8" fill="none" stroke="#00e5ff" strokeWidth="1.5" opacity="0.7"/>
          <ellipse cx="0" cy="0" rx="18" ry="7" fill="none" stroke="#00e5ff" strokeWidth="1" opacity="0.5" transform="rotate(0)"/>
          <ellipse cx="0" cy="0" rx="18" ry="7" fill="none" stroke="#00e5ff" strokeWidth="1" opacity="0.5" transform="rotate(60)"/>
          <ellipse cx="0" cy="0" rx="18" ry="7" fill="none" stroke="#00e5ff" strokeWidth="1" opacity="0.5" transform="rotate(120)"/>
          <circle cx="0" cy="0" r="3" fill="#00e5ff" opacity="0.8"/>
        </g>

        {/* Node hexagon */}
        <g transform="translate(340, 140)" filter="url(#softGlow)" className="float-icon-2">
          <polygon points="0,-16 14,-8 14,8 0,16 -14,8 -14,-8" fill="none" stroke="#4f7fff" strokeWidth="1.5" opacity="0.6"/>
          <text x="-8" y="5" fontFamily="monospace" fontSize="9" fill="#4f7fff" opacity="0.8">JS</text>
        </g>

        {/* Flutter diamond */}
        <g transform="translate(58, 280)" filter="url(#softGlow)" className="float-icon-3">
          <polygon points="0,-14 12,0 0,14 -12,0" fill="none" stroke="#7aa3ff" strokeWidth="1.5" opacity="0.6"/>
          <polygon points="0,-8 7,0 0,8 -7,0" fill="rgba(122,163,255,0.15)" stroke="#7aa3ff" strokeWidth="1" opacity="0.6"/>
        </g>

        {/* Bottom accent line */}
        <line x1="120" y1="390" x2="280" y2="390" stroke="rgba(79,127,255,0.2)" strokeWidth="1"/>
        <circle cx="200" cy="390" r="3" fill="#4f7fff" opacity="0.5"/>
      </svg>
    </div>
  </div>
);

export default AvatarIllustration;
