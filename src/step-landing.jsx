
import { useState, useEffect, useRef } from "react";

// ─── Utility: useInView hook ───────────────────────────────────────────────
function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVisible(true); obs.disconnect(); } },
      { threshold }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, visible];
}
function StepCard({ s, i }) {
  const [sRef, sVisible] = useInView();

  return (
    <div
      ref={sRef}
      style={{
        opacity: sVisible ? 1 : 0,
        transform: sVisible
          ? "translateY(0)"
          : "translateY(40px)",
        transition: `all 0.6s ${i * 0.12}s ease`,
        textAlign: "center",
      }}
    >
      <h3>{s.title}</h3>
    </div>
  );
}
// ─── Floating particle background ─────────────────────────────────────────
function Particles() {
  const particles = Array.from({ length: 28 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: Math.random() * 3 + 1,
    dur: Math.random() * 14 + 10,
    delay: Math.random() * 8,
    opacity: Math.random() * 0.4 + 0.1,
  }));
  return (
    <div style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 0, overflow: "hidden" }}>
      {particles.map(p => (
        <div key={p.id} style={{
          position: "absolute",
          left: `${p.x}%`,
          top: `${p.y}%`,
          width: p.size,
          height: p.size,
          borderRadius: "50%",
          background: `hsl(${190 + p.id * 8}, 90%, 65%)`,
          opacity: p.opacity,
          animation: `floatUp ${p.dur}s ${p.delay}s infinite ease-in-out`,
          filter: "blur(0.5px)",
        }} />
      ))}
    </div>
  );
}

// ─── Nav ───────────────────────────────────────────────────────────────────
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
      padding: "0 2rem",
      height: 68,
      display: "flex", alignItems: "center", justifyContent: "space-between",
      background: scrolled ? "rgba(4,6,20,0.82)" : "transparent",
      backdropFilter: scrolled ? "blur(18px)" : "none",
      borderBottom: scrolled ? "1px solid rgba(0,210,255,0.08)" : "none",
      transition: "all 0.35s ease",
    }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <div style={{
          width: 36, height: 36, borderRadius: 10,
          background: "linear-gradient(135deg, #00d2ff, #7b2fff)",
          display: "flex", alignItems: "center", justifyContent: "center",
          fontFamily: "'Syne', sans-serif", fontWeight: 900, fontSize: 16, color: "#fff",
          boxShadow: "0 0 20px rgba(0,210,255,0.4)",
        }}>S</div>
        <span style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 20, color: "#fff", letterSpacing: 1 }}>STEP</span>
      </div>
      <div style={{ display: "flex", gap: "2rem", alignItems: "center" }}>
        {["Features", "How It Works", "Community"].map(item => (
          <a key={item} href={`#${item.replace(/ /g, "").toLowerCase()}`} style={{
            color: "rgba(255,255,255,0.65)",
            fontSize: 14, fontFamily: "'DM Sans', sans-serif",
            fontWeight: 500, textDecoration: "none",
            transition: "color 0.2s",
          }}
            onMouseEnter={e => e.target.style.color = "#00d2ff"}
            onMouseLeave={e => e.target.style.color = "rgba(255,255,255,0.65)"}
          >{item}</a>
        ))}
        <button style={{
          padding: "0.5rem 1.3rem",
          borderRadius: 8,
          border: "1px solid rgba(0,210,255,0.4)",
          background: "rgba(0,210,255,0.08)",
          color: "#00d2ff", fontSize: 13,
          fontFamily: "'DM Sans', sans-serif", fontWeight: 600,
          cursor: "pointer", transition: "all 0.2s",
          letterSpacing: 0.3,
        }}
          onMouseEnter={e => { e.target.style.background = "rgba(0,210,255,0.18)"; e.target.style.boxShadow = "0 0 16px rgba(0,210,255,0.25)"; }}
          onMouseLeave={e => { e.target.style.background = "rgba(0,210,255,0.08)"; e.target.style.boxShadow = "none"; }}
        >Get Early Access</button>
      </div>
    </nav>
  );
}

// ─── Hero ──────────────────────────────────────────────────────────────────
function FloatingJobCard({ top, left, right, delay, title, tag, price, color }) {
  return (
    <div style={{
      position: "absolute", top, left, right,
      background: "rgba(12,16,40,0.75)",
      backdropFilter: "blur(16px)",
      border: "1px solid rgba(0,210,255,0.15)",
      borderRadius: 14,
      padding: "0.9rem 1.1rem",
      width: 190,
      animation: `floatCard 5s ${delay}s infinite ease-in-out`,
      boxShadow: "0 8px 40px rgba(0,0,0,0.4), 0 0 20px rgba(0,210,255,0.06)",
      zIndex: 3,
    }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
        <span style={{ fontSize: 10, fontFamily: "'DM Sans', sans-serif", fontWeight: 700, letterSpacing: 1, color: color || "#00d2ff", textTransform: "uppercase" }}>{tag}</span>
        <span style={{ fontSize: 13, fontWeight: 700, color: "#fff", fontFamily: "'Syne', sans-serif" }}>{price}</span>
      </div>
      <div style={{ fontSize: 13, color: "rgba(255,255,255,0.85)", fontFamily: "'DM Sans', sans-serif", fontWeight: 500, lineHeight: 1.4 }}>{title}</div>
      <div style={{ marginTop: 8, display: "flex", gap: 4 }}>
        {[...Array(5)].map((_, i) => (
          <div key={i} style={{ width: 6, height: 6, borderRadius: "50%", background: i < 4 ? color || "#00d2ff" : "rgba(255,255,255,0.15)" }} />
        ))}
        <span style={{ fontSize: 10, color: "rgba(255,255,255,0.4)", fontFamily: "'DM Sans', sans-serif", marginLeft: 4 }}>4.9</span>
      </div>
    </div>
  );
}

function Hero() {
  return (
    <section style={{
      minHeight: "100vh",
      display: "flex", alignItems: "center", justifyContent: "center",
      position: "relative", overflow: "hidden",
      padding: "8rem 2rem 4rem",
      flexDirection: "column",
      textAlign: "center",
    }}>
      {/* Gradient orbs */}
      <div style={{ position: "absolute", top: "10%", left: "15%", width: 500, height: 500, borderRadius: "50%", background: "radial-gradient(circle, rgba(0,210,255,0.12) 0%, transparent 70%)", animation: "pulse 6s infinite ease-in-out", pointerEvents: "none" }} />
      <div style={{ position: "absolute", bottom: "5%", right: "10%", width: 400, height: 400, borderRadius: "50%", background: "radial-gradient(circle, rgba(123,47,255,0.14) 0%, transparent 70%)", animation: "pulse 7s 2s infinite ease-in-out", pointerEvents: "none" }} />

      {/* Badge */}
      <div style={{
        display: "inline-flex", alignItems: "center", gap: 8,
        background: "rgba(0,210,255,0.08)", border: "1px solid rgba(0,210,255,0.2)",
        borderRadius: 99, padding: "0.35rem 1rem",
        marginBottom: "1.8rem",
        animation: "fadeUp 0.6s ease both",
      }}>
        <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#00d2ff", boxShadow: "0 0 8px #00d2ff", animation: "blink 1.5s infinite" }} />
        <span style={{ fontSize: 12, color: "rgba(255,255,255,0.7)", fontFamily: "'DM Sans', sans-serif", fontWeight: 500, letterSpacing: 0.5 }}>Now live on campuses across Nigeria</span>
      </div>

      {/* Headline */}
      <h1 style={{
        fontFamily: "'Syne', sans-serif",
        fontWeight: 900,
        fontSize: "clamp(2.6rem, 6vw, 5.2rem)",
        lineHeight: 1.08,
        color: "#fff",
        maxWidth: 820,
        marginBottom: "1.5rem",
        animation: "fadeUp 0.7s 0.1s ease both",
        position: "relative", zIndex: 2,
      }}>
        Empowering{" "}
        <span style={{ position: "relative", display: "inline-block" }}>
          <span style={{ background: "linear-gradient(90deg, #00d2ff, #7b2fff, #ff6b6b)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>Student Talent</span>
          <svg style={{ position: "absolute", bottom: -6, left: 0, width: "100%", overflow: "visible" }} height="8" viewBox="0 0 200 8">
            <path d="M0,6 Q50,0 100,5 Q150,10 200,4" stroke="url(#ul)" strokeWidth="2.5" fill="none" strokeLinecap="round" />
            <defs><linearGradient id="ul" x1="0" x2="1"><stop offset="0%" stopColor="#00d2ff" /><stop offset="100%" stopColor="#7b2fff" /></linearGradient></defs>
          </svg>
        </span>
        <br />Across Every Campus
      </h1>

      <p style={{
        fontFamily: "'DM Sans', sans-serif",
        fontSize: "clamp(1rem, 2vw, 1.2rem)",
        color: "rgba(255,255,255,0.55)",
        maxWidth: 540,
        lineHeight: 1.7,
        marginBottom: "2.5rem",
        animation: "fadeUp 0.7s 0.2s ease both",
        position: "relative", zIndex: 2,
      }}>
        STEP connects university students to hire each other for services — from tutoring to design, laundry to tech repairs. Your campus. Your marketplace.
      </p>

      {/* CTAs */}
      <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", justifyContent: "center", animation: "fadeUp 0.7s 0.3s ease both", position: "relative", zIndex: 2 }}>
        <button style={{
          padding: "0.9rem 2rem", borderRadius: 12,
          background: "linear-gradient(135deg, #00d2ff, #7b2fff)",
          border: "none", color: "#fff",
          fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: 15,
          cursor: "pointer", letterSpacing: 0.4,
          boxShadow: "0 4px 32px rgba(0,210,255,0.35)",
          transition: "transform 0.2s, box-shadow 0.2s",
          display: "flex", alignItems: "center", gap: 8,
        }}
          onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = "0 8px 40px rgba(0,210,255,0.5)"; }}
          onMouseLeave={e => { e.currentTarget.style.transform = ""; e.currentTarget.style.boxShadow = "0 4px 32px rgba(0,210,255,0.35)"; }}
        >
          <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24"><path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.7 9.05 7.4c1.36.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.39-1.32 2.76-2.53 3.99zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z" /></svg>
          Download for iOS
        </button>
        <button style={{
          padding: "0.9rem 2rem", borderRadius: 12,
          background: "rgba(255,255,255,0.06)",
          border: "1px solid rgba(255,255,255,0.14)", color: "#fff",
          fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: 15,
          cursor: "pointer", letterSpacing: 0.4,
          backdropFilter: "blur(8px)",
          transition: "all 0.2s",
          display: "flex", alignItems: "center", gap: 8,
        }}
          onMouseEnter={e => { e.currentTarget.style.background = "rgba(255,255,255,0.1)"; e.currentTarget.style.transform = "translateY(-2px)"; }}
          onMouseLeave={e => { e.currentTarget.style.background = "rgba(255,255,255,0.06)"; e.currentTarget.style.transform = ""; }}
        >
          <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24"><path d="M3.18 23.76c.3.17.64.24.99.19l11.8-11.8-3.38-3.37L3.18 23.76zm15.6-13.27L15.64 8.3l2.25-2.25c.54-.54.54-1.42 0-1.96L14.1.31c-.54-.54-1.42-.54-1.96 0L.55 11.9c-.54.54-.54 1.42 0 1.96l3.79 3.79 11.45-6.49c.47-.27 1.07-.13 1.38.34.3.47.14 1.08-.33 1.38l-11.58 6.56 3.01 3.01c.54.54 1.42.54 1.96 0l8.93-8.93c.54-.54.54-1.42 0-1.96l-1.98-1.97z" /></svg>
          Get on Android
        </button>
      </div>

      {/* Social proof */}
      <div style={{ display: "flex", gap: "0.5rem", alignItems: "center", marginTop: "2.5rem", animation: "fadeUp 0.7s 0.4s ease both", position: "relative", zIndex: 2 }}>
        <div style={{ display: "flex" }}>
          {["#00d2ff", "#7b2fff", "#ff6b6b", "#ffbe00", "#00ff9d"].map((c, i) => (
            <div key={i} style={{
              width: 28, height: 28, borderRadius: "50%",
              background: `linear-gradient(135deg, ${c}, ${c}88)`,
              border: "2px solid #040614",
              marginLeft: i === 0 ? 0 : -8,
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 10, fontWeight: 700, color: "#fff", fontFamily: "'Syne', sans-serif",
            }}>{String.fromCharCode(65 + i)}</div>
          ))}
        </div>
        <span style={{ fontSize: 13, color: "rgba(255,255,255,0.5)", fontFamily: "'DM Sans', sans-serif" }}>
          <strong style={{ color: "#fff" }}>2,400+</strong> students already on the platform
        </span>
      </div>

      {/* Floating cards */}
      <div style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
        <FloatingJobCard top="22%" left="3%" title="Need a logo designed — campus event this Friday" tag="Design" price="₦3,500" delay={0} />
        <FloatingJobCard top="35%" right="3%" title="Math tutor needed for WAEC prep sessions" tag="Tutoring" price="₦2,000/hr" color="#7b2fff" delay={1.5} />
        <FloatingJobCard top="65%" left="5%" title="Laundry pickup & fold service, 24hr turnaround" tag="Laundry" price="₦1,800" color="#ff6b6b" delay={0.8} />
        <FloatingJobCard top="70%" right="4%" title="iPhone screen repair — same day, guaranteed" tag="Tech Repair" price="₦8,000" color="#00ff9d" delay={2.2} />
      </div>
    </section>
  );
}

// ─── Features ──────────────────────────────────────────────────────────────
const features = [
  { icon: "📋", title: "Post Any Job", desc: "Got something you need done on campus? Post it in seconds. Add a budget, describe the task, and watch students respond." , color: "#00d2ff" },
  { icon: "💬", title: "Real-Time Messaging", desc: "Chat directly with the student you want to hire. Negotiate, clarify, and confirm all within STEP's secure inbox.", color: "#7b2fff" },
  { icon: "🔒", title: "Secure Payments", desc: "Money sits in escrow until the job is done. Pay with confidence — release funds only when you're satisfied.", color: "#ff6b6b" },
  { icon: "🎓", title: "Verified Students", desc: "Every user is verified through their university ID. No strangers — only campus-vetted talent.", color: "#ffbe00" },
  { icon: "⚡", title: "Instant Hiring", desc: "Skip the long back-and-forth. Browse profiles, check ratings, and hire the right student with one tap.", color: "#00ff9d" },
  { icon: "🌍", title: "Campus Network", desc: "Your marketplace is hyper-local. Find help that's walking distance away, not on the other side of the city.", color: "#ff6bda" },
];

function FeatureCard({ icon, title, desc, color, delay }) {
  const [ref, visible] = useInView();
  const [hovered, setHovered] = useState(false);
  return (
    <div ref={ref} style={{
      background: hovered ? "rgba(18,24,60,0.9)" : "rgba(10,14,40,0.6)",
      border: `1px solid ${hovered ? color + "55" : "rgba(255,255,255,0.06)"}`,
      borderRadius: 20,
      padding: "2rem",
      transition: "all 0.35s ease",
      cursor: "default",
      opacity: visible ? 1 : 0,
      transform: visible ? "translateY(0)" : "translateY(30px)",
      transitionDelay: `${delay}s`,
      boxShadow: hovered ? `0 8px 48px ${color}22, 0 0 0 1px ${color}22` : "none",
      position: "relative", overflow: "hidden",
    }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {hovered && <div style={{ position: "absolute", inset: 0, background: `radial-gradient(circle at 30% 30%, ${color}11, transparent 60%)`, pointerEvents: "none" }} />}
      <div style={{ fontSize: 32, marginBottom: "1rem" }}>{icon}</div>
      <h3 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 18, color: "#fff", marginBottom: "0.6rem" }}>{title}</h3>
      <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: "rgba(255,255,255,0.5)", lineHeight: 1.7 }}>{desc}</p>
      <div style={{ marginTop: "1.2rem", height: 2, width: hovered ? "100%" : "0%", background: `linear-gradient(90deg, ${color}, transparent)`, transition: "width 0.4s ease", borderRadius: 2 }} />
    </div>
  );
}

function Features() {
  const [ref, visible] = useInView();
  return (
    <section id="features" style={{ padding: "7rem 2rem", maxWidth: 1160, margin: "0 auto" }}>
      <div ref={ref} style={{ textAlign: "center", marginBottom: "4rem", opacity: visible ? 1 : 0, transform: visible ? "none" : "translateY(20px)", transition: "all 0.6s ease" }}>
        <div style={{ display: "inline-block", fontSize: 11, fontFamily: "'DM Sans', sans-serif", fontWeight: 700, letterSpacing: 2, color: "#00d2ff", textTransform: "uppercase", marginBottom: "1rem", background: "rgba(0,210,255,0.08)", border: "1px solid rgba(0,210,255,0.2)", borderRadius: 99, padding: "0.3rem 1rem" }}>Platform Features</div>
        <h2 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 900, fontSize: "clamp(2rem, 4vw, 3rem)", color: "#fff", marginBottom: "1rem" }}>
          Everything you need to<br />
          <span style={{ background: "linear-gradient(90deg, #00d2ff, #7b2fff)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>hustle smarter on campus</span>
        </h2>
        <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 16, color: "rgba(255,255,255,0.45)", maxWidth: 480, margin: "0 auto" }}>Built for students, by students. Every feature designed to remove friction and create real economic opportunity.</p>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: "1.5rem" }}>
        {features.map((f, i) => <FeatureCard key={i} {...f} delay={i * 0.07} />)}
      </div>
    </section>
  );
}

// ─── How It Works ──────────────────────────────────────────────────────────
const steps = [
  { num: "01", title: "Post the Job", desc: "Describe what you need — a haircut, help with code, a graphic, or anything on campus. Set your budget and post.", icon: "📝", color: "#00d2ff" },
  { num: "02", title: "Students Apply", desc: "Interested students message you directly. Browse their ratings, reviews, and past work before deciding.", icon: "✋", color: "#7b2fff" },
  { num: "03", title: "Hire Instantly", desc: "Found the right fit? Hire them with one tap. Your funds are secured in STEP until the work is done.", icon: "⚡", color: "#ff6b6b" },
  { num: "04", title: "Pay Securely", desc: "Release payment once you're happy. STEP handles the transaction — no cash, no awkward moments.", icon: "💸", color: "#00ff9d" },
];

function HowItWorks() {
  const [ref, visible] = useInView();
  return (
    <section id="howitworks" style={{ padding: "7rem 2rem", maxWidth: 1100, margin: "0 auto", position: "relative" }}>
      <div ref={ref} style={{ textAlign: "center", marginBottom: "5rem", opacity: visible ? 1 : 0, transform: visible ? "none" : "translateY(20px)", transition: "all 0.6s ease" }}>
        <div style={{ display: "inline-block", fontSize: 11, fontFamily: "'DM Sans', sans-serif", fontWeight: 700, letterSpacing: 2, color: "#7b2fff", textTransform: "uppercase", marginBottom: "1rem", background: "rgba(123,47,255,0.08)", border: "1px solid rgba(123,47,255,0.2)", borderRadius: 99, padding: "0.3rem 1rem" }}>How It Works</div>
        <h2 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 900, fontSize: "clamp(2rem, 4vw, 3rem)", color: "#fff", marginBottom: "1rem" }}>Simple as 1, 2, 3, 4</h2>
        <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 16, color: "rgba(255,255,255,0.45)", maxWidth: 440, margin: "0 auto" }}>No complicated setup. No third-party apps. Just STEP.</p>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: "2rem", position: "relative" }}>
        {/* Connector line */}
        <div style={{ position: "absolute", top: 52, left: "12%", right: "12%", height: 1, background: "linear-gradient(90deg, transparent, #00d2ff44, #7b2fff44, transparent)", display: "none" }} />
       {steps.map((s, i) => (
  <StepCard key={i} s={s} i={i} />
))}
      </div>
    </section>
  );
}
function BenefitCard({ col, ci }) {
  const [cRef, cVisible] = useInView();

  return (
    <div
      ref={cRef}
      style={{
        background: "rgba(10,14,40,0.6)",
        border: `1px solid ${col.color}22`,
        borderRadius: 24,
        padding: "2.5rem",
        opacity: cVisible ? 1 : 0,
        transform: cVisible
          ? "none"
          : `translateX(${ci === 0 ? -30 : 30}px)`,
        transition: "all 0.7s ease",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: 0,
          right: 0,
          width: 200,
          height: 200,
          background: `radial-gradient(circle, ${col.color}0d, transparent 70%)`,
          pointerEvents: "none",
        }}
      />

      <div
        style={{
          fontSize: 11,
          fontFamily: "'DM Sans', sans-serif",
          fontWeight: 700,
          letterSpacing: 2,
          color: col.color,
          textTransform: "uppercase",
          marginBottom: "1.5rem",
          background: `${col.color}11`,
          border: `1px solid ${col.color}33`,
          borderRadius: 99,
          padding: "0.3rem 1rem",
          display: "inline-block",
        }}
      >
        {col.tag}
      </div>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "0.9rem",
        }}
      >
        {col.items.map((item, i) => (
          <div
            key={i}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "0.8rem",
              fontFamily: "'DM Sans', sans-serif",
              fontSize: 15,
              color: "rgba(255,255,255,0.75)",
              fontWeight: 500,
            }}
          >
            <span>{item}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Benefits ──────────────────────────────────────────────────────────────
function Benefits() {
  const [ref, visible] = useInView();
  return (
    <section style={{ padding: "7rem 2rem", maxWidth: 1100, margin: "0 auto" }}>
      <div ref={ref} style={{ textAlign: "center", marginBottom: "4rem", opacity: visible ? 1 : 0, transform: visible ? "none" : "translateY(20px)", transition: "all 0.6s ease" }}>
        <div style={{ display: "inline-block", fontSize: 11, fontFamily: "'DM Sans', sans-serif", fontWeight: 700, letterSpacing: 2, color: "#ff6b6b", textTransform: "uppercase", marginBottom: "1rem", background: "rgba(255,107,107,0.08)", border: "1px solid rgba(255,107,107,0.2)", borderRadius: 99, padding: "0.3rem 1rem" }}>Benefits</div>
        <h2 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 900, fontSize: "clamp(2rem, 4vw, 3rem)", color: "#fff" }}>
          Built for both sides of the<br />
          <span style={{ background: "linear-gradient(90deg, #ff6b6b, #ffbe00)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>campus economy</span>
        </h2>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "2rem" }}>
        {[
          {
            tag: "For Students Hiring", color: "#00d2ff",
            items: ["⚡ Fast help from students nearby", "✅ Verified campus talent only", "💰 Affordable student-friendly prices", "🔒 Money protected until job is done", "⭐ Transparent ratings & reviews", "📱 Hire with one tap, anywhere"],
          },
          {
            tag: "For Students Working", color: "#7b2fff",
            items: ["💸 Earn real income on your schedule", "🧠 Build a portfolio while studying", "🌐 Grow your reputation on campus", "🕐 Flexible — work between classes", "🎯 Get matched to your skill set", "🚀 Launch your freelance career early"],
          },
        ].map((col, ci) => {[
  {
    tag: "For Students Hiring",
    color: "#00d2ff",
    items: [
      "⚡ Fast help from students nearby",
      "✅ Verified campus talent only",
      "💰 Affordable student-friendly prices",
      "🔒 Money protected until job is done",
      "⭐ Transparent ratings & reviews",
      "📱 Hire with one tap, anywhere",
    ],
  },
  {
    tag: "For Students Working",
    color: "#7b2fff",
    items: [
      "💸 Earn real income on your schedule",
      "🧠 Build a portfolio while studying",
      "🌐 Grow your reputation on campus",
      "🕐 Flexible — work between classes",
      "🎯 Get matched to your skill set",
      "🚀 Launch your freelance career early",
    ],
  },
].map((col, ci) => (
  <BenefitCard key={ci} col={col} ci={ci} />
))}
         
        )}
      </div>
    </section>
  );
}

// ─── Stats ─────────────────────────────────────────────────────────────────
function Stats() {
  const [ref, visible] = useInView();
  const stats = [
    { val: "2,400+", label: "Students Joined", color: "#00d2ff" },
    { val: "14", label: "Campuses Active", color: "#7b2fff" },
    { val: "₦18M+", label: "Paid to Students", color: "#ff6b6b" },
    { val: "4.9★", label: "Avg. Rating", color: "#ffbe00" },
  ];
  return (
    <section style={{ padding: "5rem 2rem" }}>
      <div ref={ref} style={{
        maxWidth: 1000, margin: "0 auto",
        background: "linear-gradient(135deg, rgba(0,210,255,0.06), rgba(123,47,255,0.06))",
        border: "1px solid rgba(255,255,255,0.07)",
        borderRadius: 28, padding: "3rem 2rem",
        display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
        gap: "2rem", textAlign: "center",
        opacity: visible ? 1 : 0, transform: visible ? "none" : "translateY(30px)",
        transition: "all 0.7s ease",
      }}>
        {stats.map((s, i) => (
          <div key={i} style={{ transition: `all 0.4s ${i * 0.1}s ease` }}>
            <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 900, fontSize: "2.4rem", color: s.color, marginBottom: "0.3rem", textShadow: `0 0 30px ${s.color}55` }}>{s.val}</div>
            <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: "rgba(255,255,255,0.45)", fontWeight: 500 }}>{s.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

// ─── Testimonials ──────────────────────────────────────────────────────────
const testimonials = [
  { name: "Adaeze O.", school: "UNILAG", role: "Graphic Designer", text: "I made ₦45,000 in my first month just doing logo designs. STEP changed the way I think about my skills.", avatar: "A", color: "#00d2ff" },
  { name: "Tunde B.", school: "UI Ibadan", role: "Hiring Student", text: "Found a photographer for our departmental dinner in 10 minutes. The work was top notch and payment was safe.", avatar: "T", color: "#7b2fff" },
  { name: "Chioma N.", school: "OAU", role: "Tutor", text: "I run tutoring sessions between classes and withdraw to my bank account same day. This is the real campus hustle.", avatar: "C", color: "#ff6b6b" },
  { name: "Emeka J.", school: "FUTA", role: "Tech Repair", text: "My phone repair side hustle went from word-of-mouth to 20+ clients through STEP. My reputation is built.", avatar: "E", color: "#ffbe00" },
];

function TestimonialCard({ t, i }) {
  const [tRef, tVisible] = useInView();

  return (
    <div
      ref={tRef}
      style={{
        background: "rgba(10,14,40,0.7)",
        border: "1px solid rgba(255,255,255,0.07)",
        borderRadius: 20,
        padding: "1.8rem",
        opacity: tVisible ? 1 : 0,
        transform: tVisible
          ? "translateY(0)"
          : "translateY(30px)",
        transition: `all 0.6s ${i * 0.1}s ease`,
        position: "relative",
      }}
    >
      <div
        style={{
          display: "flex",
          gap: 10,
          alignItems: "center",
          marginBottom: "1rem",
        }}
      >
        <div
          style={{
            width: 42,
            height: 42,
            borderRadius: "50%",
            background: `linear-gradient(135deg, ${t.color}, ${t.color}88)`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontFamily: "'Syne', sans-serif",
            fontWeight: 900,
            fontSize: 16,
            color: "#fff",
            flexShrink: 0,
          }}
        >
          {t.avatar}
        </div>

        <div>
          <div
            style={{
              fontFamily: "'Syne', sans-serif",
              fontWeight: 800,
              fontSize: 14,
              color: "#fff",
            }}
          >
            {t.name}
          </div>

          <div
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: 12,
              color: "rgba(255,255,255,0.4)",
            }}
          >
            {t.role} · {t.school}
          </div>
        </div>
      </div>

      <div
        style={{
          display: "flex",
          gap: 2,
          marginBottom: "0.8rem",
        }}
      >
        {[...Array(5)].map((_, j) => (
          <span
            key={j}
            style={{
              color: t.color,
              fontSize: 13,
            }}
          >
            ★
          </span>
        ))}
      </div>

      <p
        style={{
          fontFamily: "'DM Sans', sans-serif",
          fontSize: 14,
          color: "rgba(255,255,255,0.6)",
          lineHeight: 1.7,
          fontStyle: "italic",
        }}
      >
        "{t.text}"
      </p>
    </div>
  );
}

function Testimonials() {
  const [ref, visible] = useInView();
  return (
    <section id="community" style={{ padding: "7rem 2rem", maxWidth: 1100, margin: "0 auto" }}>
      <div ref={ref} style={{ textAlign: "center", marginBottom: "4rem", opacity: visible ? 1 : 0, transform: visible ? "none" : "translateY(20px)", transition: "all 0.6s ease" }}>
        <div style={{ display: "inline-block", fontSize: 11, fontFamily: "'DM Sans', sans-serif", fontWeight: 700, letterSpacing: 2, color: "#ffbe00", textTransform: "uppercase", marginBottom: "1rem", background: "rgba(255,190,0,0.08)", border: "1px solid rgba(255,190,0,0.2)", borderRadius: 99, padding: "0.3rem 1rem" }}>Community</div>
        <h2 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 900, fontSize: "clamp(2rem, 4vw, 3rem)", color: "#fff" }}>Students are already winning</h2>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))", gap: "1.5rem" }}>
       {testimonials.map((t, i) => (
  <TestimonialCard key={i} t={t} i={i} />
))}
      </div>
    </section>
  );
}
function PhoneCard({ phone, pi }) {
  const [pRef, pVisible] = useInView();

  return (
    <div
      ref={pRef}
      style={{
        width: 240,
        background: "rgba(8,12,32,0.9)",
        border: `1px solid ${phone.color}33`,
        borderRadius: 32,
        padding: "0",
        overflow: "hidden",
        boxShadow: `0 20px 80px ${phone.color}22, 0 0 0 1px ${phone.color}11`,
        opacity: pVisible ? 1 : 0,
        transform: pVisible
          ? "translateY(0) rotate(0deg)"
          : `translateY(60px) rotate(${
              pi === 1 ? 0 : pi === 0 ? -3 : 3
            }deg)`,
        transition: `all 0.8s ${pi * 0.15}s cubic-bezier(0.23,1,0.32,1)`,
        animation: pVisible
          ? `floatCard 5s ${pi}s infinite ease-in-out`
          : "none",
      }}
    >
      <div
        style={{
          background: `linear-gradient(135deg, ${phone.color}22, transparent)`,
          padding: "1.5rem 1.2rem 1rem",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "0.5rem",
          }}
        >
          <span
            style={{
              fontFamily: "'Syne', sans-serif",
              fontWeight: 900,
              fontSize: 14,
              color: "#fff",
            }}
          >
            STEP
          </span>

          <div
            style={{
              width: 8,
              height: 8,
              borderRadius: "50%",
              background: phone.color,
              boxShadow: `0 0 8px ${phone.color}`,
            }}
          />
        </div>

        <div
          style={{
            fontFamily: "'Syne', sans-serif",
            fontWeight: 800,
            fontSize: 16,
            color: phone.color,
          }}
        >
          {phone.title}
        </div>
      </div>

      <div style={{ padding: "0.5rem 1.2rem 1.5rem" }}>
        {phone.items.map((item, i) => (
          <div
            key={i}
            style={{
              padding: "0.7rem 0",
              borderBottom:
                i < phone.items.length - 1
                  ? "1px solid rgba(255,255,255,0.05)"
                  : "none",
              fontFamily: "'DM Sans', sans-serif",
              fontSize: 13,
              color: "rgba(255,255,255,0.7)",
              lineHeight: 1.4,
            }}
          >
            {item}
          </div>
        ))}
      </div>
    </div>
  );
}
// ─── App Preview ───────────────────────────────────────────────────────────
function AppPreview() {
  const [ref, visible] = useInView();
  return (
    <section style={{ padding: "7rem 2rem", overflow: "hidden" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <div ref={ref} style={{ textAlign: "center", marginBottom: "4rem", opacity: visible ? 1 : 0, transform: visible ? "none" : "translateY(20px)", transition: "all 0.6s ease" }}>
          <div style={{ display: "inline-block", fontSize: 11, fontFamily: "'DM Sans', sans-serif", fontWeight: 700, letterSpacing: 2, color: "#00ff9d", textTransform: "uppercase", marginBottom: "1rem", background: "rgba(0,255,157,0.08)", border: "1px solid rgba(0,255,157,0.2)", borderRadius: 99, padding: "0.3rem 1rem" }}>App Preview</div>
          <h2 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 900, fontSize: "clamp(2rem, 4vw, 3rem)", color: "#fff" }}>Designed for the campus hustle</h2>
        </div>
        {/* Mock phone */}
        <div style={{ display: "flex", justifyContent: "center", gap: "2rem", flexWrap: "wrap" }}>
          {[
            { title: "Job Feed", color: "#00d2ff", items: ["📋 Logo Design · ₦3,500", "✂️ Haircut · ₦1,500", "📚 Maths Tutoring · ₦2,000/hr", "🍱 Food Delivery · ₦500"] },
            { title: "Messages", color: "#7b2fff", items: ["💬 Adaeze: I can deliver by 6pm", "✅ Job confirmed — ₦3,500 held", "⭐ Tunde left you 5 stars", "💸 Payment released to wallet"] },
            { title: "My Earnings", color: "#00ff9d", items: ["💰 This week: ₦14,200", "📈 +34% vs last week", "🏆 Top Designer — OAU", "💳 Withdraw to bank instantly"] },
          ].map((phone, pi) => {[
  {
    title: "Job Feed",
    color: "#00d2ff",
    items: [
      "📋 Logo Design · ₦3,500",
      "✂️ Haircut · ₦1,500",
      "📚 Maths Tutoring · ₦2,000/hr",
      "🍱 Food Delivery · ₦500",
    ],
  },
  {
    title: "Messages",
    color: "#7b2fff",
    items: [
      "💬 Adaeze: I can deliver by 6pm",
      "✅ Job confirmed — ₦3,500 held",
      "⭐ Tunde left you 5 stars",
      "💸 Payment released to wallet",
    ],
  },
  {
    title: "My Earnings",
    color: "#00ff9d",
    items: [
      "💰 This week: ₦14,200",
      "📈 +34% vs last week",
      "🏆 Top Designer — OAU",
      "💳 Withdraw to bank instantly",
    ],
  },
].map((phone, pi) => (
  <PhoneCard key={pi} phone={phone} pi={pi} />
))})}
        </div>
      </div>
    </section>
  );
}

// ─── Final CTA ─────────────────────────────────────────────────────────────
function CTA() {
  const [ref, visible] = useInView();
  return (
    <section style={{ padding: "7rem 2rem 10rem" }}>
      <div ref={ref} style={{
        maxWidth: 800, margin: "0 auto", textAlign: "center",
        opacity: visible ? 1 : 0, transform: visible ? "none" : "translateY(30px)",
        transition: "all 0.7s ease",
      }}>
        <div style={{
          background: "linear-gradient(135deg, rgba(0,210,255,0.08), rgba(123,47,255,0.08))",
          border: "1px solid rgba(255,255,255,0.08)",
          borderRadius: 32, padding: "5rem 3rem",
          position: "relative", overflow: "hidden",
        }}>
          <div style={{ position: "absolute", top: "-50%", left: "50%", transform: "translateX(-50%)", width: 600, height: 400, background: "radial-gradient(circle, rgba(0,210,255,0.1) 0%, transparent 60%)", pointerEvents: "none" }} />
          <div style={{ fontSize: 56, marginBottom: "1.5rem" }}>🚀</div>
          <h2 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 900, fontSize: "clamp(2rem, 5vw, 3.5rem)", color: "#fff", marginBottom: "1.2rem", lineHeight: 1.1 }}>
            Your campus hustle<br />
            <span style={{ background: "linear-gradient(90deg, #00d2ff, #7b2fff, #ff6b6b)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>starts now</span>
          </h2>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 17, color: "rgba(255,255,255,0.5)", marginBottom: "2.5rem", maxWidth: 420, margin: "0 auto 2.5rem" }}>
            Join 2,400+ students already earning, hiring, and building their futures — one campus gig at a time.
          </p>
          <div style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}>
            <button style={{
              padding: "1rem 2.5rem", borderRadius: 14,
              background: "linear-gradient(135deg, #00d2ff, #7b2fff)",
              border: "none", color: "#fff",
              fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 16,
              cursor: "pointer", boxShadow: "0 6px 40px rgba(0,210,255,0.4)",
              transition: "all 0.2s",
              letterSpacing: 0.5,
            }}
              onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-3px) scale(1.02)"; e.currentTarget.style.boxShadow = "0 12px 50px rgba(0,210,255,0.5)"; }}
              onMouseLeave={e => { e.currentTarget.style.transform = ""; e.currentTarget.style.boxShadow = "0 6px 40px rgba(0,210,255,0.4)"; }}
            >Download STEP Free</button>
            <button style={{
              padding: "1rem 2.5rem", borderRadius: 14,
              background: "rgba(255,255,255,0.07)",
              border: "1px solid rgba(255,255,255,0.15)", color: "#fff",
              fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: 16,
              cursor: "pointer", backdropFilter: "blur(8px)",
              transition: "all 0.2s", letterSpacing: 0.5,
            }}
              onMouseEnter={e => { e.currentTarget.style.background = "rgba(255,255,255,0.12)"; e.currentTarget.style.transform = "translateY(-2px)"; }}
              onMouseLeave={e => { e.currentTarget.style.background = "rgba(255,255,255,0.07)"; e.currentTarget.style.transform = ""; }}
            >Start Earning Today</button>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Footer ─────────────────────────────────────────────────────────────────
function Footer() {
  return (
    <footer style={{ borderTop: "1px solid rgba(255,255,255,0.06)", padding: "3rem 2rem" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "1rem" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 32, height: 32, borderRadius: 8, background: "linear-gradient(135deg, #00d2ff, #7b2fff)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'Syne', sans-serif", fontWeight: 900, fontSize: 14, color: "#fff" }}>S</div>
          <span style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 18, color: "#fff" }}>STEP</span>
          <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: "rgba(255,255,255,0.3)" }}>Student Talent Employment Platform</span>
        </div>
        <div style={{ display: "flex", gap: "2rem" }}>
          {["Privacy", "Terms", "Contact", "Careers"].map(link => (
            <a key={link} href="#" style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: "rgba(255,255,255,0.35)", textDecoration: "none", transition: "color 0.2s" }}
              onMouseEnter={e => e.target.style.color = "#00d2ff"}
              onMouseLeave={e => e.target.style.color = "rgba(255,255,255,0.35)"}
            >{link}</a>
          ))}
        </div>
        <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: "rgba(255,255,255,0.2)" }}>© 2025 STEP Technologies. All rights reserved.</div>
      </div>
    </footer>
  );
}

// ─── Global styles injected ────────────────────────────────────────────────
const globalCSS = `
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800;900&family=DM+Sans:ital,wght@0,400;0,500;0,600;0,700;1,400&display=swap');
  
  *, *::before, *::after { margin: 0; padding: 0; box-sizing: border-box; }
  
  html { scroll-behavior: smooth; }
  
  body {
    background: #040614;
    color: #fff;
    overflow-x: hidden;
  }
  
  ::-webkit-scrollbar { width: 6px; }
  ::-webkit-scrollbar-track { background: #040614; }
  ::-webkit-scrollbar-thumb { background: rgba(0,210,255,0.3); border-radius: 3px; }
  
  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(24px); }
    to { opacity: 1; transform: translateY(0); }
  }
  
  @keyframes floatUp {
    0%, 100% { transform: translateY(0px); opacity: var(--op, 0.2); }
    50% { transform: translateY(-30px); opacity: calc(var(--op, 0.2) + 0.1); }
  }
  
  @keyframes floatCard {
    0%, 100% { transform: translateY(0px) rotate(0deg); }
    33% { transform: translateY(-8px) rotate(0.5deg); }
    66% { transform: translateY(-4px) rotate(-0.5deg); }
  }
  
  @keyframes pulse {
    0%, 100% { opacity: 0.6; transform: scale(1); }
    50% { opacity: 1; transform: scale(1.08); }
  }
  
  @keyframes blink {
    0%, 100% { opacity: 1; }
    50% { opacity: 0.3; }
  }
  
  @keyframes gradientShift {
    0% { background-position: 0% 50%; }
    50% { background-position: 100% 50%; }
    100% { background-position: 0% 50%; }
  }
`;

// ─── App ───────────────────────────────────────────────────────────────────
export default function App() {
  return (
    <>
      <style>{globalCSS}</style>
      <div style={{ minHeight: "100vh", background: "#040614", position: "relative" }}>
        <Particles />
        <Nav />
        <main style={{ position: "relative", zIndex: 1 }}>
          <Hero />
          <Features />
          <HowItWorks />
          <Stats />
          <Benefits />
          <Testimonials />
          <AppPreview />
          <CTA />
        </main>
        <Footer />
      </div>
    </>
  );
}
