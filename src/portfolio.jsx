import { useEffect, useRef, useState } from "react";
import ReactDOM from "react-dom/client";
import { Mail, ExternalLink, Layers, FlaskConical, Cpu, Globe, Zap, Shield, Code2, Star } from "lucide-react";

function GithubIcon({ size = 15 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.342-3.369-1.342-.454-1.155-1.11-1.462-1.11-1.462-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0 1 12 6.836c.85.004 1.705.114 2.504.336 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.202 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.163 22 16.418 22 12c0-5.523-4.477-10-10-10z"/>
    </svg>
  );
}

function LinkedinIcon({ size = 15 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
    </svg>
  );
}

// ─── COLOR TOKENS ────────────────────────────────────────────────────────────
const GOLD       = "#C9A84C";
const GOLD_L     = "#E8C76A";
const GOLD_D     = "#7A5F28";
const GOLD_GLOW  = "rgba(201,168,76,0.10)";
const GOLD_GLOW_S= "rgba(201,168,76,0.32)";
const BORDER     = "rgba(201,168,76,0.13)";

// ─── GLOBAL CSS ───────────────────────────────────────────────────────────────
const CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;0,700;1,300;1,400&family=DM+Sans:wght@300;400;500;600&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  html { scroll-behavior: smooth; }

  body {
    background: #080808;
    color: #e8e2d9;
    font-family: 'DM Sans', system-ui, sans-serif;
    font-size: 15px;
    line-height: 1.6;
    overflow-x: hidden;
  }

  ::selection { background: ${GOLD_GLOW_S}; color: ${GOLD_L}; }

  .disp { font-family: 'Cormorant Garamond', Georgia, serif; }

  /* ── Scrollbar ── */
  ::-webkit-scrollbar { width: 4px; }
  ::-webkit-scrollbar-track { background: #080808; }
  ::-webkit-scrollbar-thumb { background: ${GOLD_D}; border-radius: 2px; }

  /* ── Reveal animation ── */
  .reveal { opacity: 0; transform: translateY(36px); transition: opacity 0.75s cubic-bezier(.16,1,.3,1), transform 0.75s cubic-bezier(.16,1,.3,1); }
  .reveal.visible { opacity: 1; transform: none; }

  /* ── Responsive grids ── */
  .hero-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 0;
    min-height: 100vh;
    align-items: center;
  }
  @media (max-width: 900px) {
    .hero-grid { grid-template-columns: 1fr; }
    .laptop-hide { display: none !important; }
  }

  .bento-grid {
    display: grid;
    grid-template-columns: repeat(12, 1fr);
    gap: 14px;
  }
  .bc7 { grid-column: span 7; }
  .bc5 { grid-column: span 5; }
  .bc4 { grid-column: span 4; }
  .bc3 { grid-column: span 3; }
  .bc6 { grid-column: span 6; }
  @media (max-width: 1100px) {
    .bc7, .bc5, .bc4, .bc3, .bc6 { grid-column: span 6; }
  }
  @media (max-width: 700px) {
    .bento-grid { grid-template-columns: 1fr 1fr; }
    .bc7, .bc5, .bc4, .bc3, .bc6 { grid-column: span 2; }
  }

  .lab-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 18px;
  }
  @media (max-width: 900px) { .lab-grid { grid-template-columns: repeat(2, 1fr); } }
  @media (max-width: 600px) { .lab-grid { grid-template-columns: 1fr; } }

  .specs-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 12px;
  }
  @media (max-width: 700px) { .specs-grid { grid-template-columns: repeat(2, 1fr); } }

  .case-row {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 36px;
    align-items: start;
  }
  @media (max-width: 800px) { .case-row { grid-template-columns: 1fr; gap: 20px; } }

  /* ── Keyframes ── */
  @keyframes float {
    0%, 100% { transform: translateY(0px) rotateX(4deg) rotateY(-8deg); }
    50%       { transform: translateY(-18px) rotateX(4deg) rotateY(-8deg); }
  }
  @keyframes glow {
    0%, 100% { opacity: 0.5; }
    50%       { opacity: 1; }
  }
  @keyframes screenPulse {
    0%, 100% { opacity: 0.85; }
    50%       { opacity: 1; }
  }
  @keyframes orb1 {
    0%   { transform: translate(0,0) scale(1); }
    33%  { transform: translate(60px,-40px) scale(1.15); }
    66%  { transform: translate(-30px,50px) scale(0.9); }
    100% { transform: translate(0,0) scale(1); }
  }
  @keyframes orb2 {
    0%   { transform: translate(0,0) scale(1); }
    33%  { transform: translate(-70px,30px) scale(0.88); }
    66%  { transform: translate(40px,-60px) scale(1.12); }
    100% { transform: translate(0,0) scale(1); }
  }
  @keyframes orb3 {
    0%   { transform: translate(0,0) scale(1); }
    50%  { transform: translate(30px,70px) scale(1.08); }
    100% { transform: translate(0,0) scale(1); }
  }
  @keyframes shimmer {
    0%   { background-position: -200% center; }
    100% { background-position:  200% center; }
  }
  @keyframes spin3d {
    from { transform: rotateY(0deg) rotateX(12deg); }
    to   { transform: rotateY(360deg) rotateX(12deg); }
  }
  @keyframes particle {
    0%   { transform: translateY(0) translateX(0); opacity: 0; }
    10%  { opacity: 1; }
    90%  { opacity: 1; }
    100% { transform: translateY(-120px) translateX(20px); opacity: 0; }
  }
  @keyframes bob {
    0%, 100% { transform: translateY(0); }
    50%       { transform: translateY(-6px); }
  }
`;

// ─── HOOKS ────────────────────────────────────────────────────────────────────
function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    const io = new IntersectionObserver(
      (entries) => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add("visible"); }),
      { threshold: 0.12 }
    );
    els.forEach(el => io.observe(el));
    return () => io.disconnect();
  }, []);
}

function Reveal({ children, delay = 0, style = {} }) {
  return (
    <div className="reveal" style={{ transitionDelay: `${delay}ms`, ...style }}>
      {children}
    </div>
  );
}

// ─── ORB BACKGROUND ───────────────────────────────────────────────────────────
function OrbBg() {
  const orbs = [
    { size: 520, top: "10%",  left: "5%",   anim: "orb1 18s ease-in-out infinite", opacity: 0.06 },
    { size: 400, top: "55%",  left: "60%",  anim: "orb2 22s ease-in-out infinite", opacity: 0.05 },
    { size: 300, top: "30%",  left: "78%",  anim: "orb3 14s ease-in-out infinite", opacity: 0.07 },
  ];
  return (
    <div style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 0, overflow: "hidden" }}>
      {orbs.map((o, i) => (
        <div key={i} style={{
          position: "absolute", top: o.top, left: o.left,
          width: o.size, height: o.size, borderRadius: "50%",
          background: `radial-gradient(circle, ${GOLD} 0%, transparent 70%)`,
          opacity: o.opacity, animation: o.anim, filter: "blur(60px)",
        }} />
      ))}
    </div>
  );
}

// ─── PARTICLES ────────────────────────────────────────────────────────────────
function Particles() {
  const pts = Array.from({ length: 18 }, (_, i) => ({
    left: `${(i * 5.5) % 100}%`,
    delay: `${i * 0.4}s`,
    dur: `${3 + (i % 4)}s`,
    size: i % 3 === 0 ? 3 : 2,
  }));
  return (
    <div style={{ position: "absolute", inset: 0, pointerEvents: "none", overflow: "hidden" }}>
      {pts.map((p, i) => (
        <div key={i} style={{
          position: "absolute", bottom: 0, left: p.left,
          width: p.size, height: p.size, borderRadius: "50%",
          background: GOLD, opacity: 0,
          animation: `particle ${p.dur} ${p.delay} ease-in infinite`,
        }} />
      ))}
    </div>
  );
}

// ─── GOLD CARD (tilt on hover) ─────────────────────────────────────────────
function GoldCard({ children, style = {}, className = "" }) {
  const ref = useRef(null);
  function onMove(e) {
    const r = ref.current.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width  - 0.5) * 14;
    const y = ((e.clientY - r.top)  / r.height - 0.5) * -14;
    ref.current.style.transform = `perspective(800px) rotateX(${y}deg) rotateY(${x}deg) translateZ(6px)`;
  }
  function onLeave() {
    ref.current.style.transform = "perspective(800px) rotateX(0) rotateY(0) translateZ(0)";
  }
  return (
    <div ref={ref} className={className} onMouseMove={onMove} onMouseLeave={onLeave}
      style={{
        background: GOLD_GLOW, border: `1px solid ${BORDER}`,
        borderRadius: 16, padding: 24,
        transition: "transform 0.15s ease, box-shadow 0.3s ease",
        willChange: "transform",
        ...style,
      }}>
      {children}
    </div>
  );
}

// ─── 3D LAPTOP ────────────────────────────────────────────────────────────────
function Laptop3D() {
  return (
    <div className="laptop-hide" style={{ display: "flex", alignItems: "center", justifyContent: "center", padding: "60px 40px", position: "relative" }}>
      <Particles />
      {/* glow under laptop */}
      <div style={{
        position: "absolute", bottom: "18%", left: "50%", transform: "translateX(-50%)",
        width: 320, height: 40, borderRadius: "50%",
        background: `radial-gradient(ellipse, ${GOLD_GLOW_S} 0%, transparent 70%)`,
        animation: "glow 3s ease-in-out infinite",
        filter: "blur(12px)",
      }} />

      {/* laptop wrapper */}
      <div style={{ animation: "float 6s ease-in-out infinite", transformStyle: "preserve-3d" }}>
        {/* screen */}
        <div style={{
          width: 380, height: 240,
          background: "linear-gradient(145deg, #1a1a1a 0%, #111 100%)",
          borderRadius: "12px 12px 0 0",
          border: `1px solid ${BORDER}`,
          borderBottom: "none",
          position: "relative", overflow: "hidden",
          boxShadow: `0 0 60px ${GOLD_GLOW_S}, inset 0 0 30px rgba(0,0,0,0.5)`,
        }}>
          {/* screen content */}
          <div style={{
            position: "absolute", inset: 8, borderRadius: 6,
            background: "#0d0d0d", overflow: "hidden",
            animation: "screenPulse 4s ease-in-out infinite",
          }}>
            {/* fake code lines */}
            {[90, 60, 75, 45, 85, 55, 70].map((w, i) => (
              <div key={i} style={{
                height: 7, borderRadius: 4, margin: "10px 14px 0",
                width: `${w}%`,
                background: i % 3 === 0
                  ? `linear-gradient(90deg, ${GOLD}55, ${GOLD}22)`
                  : "rgba(255,255,255,0.07)",
              }} />
            ))}
            {/* gold accent block */}
            <div style={{
              position: "absolute", bottom: 20, right: 16,
              width: 80, height: 48, borderRadius: 8,
              background: `linear-gradient(135deg, ${GOLD}33, ${GOLD}11)`,
              border: `1px solid ${BORDER}`,
            }} />
          </div>
          {/* webcam dot */}
          <div style={{
            position: "absolute", top: 5, left: "50%", transform: "translateX(-50%)",
            width: 5, height: 5, borderRadius: "50%", background: "#333",
          }} />
        </div>

        {/* hinge */}
        <div style={{
          width: 380, height: 6,
          background: `linear-gradient(90deg, #222, #2a2a2a, #222)`,
          borderLeft: `1px solid ${BORDER}`, borderRight: `1px solid ${BORDER}`,
        }} />

        {/* base */}
        <div style={{
          width: 400, height: 28, marginLeft: -10,
          background: "linear-gradient(145deg, #1c1c1c 0%, #141414 100%)",
          borderRadius: "0 0 10px 10px",
          border: `1px solid ${BORDER}`, borderTop: "none",
          display: "flex", alignItems: "center", justifyContent: "center",
        }}>
          <div style={{
            width: 60, height: 5, borderRadius: 3,
            background: `linear-gradient(90deg, ${GOLD}44, ${GOLD}88, ${GOLD}44)`,
            backgroundSize: "200% auto",
            animation: "shimmer 3s linear infinite",
          }} />
        </div>
      </div>
    </div>
  );
}

// ─── NAV ──────────────────────────────────────────────────────────────────────
function Nav() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <nav style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
      padding: "0 40px",
      height: 64,
      display: "flex", alignItems: "center", justifyContent: "space-between",
      background: scrolled ? "rgba(8,8,8,0.85)" : "transparent",
      backdropFilter: scrolled ? "blur(20px)" : "none",
      borderBottom: scrolled ? `1px solid ${BORDER}` : "1px solid transparent",
      transition: "all 0.4s ease",
    }}>
      {/* logo */}
      <a href="#" style={{ textDecoration: "none", display: "flex", alignItems: "center", gap: 6 }}>
        <span className="disp" style={{ fontSize: 22, fontWeight: 600, color: "#e8e2d9", letterSpacing: 2 }}>S.A.I.</span>
        <span style={{ width: 6, height: 6, borderRadius: "50%", background: GOLD, display: "inline-block" }} />
      </a>

      {/* links */}
      <div style={{ display: "flex", gap: 36, alignItems: "center" }}>
        {["Work", "Lab", "Launchpad", "Contact"].map(l => (
          <a key={l} href={`#${l.toLowerCase()}`} style={{
            color: "rgba(232,226,217,0.6)", textDecoration: "none",
            fontSize: 13, fontWeight: 500, letterSpacing: 0.5,
            transition: "color 0.2s",
          }}
            onMouseEnter={e => e.target.style.color = GOLD}
            onMouseLeave={e => e.target.style.color = "rgba(232,226,217,0.6)"}
          >{l}</a>
        ))}
      </div>
    </nav>
  );
}

// ─── HERO ─────────────────────────────────────────────────────────────────────
function Hero() {
  return (
    <section style={{ position: "relative", minHeight: "100vh", paddingTop: 64, overflow: "hidden" }}>
      <div className="hero-grid" style={{ maxWidth: 1300, margin: "0 auto", padding: "0 40px" }}>
        {/* left */}
        <div style={{ padding: "80px 0" }}>
          <Reveal>
            <p style={{ color: GOLD_D, fontSize: 12, letterSpacing: 3, textTransform: "uppercase", marginBottom: 20 }}>
              Full-Stack Developer & Designer
            </p>
          </Reveal>
          <Reveal delay={100}>
            <h1 className="disp" style={{
              fontSize: "clamp(52px, 6vw, 88px)", fontWeight: 300, lineHeight: 1.05,
              marginBottom: 28, color: "#f0ebe2",
            }}>
              Building<br />
              <em style={{ color: GOLD, fontStyle: "italic" }}>digital</em><br />
              excellence.
            </h1>
          </Reveal>
          <Reveal delay={200}>
            <p style={{ color: "rgba(232,226,217,0.55)", maxWidth: 420, fontSize: 16, lineHeight: 1.75, marginBottom: 40 }}>
              I craft high-performance web experiences that merge precise engineering with intentional design — built to convert, built to last.
            </p>
          </Reveal>
          <Reveal delay={300}>
            <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
              <a href="#work" style={{
                padding: "13px 30px", borderRadius: 8, textDecoration: "none",
                background: GOLD, color: "#080808",
                fontWeight: 600, fontSize: 13, letterSpacing: 0.5,
                boxShadow: `0 0 24px ${GOLD_GLOW_S}`,
                transition: "all 0.25s ease",
              }}
                onMouseEnter={e => { e.currentTarget.style.background = GOLD_L; e.currentTarget.style.boxShadow = `0 0 36px ${GOLD_GLOW_S}`; }}
                onMouseLeave={e => { e.currentTarget.style.background = GOLD; e.currentTarget.style.boxShadow = `0 0 24px ${GOLD_GLOW_S}`; }}
              >View My Work</a>
              <a href="#contact" style={{
                padding: "13px 30px", borderRadius: 8, textDecoration: "none",
                background: "transparent", color: GOLD,
                border: `1px solid ${GOLD}44`,
                fontWeight: 500, fontSize: 13, letterSpacing: 0.5,
                transition: "all 0.25s ease",
              }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = GOLD; e.currentTarget.style.background = GOLD_GLOW; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = `${GOLD}44`; e.currentTarget.style.background = "transparent"; }}
              >Let's Talk</a>
            </div>
          </Reveal>
        </div>

        {/* right — 3D laptop */}
        <Laptop3D />
      </div>

      {/* scroll indicator */}
      <div style={{
        position: "absolute", bottom: 32, left: "50%", transform: "translateX(-50%)",
        display: "flex", flexDirection: "column", alignItems: "center", gap: 8,
        opacity: 0.4, animation: "bob 2s ease-in-out infinite",
      }}>
        <span style={{ fontSize: 11, letterSpacing: 2, color: GOLD_D, textTransform: "uppercase" }}>scroll</span>
        <div style={{ width: 1, height: 40, background: `linear-gradient(${GOLD}, transparent)` }} />
      </div>
    </section>
  );
}

// ─── BENTO ────────────────────────────────────────────────────────────────────
function Bento() {
  const stack = [
    { label: "React",      c: "#61DAFB" },
    { label: "Next.js",    c: "#fff" },
    { label: "TypeScript", c: "#3178C6" },
    { label: "Node.js",    c: "#68A063" },
    { label: "Python",     c: "#FFD43B" },
    { label: "Tailwind",   c: "#38BDF8" },
    { label: "PostgreSQL", c: "#336791" },
    { label: "Figma",      c: "#F24E1E" },
  ];

  const certs = [
    { year: "2024", label: "AWS Certified Developer" },
    { year: "2024", label: "Google UX Design" },
    { year: "2023", label: "Meta Front-End Developer" },
  ];

  const stats = [
    ["10+", "Projects Shipped"],
    ["8",   "Clients Served"],
    ["3",   "Certifications"],
  ];

  return (
    <section id="bento" style={{ padding: "100px 40px", maxWidth: 1300, margin: "0 auto" }}>
      <Reveal>
        <p style={{ color: GOLD_D, fontSize: 12, letterSpacing: 3, textTransform: "uppercase", marginBottom: 48 }}>
          Identity & Skills
        </p>
      </Reveal>

      <div className="bento-grid">
        {/* Bio card */}
        <Reveal delay={0} style={{ gridColumn: "span 7" }} className="bc7">
          <GoldCard style={{ height: "100%", minHeight: 200 }} className="bc7">
            <p style={{ color: GOLD_D, fontSize: 11, letterSpacing: 2, textTransform: "uppercase", marginBottom: 16 }}>About</p>
            <h2 className="disp" style={{ fontSize: 36, fontWeight: 300, lineHeight: 1.2, color: "#f0ebe2", marginBottom: 18 }}>
              Engineer by craft,<br /><em style={{ color: GOLD }}>designer by instinct.</em>
            </h2>
            <p style={{ color: "rgba(232,226,217,0.55)", lineHeight: 1.8, maxWidth: 480 }}>
              I'm Sai Pasumarthi — a full-stack developer who bridges the gap between precise engineering and intentional design. Based in Canada, building for the world.
            </p>
          </GoldCard>
        </Reveal>

        {/* Stats */}
        <Reveal delay={80} style={{ gridColumn: "span 5" }} className="bc5">
          <GoldCard style={{ height: "100%", minHeight: 200, display: "flex", flexDirection: "column", justifyContent: "space-between" }} className="bc5">
            <p style={{ color: GOLD_D, fontSize: 11, letterSpacing: 2, textTransform: "uppercase", marginBottom: 16 }}>By the numbers</p>
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              {stats.map(([num, label], i) => (
                <div key={i} style={{ display: "flex", alignItems: "baseline", gap: 10 }}>
                  <span className="disp" style={{ fontSize: 38, fontWeight: 600, color: GOLD, lineHeight: 1 }}>{num}</span>
                  <span style={{ color: "rgba(232,226,217,0.45)", fontSize: 13 }}>{label}</span>
                </div>
              ))}
            </div>
          </GoldCard>
        </Reveal>

        {/* Stack */}
        <Reveal delay={120} style={{ gridColumn: "span 5" }} className="bc5">
          <GoldCard style={{ height: "100%", minHeight: 180 }} className="bc5">
            <p style={{ color: GOLD_D, fontSize: 11, letterSpacing: 2, textTransform: "uppercase", marginBottom: 16 }}>Tech Stack</p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
              {stack.map(s => (
                <span key={s.label} style={{
                  padding: "5px 12px", borderRadius: 20,
                  background: GOLD_GLOW, border: `1px solid ${BORDER}`,
                  fontSize: 12, color: "rgba(232,226,217,0.7)",
                  display: "flex", alignItems: "center", gap: 6,
                }}>
                  <span style={{ width: 5, height: 5, borderRadius: "50%", background: s.c, display: "inline-block" }} />
                  {s.label}
                </span>
              ))}
            </div>
          </GoldCard>
        </Reveal>

        {/* Quote */}
        <Reveal delay={160} style={{ gridColumn: "span 4" }} className="bc4">
          <GoldCard style={{ height: "100%", minHeight: 180, display: "flex", flexDirection: "column", justifyContent: "center" }} className="bc4">
            <p className="disp" style={{ fontSize: 22, fontWeight: 300, fontStyle: "italic", color: "rgba(232,226,217,0.7)", lineHeight: 1.5 }}>
              "Great design is invisible — it just feels right."
            </p>
            <p style={{ marginTop: 14, color: GOLD_D, fontSize: 12 }}>— Sai Pasumarthi</p>
          </GoldCard>
        </Reveal>

        {/* 3D Cube */}
        <Reveal delay={200} style={{ gridColumn: "span 3" }} className="bc3">
          <GoldCard style={{ height: "100%", minHeight: 180, display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden" }} className="bc3">
            <div style={{ perspective: 300 }}>
              <div style={{
                width: 70, height: 70,
                transformStyle: "preserve-3d",
                animation: "spin3d 8s linear infinite",
                position: "relative",
              }}>
                {["rotateY(0deg) translateZ(35px)", "rotateY(90deg) translateZ(35px)", "rotateY(180deg) translateZ(35px)", "rotateY(-90deg) translateZ(35px)", "rotateX(90deg) translateZ(35px)", "rotateX(-90deg) translateZ(35px)"].map((t, i) => (
                  <div key={i} style={{
                    position: "absolute", width: 70, height: 70,
                    border: `1px solid ${BORDER}`,
                    background: i % 2 === 0 ? GOLD_GLOW : "rgba(201,168,76,0.04)",
                    transform: t,
                  }} />
                ))}
              </div>
            </div>
          </GoldCard>
        </Reveal>

        {/* Certs */}
        <Reveal delay={240} style={{ gridColumn: "span 6" }} className="bc6">
          <GoldCard style={{ height: "100%", minHeight: 160 }} className="bc6">
            <p style={{ color: GOLD_D, fontSize: 11, letterSpacing: 2, textTransform: "uppercase", marginBottom: 16 }}>Certifications</p>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {certs.map((c, i) => (
                <div key={i} style={{ display: "flex", alignItems: "center", gap: 14, paddingBottom: 10, borderBottom: i < certs.length - 1 ? `1px solid ${BORDER}` : "none" }}>
                  <span style={{ color: GOLD_D, fontSize: 12, minWidth: 36 }}>{c.year}</span>
                  <span style={{ width: 4, height: 4, borderRadius: "50%", background: GOLD, flexShrink: 0 }} />
                  <span style={{ color: "rgba(232,226,217,0.65)", fontSize: 13 }}>{c.label}</span>
                </div>
              ))}
            </div>
          </GoldCard>
        </Reveal>

        {/* Availability badge */}
        <Reveal delay={280} style={{ gridColumn: "span 6" }} className="bc6">
          <GoldCard style={{ height: "100%", minHeight: 160, display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", textAlign: "center" }} className="bc6">
            <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#4ade80", boxShadow: "0 0 12px #4ade8088", marginBottom: 12 }} />
            <p style={{ color: "#4ade80", fontSize: 12, letterSpacing: 2, textTransform: "uppercase", marginBottom: 8 }}>Available for Work</p>
            <p style={{ color: "rgba(232,226,217,0.4)", fontSize: 13 }}>Open to freelance & full-time roles</p>
          </GoldCard>
        </Reveal>
      </div>
    </section>
  );
}

// ─── WORK ─────────────────────────────────────────────────────────────────────
function Work() {
  const projects = [
    {
      tag: "Case Study — 01", num: "01",
      title: "Project One",
      solution: "Built a high-performance web app with a focus on UX and speed.",
      problem: "Reduced load time by 60% and increased conversion rate by 35% within 3 months.",
      image: null,
    },
    {
      tag: "Case Study — 02", num: "02",
      title: "Project Two",
      solution: "Designed and developed a scalable SaaS dashboard from scratch.",
      problem: "Served 500+ daily active users with 99.9% uptime post-launch.",
      image: null,
    },
    {
      tag: "Case Study — 03", num: "03",
      title: "Project Three",
      solution: "Engineered a real-time data visualization platform.",
      problem: "Cut reporting time from days to seconds for a 3-person analytics team.",
      image: null,
    },
  ];

  return (
    <section id="work" style={{ padding: "100px 40px", maxWidth: 1300, margin: "0 auto" }}>
      <Reveal>
        <p style={{ color: GOLD_D, fontSize: 12, letterSpacing: 3, textTransform: "uppercase", marginBottom: 12 }}>
          Selected Work
        </p>
        <h2 className="disp" style={{ fontSize: "clamp(36px, 4vw, 60px)", fontWeight: 300, color: "#f0ebe2", marginBottom: 64 }}>
          Case Studies
        </h2>
      </Reveal>

      <div style={{ display: "flex", flexDirection: "column", gap: 80 }}>
        {projects.map((p, i) => (
          <Reveal key={i} delay={i * 80}>
            <div style={{ borderTop: `1px solid ${BORDER}`, paddingTop: 40 }}>
              {/* mockup */}
              <div style={{ width: "100%", aspectRatio: "21/9", borderRadius: 12, overflow: "hidden", marginBottom: 32, position: "relative", background: "linear-gradient(135deg, #141414, #1a1a1a)" }}>
                {p.image ? (
                  <img src={p.image} alt={`${p.title} screenshot`} loading="lazy" style={{
                    width: "100%", height: "100%", objectFit: "cover", objectPosition: "top",
                    filter: "brightness(0.85)",
                    transition: "transform 0.6s cubic-bezier(.16,1,.3,1)",
                  }}
                    onMouseEnter={e => e.currentTarget.style.transform = "scale(1.03)"}
                    onMouseLeave={e => e.currentTarget.style.transform = "none"}
                  />
                ) : (
                  <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column", gap: 12 }}>
                    <Layers size={28} color={GOLD_D} />
                    <span style={{ color: GOLD_D, fontSize: 12, letterSpacing: 2 }}>SCREENSHOT COMING</span>
                  </div>
                )}
                {/* tag + number overlay */}
                <span style={{
                  position: "absolute", top: 18, left: 18,
                  padding: "4px 10px", borderRadius: 4,
                  background: "rgba(8,8,8,0.7)", backdropFilter: "blur(8px)",
                  border: `1px solid ${BORDER}`, fontSize: 11, color: GOLD_D, letterSpacing: 1,
                }}>{p.tag}</span>
                <span style={{
                  position: "absolute", bottom: 18, right: 24,
                  fontFamily: "'Cormorant Garamond', Georgia, serif",
                  fontSize: 80, fontWeight: 700, color: "rgba(201,168,76,0.07)", lineHeight: 1,
                  userSelect: "none",
                }}>{p.num}</span>
              </div>

              {/* details */}
              <div className="case-row">
                <div>
                  <h3 className="disp" style={{ fontSize: 30, fontWeight: 400, color: "#f0ebe2", marginBottom: 10 }}>{p.title}</h3>
                  <p style={{ color: "rgba(232,226,217,0.5)", fontSize: 14 }}>{p.solution}</p>
                </div>
                <div>
                  <p style={{ color: "rgba(232,226,217,0.7)", fontSize: 15, lineHeight: 1.7 }}>{p.problem}</p>
                  <a href="#contact" style={{
                    display: "inline-flex", alignItems: "center", gap: 8, marginTop: 18,
                    color: GOLD, textDecoration: "none", fontSize: 13, fontWeight: 500,
                    transition: "gap 0.2s",
                  }}
                    onMouseEnter={e => e.currentTarget.style.gap = "12px"}
                    onMouseLeave={e => e.currentTarget.style.gap = "8px"}
                  >View Case Study <ExternalLink size={13} /></a>
                </div>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

// ─── THE LAB ──────────────────────────────────────────────────────────────────
function Lab() {
  const items = [
    { icon: <FlaskConical size={18} color={GOLD} />, title: "Experiment 01", desc: "A short description of this passion project or experiment." },
    { icon: <Cpu size={18} color={GOLD} />, title: "Experiment 02", desc: "A short description of this passion project or experiment." },
    { icon: <Globe size={18} color={GOLD} />, title: "Experiment 03", desc: "A short description of this passion project or experiment." },
  ];

  return (
    <section id="lab" style={{ padding: "100px 40px", maxWidth: 1300, margin: "0 auto" }}>
      <Reveal>
        <p style={{ color: GOLD_D, fontSize: 12, letterSpacing: 3, textTransform: "uppercase", marginBottom: 12 }}>Side Projects</p>
        <h2 className="disp" style={{ fontSize: "clamp(36px, 4vw, 60px)", fontWeight: 300, color: "#f0ebe2", marginBottom: 64 }}>The Lab</h2>
      </Reveal>

      <div className="lab-grid">
        {items.map((item, i) => (
          <Reveal key={i} delay={i * 80}>
            <GoldCard style={{ height: "100%" }}>
              <div style={{ marginBottom: 16 }}>{item.icon}</div>
              <h3 style={{ fontSize: 16, fontWeight: 600, color: "#e8e2d9", marginBottom: 8 }}>{item.title}</h3>
              <p style={{ color: "rgba(232,226,217,0.45)", fontSize: 13, lineHeight: 1.7 }}>{item.desc}</p>
            </GoldCard>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

// ─── LAUNCHPAD ────────────────────────────────────────────────────────────────
function Launchpad() {
  const specs = [
    { icon: <Zap size={20} color={GOLD} />,     label: "Fast Delivery",     desc: "Shipped in days, not months." },
    { icon: <Code2 size={20} color={GOLD} />,    label: "Clean Code",        desc: "Maintainable & scalable." },
    { icon: <Shield size={20} color={GOLD} />,   label: "Secure by Default", desc: "Built with security in mind." },
    { icon: <Star size={20} color={GOLD} />,     label: "5-Star Support",    desc: "You're never left hanging." },
  ];

  return (
    <section id="launchpad" style={{ padding: "100px 40px", maxWidth: 1300, margin: "0 auto" }}>
      <Reveal>
        <p style={{ color: GOLD_D, fontSize: 12, letterSpacing: 3, textTransform: "uppercase", marginBottom: 12 }}>Services</p>
        <h2 className="disp" style={{ fontSize: "clamp(36px, 4vw, 60px)", fontWeight: 300, color: "#f0ebe2", marginBottom: 20 }}>Launchpad</h2>
        <p style={{ color: "rgba(232,226,217,0.45)", fontSize: 16, maxWidth: 520, marginBottom: 64, lineHeight: 1.75 }}>
          Get your MVP or landing page built and live — premium quality, fixed price, fast turnaround.
        </p>
      </Reveal>

      <Reveal delay={100}>
        <div style={{
          border: `1px solid ${BORDER}`, borderRadius: 20, padding: "60px 48px",
          background: GOLD_GLOW, marginBottom: 48,
          display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 32,
        }}>
          <div>
            <p style={{ color: GOLD_D, fontSize: 12, letterSpacing: 2, textTransform: "uppercase", marginBottom: 10 }}>Starting at</p>
            <p className="disp" style={{ fontSize: 72, fontWeight: 300, color: GOLD, lineHeight: 1 }}>$100</p>
            <p style={{ color: "rgba(232,226,217,0.4)", marginTop: 8, fontSize: 14 }}>per project</p>
          </div>
          <a href="#contact" style={{
            padding: "16px 40px", borderRadius: 8, textDecoration: "none",
            background: GOLD, color: "#080808",
            fontWeight: 700, fontSize: 14, letterSpacing: 0.5,
            boxShadow: `0 0 32px ${GOLD_GLOW_S}`,
            transition: "all 0.25s ease",
            whiteSpace: "nowrap",
          }}
            onMouseEnter={e => { e.currentTarget.style.background = GOLD_L; e.currentTarget.style.transform = "translateY(-2px)"; }}
            onMouseLeave={e => { e.currentTarget.style.background = GOLD; e.currentTarget.style.transform = "none"; }}
          >Get Started</a>
        </div>
      </Reveal>

      <Reveal delay={180}>
        <div className="specs-grid">
          {specs.map((s, i) => (
            <GoldCard key={i} style={{ textAlign: "center" }}>
              <div style={{ marginBottom: 12, display: "flex", justifyContent: "center" }}>{s.icon}</div>
              <p style={{ fontWeight: 600, fontSize: 14, color: "#e8e2d9", marginBottom: 6 }}>{s.label}</p>
              <p style={{ color: "rgba(232,226,217,0.4)", fontSize: 12 }}>{s.desc}</p>
            </GoldCard>
          ))}
        </div>
      </Reveal>
    </section>
  );
}

// ─── CONTACT ──────────────────────────────────────────────────────────────────
function Contact() {
  const inputStyle = {
    width: "100%", padding: "14px 0",
    background: "transparent", border: "none", borderBottom: `1px solid ${BORDER}`,
    color: "#e8e2d9", fontSize: 15, outline: "none",
    transition: "border-color 0.2s",
    fontFamily: "'DM Sans', system-ui, sans-serif",
  };

  return (
    <section id="contact" style={{ padding: "100px 40px", maxWidth: 720, margin: "0 auto" }}>
      <Reveal>
        <p style={{ color: GOLD_D, fontSize: 12, letterSpacing: 3, textTransform: "uppercase", marginBottom: 12 }}>Get In Touch</p>
        <h2 className="disp" style={{ fontSize: "clamp(36px, 4vw, 60px)", fontWeight: 300, color: "#f0ebe2", marginBottom: 16 }}>Let's build something.</h2>
        <p style={{ color: "rgba(232,226,217,0.4)", marginBottom: 56, fontSize: 15 }}>Drop me a line — I respond within 24 hours.</p>
      </Reveal>

      <Reveal delay={100}>
        <form style={{ display: "flex", flexDirection: "column", gap: 32 }}
          onSubmit={e => { e.preventDefault(); alert("Message sent! I'll be in touch soon."); }}>
          <input placeholder="Your Name" required style={inputStyle}
            onFocus={e => e.target.style.borderColor = GOLD}
            onBlur={e => e.target.style.borderColor = BORDER} />
          <input placeholder="Your Email" type="email" required style={inputStyle}
            onFocus={e => e.target.style.borderColor = GOLD}
            onBlur={e => e.target.style.borderColor = BORDER} />
          <input placeholder="Subject" style={inputStyle}
            onFocus={e => e.target.style.borderColor = GOLD}
            onBlur={e => e.target.style.borderColor = BORDER} />
          <textarea placeholder="Your Message" rows={5} required style={{ ...inputStyle, resize: "vertical" }}
            onFocus={e => e.target.style.borderColor = GOLD}
            onBlur={e => e.target.style.borderColor = BORDER} />
          <button type="submit" style={{
            padding: "15px 40px", borderRadius: 8,
            background: GOLD, color: "#080808",
            fontWeight: 700, fontSize: 14, letterSpacing: 0.5,
            border: "none", cursor: "pointer",
            boxShadow: `0 0 24px ${GOLD_GLOW_S}`,
            transition: "all 0.25s ease",
            alignSelf: "flex-start",
          }}
            onMouseEnter={e => { e.currentTarget.style.background = GOLD_L; e.currentTarget.style.transform = "translateY(-2px)"; }}
            onMouseLeave={e => { e.currentTarget.style.background = GOLD; e.currentTarget.style.transform = "none"; }}
          >Send Message</button>
        </form>
      </Reveal>
    </section>
  );
}

// ─── DISCLOSURE ───────────────────────────────────────────────────────────────
function Disclosure() {
  return (
    <section style={{ padding: "40px", maxWidth: 1300, margin: "0 auto" }}>
      <div style={{
        border: `1px solid ${BORDER}`, borderRadius: 12, padding: "24px 32px",
        background: GOLD_GLOW,
      }}>
        <p style={{ color: GOLD_D, fontSize: 11, letterSpacing: 2, textTransform: "uppercase", marginBottom: 8 }}>AI Collaboration Disclosure</p>
        <p style={{ color: "rgba(232,226,217,0.4)", fontSize: 13, lineHeight: 1.7 }}>
          This portfolio was designed and built in collaboration with AI tools (Claude Code). All content, creative direction, and final decisions were made by Sai Pasumarthi. Remove this section before going live.
        </p>
      </div>
    </section>
  );
}

// ─── FOOTER ───────────────────────────────────────────────────────────────────
function Footer() {
  const socials = [
    { icon: <GithubIcon size={15} />,   href: "https://github.com/" },
    { icon: <LinkedinIcon size={15} />, href: "https://linkedin.com/in/" },
    { icon: <Mail size={15} />,     href: "mailto:sai@saipasumarthi.ca" },
  ];

  return (
    <footer style={{
      borderTop: `1px solid ${BORDER}`,
      padding: "40px",
      maxWidth: 1300, margin: "0 auto",
      display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 20,
    }}>
      <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
        <span className="disp" style={{ fontSize: 18, fontWeight: 600, color: "#e8e2d9", letterSpacing: 2 }}>S.A.I.</span>
        <span style={{ width: 5, height: 5, borderRadius: "50%", background: GOLD, display: "inline-block" }} />
      </div>

      <p style={{ color: "rgba(232,226,217,0.25)", fontSize: 12 }}>
        © {new Date().getFullYear()} Sai Pasumarthi. All rights reserved.
      </p>

      <div style={{ display: "flex", gap: 16 }}>
        {socials.map((s, i) => (
          <a key={i} href={s.href} target="_blank" rel="noreferrer" style={{
            color: "rgba(232,226,217,0.35)", transition: "color 0.2s",
          }}
            onMouseEnter={e => e.currentTarget.style.color = GOLD}
            onMouseLeave={e => e.currentTarget.style.color = "rgba(232,226,217,0.35)"}
          >{s.icon}</a>
        ))}
      </div>
    </footer>
  );
}

// ─── APP ──────────────────────────────────────────────────────────────────────
function App() {
  useReveal();

  return (
    <>
      <style>{CSS}</style>
      <OrbBg />
      <div style={{ position: "relative", zIndex: 1 }}>
        <Nav />
        <Hero />
        <Bento />
        <Work />
        <Lab />
        <Launchpad />
        <Contact />
        <Disclosure />
        <Footer />
      </div>
    </>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
