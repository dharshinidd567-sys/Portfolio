import React from "react";
import AvatarIllustration from "./Avatarillustration";

const Maincontent: React.FC = () => (
  <section id="home" className="hero-wrapper">
    <div className="hero-section">

      {/* ── LEFT: Copy ── */}
      <div className="hero-copy">
        <div className="available-badge">
          <span className="status-dot" />
          Available for opportunities
        </div>

        <div className="hero-eyebrow">Junior Software Developer</div>

        <h1 className="hero-name">
          <span className="line1">HELLO, I'M</span>
          <span className="line2">DHARSHINI</span>
        </h1>

        <p className="hero-role">
          <span>{"{ "}</span>React · Node.js · Flutter<span>{" }"}</span>
        </p>

        <p className="hero-desc">
          I craft clean, modern web and mobile experiences with 1 year of
          hands-on experience building full-stack applications that actually ship.
        </p>

        <div className="hero-actions">
          <a href="#projects" className="btn btn-primary">View Projects →</a>
          <a href="#contact" className="btn btn-ghost">Let's Talk</a>
        </div>

        {/* Stats — mobile only */}
        <p>
          <div className="stat-row stat-row--mobile">
            {[
              { num: "1+", label: "Years Exp" },
              { num: "6+", label: "Projects" },
              { num: "10+", label: "Skills" },
            ].map((s) => (
              <div key={s.label} className="stat-card">
                <div className="stat-num">{s.num}</div>
                <div className="stat-label">{s.label}</div>
              </div>
            ))}
          </div>
        </p>

      </div>

      {/* ── RIGHT: Illustration + Stats ── */}
      <div className="hero-panel">
        <AvatarIllustration />

        {/* Stats — desktop only */}
        <div className="stat-row stat-row--desktop">
          {[
            { num: "1+", label: "Years Exp" },
            { num: "6+", label: "Projects" },
            { num: "10+", label: "Skills" },
          ].map((s) => (
            <div key={s.label} className="stat-card">
              <div className="stat-num">{s.num}</div>
              <div className="stat-label">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </div>

    <div className="scroll-indicator">
      <div className="scroll-line" />
      <span>Scroll</span>
    </div>
  </section>
);

export default Maincontent;
