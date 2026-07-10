import { useState, useEffect, useRef } from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Logo from "./assets/logo.png";
import Contact from "./files/Contact.jsx";
import PrivacyPolicy from "./files/PrivacyPolicy.jsx";
import TermsOfService from "./files/TermsOfService.jsx";
import ScrollToTop from "./ScrollToTop";


<>
  
  <script
    dangerouslySetInnerHTML={{
      __html: `
        window["adrum-start-time"] = Date.now();

        (function(config) {
          config.appKey = "AD-AAB-AEA-UJC";

          config.adrumExtUrlHttp = "http://cdn.appdynamics.com";
          config.adrumExtUrlHttps = "https://cdn.appdynamics.com";

          config.beaconUrlHttp = "http://pdx-col.eum-appdynamics.com";
          config.beaconUrlHttps = "https://pdx-col.eum-appdynamics.com";

          config.useHTTPSAlways = true;

          config.resTiming = {
            bufSize: 200,
            clearResTimingOnBeaconSend: true
          };

          config.maxUrlLength = 512;
        })(window["adrum-config"] || (window["adrum-config"] = {}));
      `,
    }}
  />
  <script src="https://cdn.appdynamics.com/adrum/adrum-26.1.0.4742.js"></script>
</>


// ─── useInView ─────────────────────────────────────────────────────────────
function useInView(threshold = 0.1) {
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

// ─── useIsMobile ───────────────────────────────────────────────────────────
function useIsMobile() {
  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);
  return isMobile;
}

// ─── Soft blob background ──────────────────────────────────────────────────
function BlobBg() {
  return (
    <div style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 0, overflow: "hidden" }}>
      <div style={{ position: "absolute", top: "-10%", right: "-5%", width: 500, height: 500, borderRadius: "50%", background: "radial-gradient(circle, rgba(43,158,155,0.09) 0%, transparent 70%)", animation: "blobDrift 14s infinite ease-in-out" }} />
      <div style={{ position: "absolute", bottom: "10%", left: "-8%", width: 400, height: 400, borderRadius: "50%", background: "radial-gradient(circle, rgba(43,158,155,0.07) 0%, transparent 70%)", animation: "blobDrift 18s 3s infinite ease-in-out" }} />
    </div>
  );
}

// ─── NAV ───────────────────────────────────────────────────────────────────
function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const isMobile = useIsMobile();

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <>
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
        height: 64,
        display: "flex", alignItems: "center", justifyContent: "space-between",
        padding: "0 1.25rem",
        background: scrolled || menuOpen ? "rgba(255,255,255,0.96)" : "transparent",
        backdropFilter: scrolled || menuOpen ? "blur(20px)" : "none",
        borderBottom: scrolled || menuOpen ? "1px solid rgba(43,158,155,0.12)" : "none",
        transition: "all 0.35s ease",
      }}>

        
        {/* Logo */}
        <div style={{ display: "flex", alignItems: "center", gap: 9 }}>
          <img src={Logo} alt="STEP Logo" style={{ width: 100, height: 100 }} />

          <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 12, color: "#9BA5B4", fontWeight: 400 }}>Student Talent Employment Platform</span>
        </div>

        {/* Desktop links */}
        {!isMobile && (
          <div style={{ display: "flex", gap: "2rem", alignItems: "center" }}>
            {["Features", "How It Works", "Community"].map(item => (
              <a key={item} href={`#${item.replace(/ /g,"").toLowerCase()}`} style={{ color: "#5A6270", fontSize: 14, fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 500, textDecoration: "none", transition: "color 0.2s" }}
                onMouseEnter={e => e.target.style.color = "#2B9E9B"}
                onMouseLeave={e => e.target.style.color = "#5A6270"}
              >{item}</a>
            ))}
            <button style={{ padding: "0.5rem 1.3rem", borderRadius: 10, border: "none", background: "#2B9E9B", color: "#fff", fontSize: 13, fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, cursor: "pointer", transition: "all 0.2s", boxShadow: "0 4px 14px rgba(43,158,155,0.28)" }}
              onMouseEnter={e => { e.currentTarget.style.background = "#238885"; e.currentTarget.style.transform = "translateY(-1px)"; }}
              onMouseLeave={e => { e.currentTarget.style.background = "#2B9E9B"; e.currentTarget.style.transform = ""; }}
            >Get the App</button>
          </div>
        )}

        {/* Hamburger */}
        {isMobile && (
          <button onClick={() => setMenuOpen(o => !o)} style={{ background: "none", border: "none", cursor: "pointer", padding: "6px", display: "flex", flexDirection: "column", gap: 5 }}>
            {[0,1,2].map(i => (
              <div key={i} style={{ width: 22, height: 2, background: "#1A1A2E", borderRadius: 2, transition: "all 0.3s",
                transform: menuOpen ? (i===0 ? "rotate(45deg) translate(5px,5px)" : i===2 ? "rotate(-45deg) translate(5px,-5px)" : "scaleX(0)") : "none",
                opacity: menuOpen && i===1 ? 0 : 1,
              }} />
            ))}
          </button>
        )}
      </nav>

      {/* Mobile dropdown menu */}
      {isMobile && menuOpen && (
        <div style={{
          position: "fixed", top: 64, left: 0, right: 0, zIndex: 99,
          background: "rgba(255,255,255,0.98)", backdropFilter: "blur(20px)",
          borderBottom: "1px solid rgba(43,158,155,0.12)",
          padding: "1rem 1.5rem 1.5rem",
          display: "flex", flexDirection: "column", gap: "0.2rem",
          animation: "fadeUp 0.2s ease both",
        }}>
          {["Features", "How It Works", "Community"].map(item => (
            <a key={item} href={`#${item.replace(/ /g,"").toLowerCase()}`}
              onClick={() => setMenuOpen(false)}
              style={{ color: "#1A1A2E", fontSize: 16, fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 600, textDecoration: "none", padding: "0.75rem 0", borderBottom: "1px solid rgba(43,158,155,0.08)" }}
            >{item}</a>
          ))}
          <button style={{ marginTop: "1rem", padding: "0.9rem", borderRadius: 12, border: "none", background: "#2B9E9B", color: "#fff", fontSize: 15, fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, cursor: "pointer", boxShadow: "0 4px 14px rgba(43,158,155,0.3)" }}>
            Get the App
          </button>
        </div>
      )}
    </>
  );
}

// ─── Floating job card ─────────────────────────────────────────────────────
function FloatingCard({ top, left, right, delay, name, service, date, price, emoji }) {
  return (
    <div style={{
      position: "absolute", top, left, right,
      background: "#fff", borderRadius: 14, padding: "0.8rem 1rem", width: 175,
      boxShadow: "0 8px 32px rgba(26,26,46,0.10), 0 2px 8px rgba(43,158,155,0.08)",
      animation: `floatCard 5s ${delay}s infinite ease-in-out`,
      zIndex: 3, border: "1px solid rgba(43,158,155,0.10)",
    }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 5 }}>
        <div>
          <div style={{ fontSize: 10, color: "#2B9E9B", fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, marginBottom: 1 }}>{name}</div>
          <div style={{ fontSize: 12, fontWeight: 800, color: "#1A1A2E", fontFamily: "'Plus Jakarta Sans', sans-serif" }}>{service}</div>
        </div>
        <div style={{ width: 28, height: 28, borderRadius: "50%", background: "#EAF6F6", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13 }}>{emoji}</div>
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 6 }}>
        <span style={{ fontSize: 10, color: "#9BA5B4", fontFamily: "'Plus Jakarta Sans', sans-serif" }}>{date}</span>
        <span style={{ fontSize: 11, fontWeight: 800, color: "#2B9E9B", fontFamily: "'Plus Jakarta Sans', sans-serif" }}>₦{price}</span>
      </div>
      <div style={{ marginTop: 6, display: "inline-block", fontSize: 9, background: "#EAF6F6", color: "#2B9E9B", fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, padding: "2px 7px", borderRadius: 5 }}>Fixed Price</div>
    </div>
  );
}

// ─── HERO ──────────────────────────────────────────────────────────────────
function Hero() {
  const isMobile = useIsMobile();
  return (
    <section style={{
      minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center",
      flexDirection: "column", textAlign: "center",
      padding: isMobile ? "7rem 1.25rem 4rem" : "8rem 2rem 5rem",
      position: "relative", overflow: "hidden",
      background: "linear-gradient(160deg, #F7FFFE 0%, #EAF6F6 40%, #F5F9FF 100%)",
    }}>
      <div style={{ position: "absolute", inset: 0, backgroundImage: "radial-gradient(circle, rgba(43,158,155,0.12) 1px, transparent 1px)", backgroundSize: "26px 26px", pointerEvents: "none", opacity: 0.5 }} />

      {/* Live badge */}
      <div style={{ display: "inline-flex", alignItems: "center", gap: 7, background: "#fff", border: "1px solid rgba(43,158,155,0.2)", borderRadius: 99, padding: "0.35rem 1rem", marginBottom: "1.5rem", boxShadow: "0 2px 12px rgba(43,158,155,0.12)", animation: "fadeUp 0.6s ease both", position: "relative", zIndex: 2 }}>
        <div style={{ width: 7, height: 7, borderRadius: "50%", background: "#2B9E9B", animation: "blink 1.8s infinite", boxShadow: "0 0 0 3px rgba(43,158,155,0.2)" }} />
        <span style={{ fontSize: isMobile ? 11 : 12.5, color: "#2B9E9B", fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700 }}>Now live on campuses across Nigeria</span>
      </div>

      {/* Headline */}
      <h1 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 900, fontSize: isMobile ? "2.2rem" : "clamp(2.6rem, 6vw, 5rem)", lineHeight: 1.1, color: "#1A1A2E", maxWidth: 800, marginBottom: "1.2rem", animation: "fadeUp 0.7s 0.1s ease both", position: "relative", zIndex: 2, letterSpacing: -1 }}>
        The campus marketplace<br />
        <span style={{ position: "relative", display: "inline-block" }}>
          <span style={{ color: "#2B9E9B" }}>built for students</span>
          <svg style={{ position: "absolute", bottom: -3, left: 0, width: "100%", overflow: "visible" }} height="5" viewBox="0 0 200 5">
            <path d="M0,4 Q50,0 100,3 Q150,6 200,2" stroke="#2B9E9B" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeOpacity="0.45" />
          </svg>
        </span>{" "}like you.
      </h1>

      {/* Subheading */}
      <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: isMobile ? "0.98rem" : "clamp(1rem, 2vw, 1.18rem)", color: "#5A6270", maxWidth: 500, lineHeight: 1.75, marginBottom: "2.2rem", animation: "fadeUp 0.7s 0.2s ease both", position: "relative", zIndex: 2, fontWeight: 400, padding: isMobile ? "0 0.25rem" : 0 }}>
        STEP lets students post jobs, message talent, and hire peers — all with secure payments built in. Your campus. Your economy.
      </p>

      {/* CTAs */}
      <div style={{ display: "flex", gap: "0.8rem", flexWrap: "wrap", justifyContent: "center", animation: "fadeUp 0.7s 0.3s ease both", position: "relative", zIndex: 2, width: "100%" }}>
        <button style={{ padding: isMobile ? "0.85rem 1.6rem" : "1rem 2.2rem", borderRadius: 14, background: "#2B9E9B", border: "none", color: "#fff", fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: isMobile ? 14 : 15, cursor: "pointer", boxShadow: "0 6px 24px rgba(43,158,155,0.35)", transition: "all 0.2s", display: "flex", alignItems: "center", gap: 8, flex: isMobile ? "1 1 auto" : "0 0 auto", justifyContent: "center", minWidth: isMobile ? 0 : "auto" }}
          onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.background = "#238885"; }}
          onMouseLeave={e => { e.currentTarget.style.transform = ""; e.currentTarget.style.background = "#2B9E9B"; }}
        >
          <svg width="15" height="15" fill="white" viewBox="0 0 24 24"><path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.7 9.05 7.4c1.36.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.39-1.32 2.76-2.53 3.99zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z"/></svg>
          App Store
        </button>
        <button style={{ padding: isMobile ? "0.85rem 1.6rem" : "1rem 2.2rem", borderRadius: 14, background: "#fff", border: "1.5px solid rgba(43,158,155,0.3)", color: "#2B9E9B", fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: isMobile ? 14 : 15, cursor: "pointer", boxShadow: "0 4px 16px rgba(26,26,46,0.06)", transition: "all 0.2s", display: "flex", alignItems: "center", gap: 8, flex: isMobile ? "1 1 auto" : "0 0 auto", justifyContent: "center", minWidth: isMobile ? 0 : "auto" }}
          onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.background = "#EAF6F6"; }}
          onMouseLeave={e => { e.currentTarget.style.transform = ""; e.currentTarget.style.background = "#fff"; }}
        >
          <svg width="15" height="15" fill="#2B9E9B" viewBox="0 0 24 24"><path d="M3.18 23.76c.3.17.64.24.99.19l11.8-11.8-3.38-3.37L3.18 23.76zm15.6-13.27L15.64 8.3l2.25-2.25c.54-.54.54-1.42 0-1.96L14.1.31c-.54-.54-1.42-.54-1.96 0L.55 11.9c-.54.54-.54 1.42 0 1.96l3.79 3.79 11.45-6.49c.47-.27 1.07-.13 1.38.34.3.47.14 1.08-.33 1.38l-11.58 6.56 3.01 3.01c.54.54 1.42.54 1.96 0l8.93-8.93c.54-.54.54-1.42 0-1.96l-1.98-1.97z"/></svg>
          Google Play
        </button>
      </div>

      {/* Social proof */}
      <div style={{ display: "flex", gap: "0.5rem", alignItems: "center", marginTop: "2rem", animation: "fadeUp 0.7s 0.4s ease both", position: "relative", zIndex: 2, flexWrap: "wrap", justifyContent: "center" }}>
        <div style={{ display: "flex" }}>
          {["#2B9E9B","#3BB5B2","#4ECAC7","#5CD5D2","#6EDFD6"].map((c, i) => (
            <div key={i} style={{ width: 28, height: 28, borderRadius: "50%", background: c, border: "2.5px solid #EAF6F6", marginLeft: i===0 ? 0 : -8, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 10, fontWeight: 800, color: "#fff", fontFamily: "'Plus Jakarta Sans', sans-serif" }}>{String.fromCharCode(74+i)}</div>
          ))}
        </div>
        <span style={{ fontSize: 12.5, color: "#9BA5B4", fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 500 }}><strong style={{ color: "#1A1A2E", fontWeight: 800 }}>2,400+</strong> students on STEP</span>
        <div style={{ display: "flex", gap: 1 }}>{[...Array(5)].map((_,i) => <span key={i} style={{ color: "#F5A623", fontSize: 12 }}>★</span>)}</div>
      </div>

      {/* Floating cards — hidden on very small, shown on larger mobile+ */}
      {!isMobile && (
        <div style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
          <FloatingCard top="22%" left="1%" name="Cooperative" service="Catering Services" date="24/09" price="69,000" emoji="🍱" delay={0} />
          <FloatingCard top="30%" right="1%" name="Asther Hall" service="Photography" date="20/07" price="2,500" emoji="📷" delay={1.4} />
          <FloatingCard top="62%" left="1.5%" name="Trezadel" service="Tutoring" date="01/11" price="2,500" emoji="📚" delay={0.7} />
          <FloatingCard top="68%" right="1.5%" name="Cedar" service="Cleaning" date="06/11" price="5,000" emoji="🧹" delay={2} />
        </div>
      )}
    </section>
  );
}

// ─── FEATURES ──────────────────────────────────────────────────────────────
const features = [
  { icon: "📋", title: "Post Any Job", desc: "Describe your need, set your budget, and post in under 60 seconds. Students nearby will message you directly." },
  { icon: "💬", title: "Real-Time Chat", desc: "Discuss, negotiate and confirm jobs through STEP's built-in messaging — clean and familiar like any chat app." },
  { icon: "🔒", title: "Secure Escrow", desc: "Funds held safely until the job is done. No cash, no stress — release payment only when you're satisfied." },
  { icon: "🎓", title: "Student-Only Network", desc: "Every account tied to a .edu.ng email. Verified students only — no strangers, no outsiders." },
  { icon: "⚡", title: "One-Tap Hiring", desc: "Browse applicants, check profiles and portfolios, and tap HIRE — very simple!" },
  { icon: "🌍", title: "Hyper-Local Feed", desc: "Jobs filtered to your campus automatically. The person helping you is probably in your next lecture." },
];

function FeatureCard({ icon, title, desc, delay }) {
  const [ref, visible] = useInView();
  const [hov, setHov] = useState(false);
  return (
    <div ref={ref} style={{
      background: hov ? "#fff" : "#FAFCFC",
      border: `1.5px solid ${hov ? "rgba(43,158,155,0.28)" : "rgba(43,158,155,0.1)"}`,
      borderRadius: 18, padding: "1.5rem",
      transition: "all 0.3s ease", cursor: "default",
      opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(24px)",
      transitionDelay: `${delay}s`,
      boxShadow: hov ? "0 12px 40px rgba(43,158,155,0.12)" : "0 2px 8px rgba(26,26,46,0.04)",
    }}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
    >
      <div style={{ width: 46, height: 46, borderRadius: 13, background: hov ? "#2B9E9B" : "#EAF6F6", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, marginBottom: "1rem", transition: "all 0.3s" }}>{icon}</div>
      <h3 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: 15.5, color: "#1A1A2E", marginBottom: "0.45rem" }}>{title}</h3>
      <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 13.5, color: "#7A8390", lineHeight: 1.7, fontWeight: 400 }}>{desc}</p>
      <div style={{ marginTop: "1rem", height: 2.5, width: hov ? "50%" : "0%", background: "#2B9E9B", transition: "width 0.4s ease", borderRadius: 2 }} />
    </div>
  );
}

function Features() {
  const [ref, visible] = useInView();
  const isMobile = useIsMobile();
  return (
    <section id="features" style={{ padding: isMobile ? "5rem 1.25rem" : "7rem 2rem", maxWidth: 1140, margin: "0 auto" }}>
      <div ref={ref} style={{ textAlign: "center", marginBottom: "3rem", opacity: visible ? 1 : 0, transform: visible ? "none" : "translateY(20px)", transition: "all 0.6s ease" }}>
        <div style={{ display: "inline-block", fontSize: 10.5, fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, letterSpacing: 1.5, color: "#2B9E9B", textTransform: "uppercase", marginBottom: "0.9rem", background: "#EAF6F6", border: "1px solid rgba(43,158,155,0.2)", borderRadius: 99, padding: "0.32rem 1rem" }}>Platform Features</div>
        <h2 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 900, fontSize: isMobile ? "1.75rem" : "clamp(1.9rem, 4vw, 2.8rem)", color: "#1A1A2E", marginBottom: "0.9rem", letterSpacing: -0.8, lineHeight: 1.2 }}>Simple. Fast. Reliable.<br /><span style={{ color: "#2B9E9B" }}>That's the STEP promise.</span></h2>
        <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 15, color: "#7A8390", maxWidth: 420, margin: "0 auto", lineHeight: 1.7, fontWeight: 400 }}>Every feature built to reduce friction between students who need things done and students who can do them.</p>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "repeat(auto-fill, minmax(280px, 1fr))", gap: "1.1rem" }}>
        {features.map((f, i) => <FeatureCard key={i} {...f} delay={i * 0.06} />)}
      </div>
    </section>
  );
}

// ─── HOW IT WORKS ──────────────────────────────────────────────────────────
const steps = [
  { num: "01", title: "Post the Job", desc: "Select job type, write a description, pick location and budget — done in 60 seconds.", icon: "📝" },
  { num: "02", title: "Students Apply", desc: "Applicants message you in-app. Check their profile, course, and portfolio.", icon: "✉️" },
  { num: "03", title: "Hire with One Tap", desc: "Tap HIRE. Funds lock in escrow and the student is notified instantly.", icon: "⚡" },
  { num: "04", title: "Pay Securely", desc: "Release payment once satisfied — straight to any Nigerian bank, same day.", icon: "💸" },
];

function StepCard({ s, i, total, isMobile }) {
  const [ref, visible] = useInView();
  return (
    <div ref={ref} style={{ opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(32px)", transition: `all 0.65s ${i * 0.12}s ease`, textAlign: "center", position: "relative",
      display: isMobile ? "flex" : "block", alignItems: isMobile ? "flex-start" : "center", gap: isMobile ? "1rem" : 0,
      background: isMobile ? "#fff" : "transparent", borderRadius: isMobile ? 16 : 0, padding: isMobile ? "1.2rem" : 0,
      border: isMobile ? "1.5px solid rgba(43,158,155,0.1)" : "none",
      boxShadow: isMobile ? "0 2px 12px rgba(26,26,46,0.05)" : "none",
    }}>
      {/* Connector line for desktop */}
      {!isMobile && i < total - 1 && (
        <div style={{ position: "absolute", top: 38, left: "65%", right: "-35%", height: 1.5, background: "linear-gradient(90deg, rgba(43,158,155,0.3), rgba(43,158,155,0.04))", zIndex: 0 }} />
      )}
      <div style={{ width: isMobile ? 54 : 72, height: isMobile ? 54 : 72, minWidth: isMobile ? 54 : 72, borderRadius: "50%", background: "#EAF6F6", border: "2px solid rgba(43,158,155,0.25)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: isMobile ? 22 : 26, margin: isMobile ? 0 : "0 auto 1.1rem", position: "relative", zIndex: 1, boxShadow: "0 4px 18px rgba(43,158,155,0.14)", transition: "all 0.3s", flexShrink: 0 }}
        onMouseEnter={e => { e.currentTarget.style.background = "#2B9E9B"; e.currentTarget.style.transform = "scale(1.07)"; }}
        onMouseLeave={e => { e.currentTarget.style.background = "#EAF6F6"; e.currentTarget.style.transform = ""; }}
      >{s.icon}</div>
      <div style={{ textAlign: isMobile ? "left" : "center" }}>
        <div style={{ fontSize: 9.5, fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 900, color: "#2B9E9B", letterSpacing: 2.5, marginBottom: "0.3rem", textTransform: "uppercase" }}>{s.num}</div>
        <h3 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: 15.5, color: "#1A1A2E", marginBottom: "0.4rem" }}>{s.title}</h3>
        <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 13, color: "#7A8390", lineHeight: 1.65, maxWidth: isMobile ? "none" : 190, margin: isMobile ? 0 : "0 auto", fontWeight: 400 }}>{s.desc}</p>
      </div>
    </div>
  );
}

function HowItWorks() {
  const [ref, visible] = useInView();
  const isMobile = useIsMobile();
  return (
    <section id="howitworks" style={{ padding: isMobile ? "5rem 1.25rem" : "7rem 2rem", background: "#F7FFFE" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <div ref={ref} style={{ textAlign: "center", marginBottom: "3rem", opacity: visible ? 1 : 0, transform: visible ? "none" : "translateY(20px)", transition: "all 0.6s ease" }}>
          <div style={{ display: "inline-block", fontSize: 10.5, fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, letterSpacing: 1.5, color: "#2B9E9B", textTransform: "uppercase", marginBottom: "0.9rem", background: "#EAF6F6", border: "1px solid rgba(43,158,155,0.2)", borderRadius: 99, padding: "0.32rem 1rem" }}>How It Works</div>
          <h2 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 900, fontSize: isMobile ? "1.75rem" : "clamp(1.9rem, 4vw, 2.8rem)", color: "#1A1A2E", marginBottom: "0.7rem", letterSpacing: -0.8 }}>Four steps to get things done</h2>
          <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 15, color: "#7A8390", fontWeight: 400 }}>No confusion. No hidden fees. Just STEP.</p>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "repeat(4, 1fr)", gap: isMobile ? "0.9rem" : "1.5rem" }}>
          {steps.map((s, i) => <StepCard key={i} s={s} i={i} total={steps.length} isMobile={isMobile} />)}
        </div>
      </div>
    </section>
  );
}

// ─── STATS ─────────────────────────────────────────────────────────────────
function Stats() {
  const [ref, visible] = useInView();
  const isMobile = useIsMobile();
  const stats = [
    { val: "2,400+", label: "Students Joined", icon: "🎓" },
    { val: "14", label: "Active Campuses", icon: "🏫" },
    { val: "₦18M+", label: "Paid to Students", icon: "💰" },
    { val: "4.9 ★", label: "Average Rating", icon: "⭐" },
  ];
  return (
    <section style={{ padding: isMobile ? "3rem 1.25rem" : "5rem 2rem" }}>
      <div ref={ref} style={{
        maxWidth: 980, margin: "0 auto", background: "#2B9E9B", borderRadius: 24, padding: isMobile ? "2rem 1.25rem" : "3.5rem 2rem",
        display: "grid", gridTemplateColumns: isMobile ? "1fr 1fr" : "repeat(4, 1fr)", gap: isMobile ? "1.5rem" : "2rem", textAlign: "center",
        opacity: visible ? 1 : 0, transform: visible ? "none" : "translateY(28px)", transition: "all 0.7s ease",
        boxShadow: "0 16px 50px rgba(43,158,155,0.32)", position: "relative", overflow: "hidden",
      }}>
        <div style={{ position: "absolute", inset: 0, backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.07) 1px, transparent 1px)", backgroundSize: "22px 22px", pointerEvents: "none" }} />
        {stats.map((s, i) => (
          <div key={i} style={{ position: "relative", zIndex: 1 }}>
            <div style={{ fontSize: isMobile ? 24 : 28, marginBottom: "0.3rem" }}>{s.icon}</div>
            <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 900, fontSize: isMobile ? "1.7rem" : "2.2rem", color: "#fff", marginBottom: "0.2rem", letterSpacing: -1 }}>{s.val}</div>
            <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: isMobile ? 12 : 13, color: "rgba(255,255,255,0.78)", fontWeight: 500 }}>{s.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

// ─── BENEFITS ──────────────────────────────────────────────────────────────
function BenefitCard({ col, ci }) {
  const [ref, visible] = useInView();
  return (
    <div ref={ref} style={{
      background: ci === 0 ? "#2B9E9B" : "#fff",
      border: ci === 1 ? "1.5px solid rgba(43,158,155,0.15)" : "none",
      borderRadius: 22, padding: "2.2rem 1.8rem",
      opacity: visible ? 1 : 0, transform: visible ? "none" : `translateY(24px)`, transition: `all 0.7s ${ci * 0.1}s ease`,
      boxShadow: ci === 0 ? "0 16px 44px rgba(43,158,155,0.28)" : "0 4px 16px rgba(26,26,46,0.05)",
    }}>
      <div style={{ display: "inline-block", fontSize: 10.5, fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, letterSpacing: 1.5, textTransform: "uppercase", color: ci === 0 ? "#fff" : "#2B9E9B", marginBottom: "1.5rem", background: ci === 0 ? "rgba(255,255,255,0.18)" : "#EAF6F6", borderRadius: 99, padding: "0.32rem 1rem" }}>{col.tag}</div>
      <div style={{ display: "flex", flexDirection: "column", gap: "0.8rem" }}>
        {col.items.map((item, i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: "0.65rem", fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 14.5, color: ci === 0 ? "rgba(255,255,255,0.92)" : "#3A4550", fontWeight: 500, lineHeight: 1.4 }}>
            <span style={{ width: 22, height: 22, borderRadius: 6, background: ci === 0 ? "rgba(255,255,255,0.15)" : "#EAF6F6", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, flexShrink: 0, color: ci === 0 ? "#fff" : "#2B9E9B", fontWeight: 800 }}>✓</span>
            {item}
          </div>
        ))}
      </div>
    </div>
  );
}

function Benefits() {
  const [ref, visible] = useInView();
  const isMobile = useIsMobile();
  return (
    <section style={{ padding: isMobile ? "5rem 1.25rem" : "7rem 2rem", maxWidth: 1100, margin: "0 auto" }}>
      <div ref={ref} style={{ textAlign: "center", marginBottom: "3rem", opacity: visible ? 1 : 0, transform: visible ? "none" : "translateY(20px)", transition: "all 0.6s ease" }}>
        <div style={{ display: "inline-block", fontSize: 10.5, fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, letterSpacing: 1.5, color: "#2B9E9B", textTransform: "uppercase", marginBottom: "0.9rem", background: "#EAF6F6", border: "1px solid rgba(43,158,155,0.2)", borderRadius: 99, padding: "0.32rem 1rem" }}>Benefits</div>
        <h2 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 900, fontSize: isMobile ? "1.75rem" : "clamp(1.9rem, 4vw, 2.8rem)", color: "#1A1A2E", letterSpacing: -0.8, lineHeight: 1.2 }}>For students hiring.<br /><span style={{ color: "#2B9E9B" }}>For students earning.</span></h2>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr", gap: "1.5rem" }}>
        {[
          { tag: "For Students Hiring", items: ["Fast help from verified campus talent", "Affordable, student-friendly pricing", "Funds protected in escrow until done", "Transparent ratings and reviews", "Hire anyone — one tap", "No random strangers, only your campus"] },
          { tag: "For Students Working", items: ["Earn real income on your own schedule", "Build a portfolio while studying", "Grow your campus reputation", "Flexible gigs between classes", "Get matched to your actual skills", "Withdraw to your bank same day"] },
        ].map((col, ci) => <BenefitCard key={ci} col={col} ci={ci} />)}
      </div>
    </section>
  );
}

// ─── APP PREVIEW ───────────────────────────────────────────────────────────
function AppScreen({ title, headerBg, children, pi, isMobile }) {
  const [ref, visible] = useInView();
  const rot = pi === 0 ? -2 : pi === 2 ? 2 : 0;
  return (
    <div ref={ref} style={{
      width: isMobile ? "100%" : 230, maxWidth: isMobile ? 320 : 230, background: "#fff", borderRadius: 28, overflow: "hidden",
      boxShadow: "0 20px 60px rgba(26,26,46,0.13), 0 4px 14px rgba(43,158,155,0.09)",
      border: "1px solid rgba(43,158,155,0.1)",
      opacity: visible ? 1 : 0,
      transform: visible ? (isMobile ? "translateY(0)" : `translateY(0) rotate(${rot}deg)`) : `translateY(50px) rotate(${rot}deg)`,
      transition: `all 0.8s ${pi * 0.13}s cubic-bezier(0.23,1,0.32,1)`,
      animation: visible && !isMobile ? `floatCard 5s ${pi * 1.5}s infinite ease-in-out` : "none",
    }}>
      <div style={{ background: headerBg || "#2B9E9B", padding: "1rem 1.1rem 0.8rem", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 900, fontSize: 13, color: "#fff" }}>{title}</span>
        <div style={{ width: 7, height: 7, borderRadius: "50%", background: "rgba(255,255,255,0.55)" }} />
      </div>
      <div style={{ background: "#F7FFFE", minHeight: 280 }}>{children}</div>
      <div style={{ background: "#fff", padding: "0.6rem 0.5rem", display: "flex", justifyContent: "space-around", borderTop: "1px solid #EEF2F5" }}>
        {["🏠","🔍","➕","💬","👤"].map((icon, i) => (
          <div key={i} style={{ fontSize: 14, opacity: i === 0 ? 1 : 0.35 }}>{icon}</div>
        ))}
      </div>
    </div>
  );
}

function AppPreview() {
  const [ref, visible] = useInView();
  const isMobile = useIsMobile();

  const phones = [
    {
      title: "Good afternoon, Jeffrey",
      headerBg: "#2B9E9B",
      content: (
        <div style={{ padding: "0.8rem 0.9rem" }}>
          <div style={{ fontSize: 9.5, color: "#2B9E9B", fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, textAlign: "right", marginBottom: 5 }}>Available Jobs</div>
          {[
            { name: "Cooperative", service: "Catering Services", date: "24/09", price: "69,000" },
            { name: "Cedar", service: "Cleaning Services", date: "06/11", price: "5,000" },
            { name: "Asther Hall", service: "Photography", date: "20/07", price: "2,500" },
          ].map((job, i) => (
            <div key={i} style={{ background: "#EAF6F6", borderRadius: 11, padding: "0.6rem 0.75rem", marginBottom: 6 }}>
              <div style={{ fontSize: 9.5, color: "#7A8390", fontFamily: "'Plus Jakarta Sans', sans-serif" }}>{job.name}</div>
              <div style={{ fontSize: 12.5, fontWeight: 800, color: "#1A1A2E", fontFamily: "'Plus Jakarta Sans', sans-serif" }}>{job.service}</div>
              <div style={{ display: "flex", justifyContent: "space-between", marginTop: 2 }}>
                <span style={{ fontSize: 9.5, color: "#2B9E9B", fontFamily: "'Plus Jakarta Sans', sans-serif" }}>{job.date}</span>
                <span style={{ fontSize: 10.5, fontWeight: 800, color: "#2B9E9B", fontFamily: "'Plus Jakarta Sans', sans-serif" }}>₦{job.price}</span>
              </div>
            </div>
          ))}
        </div>
      ),
    },
    {
      title: "Nicole Uzo",
      headerBg: "#1A2840",
      content: (
        <div style={{ padding: "0.75rem 0.85rem" }}>
          {[
            { text: "Hi Jeffrey 👋", mine: false },
            { text: "I saw your tutoring post — I'm perfect for it", mine: false },
            { text: "400 level, CSC 201 in 200 level. Got an A!", mine: false },
            { text: "You sound convincing. I'll hire you!", mine: true },
          ].map((msg, i) => (
            <div key={i} style={{ display: "flex", justifyContent: msg.mine ? "flex-end" : "flex-start", marginBottom: 6 }}>
              <div style={{ background: msg.mine ? "#2B9E9B" : "#EEF2F5", color: msg.mine ? "#fff" : "#1A1A2E", borderRadius: msg.mine ? "11px 11px 4px 11px" : "11px 11px 11px 4px", padding: "0.45rem 0.7rem", fontSize: 10.5, fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 500, maxWidth: "82%", lineHeight: 1.45 }}>{msg.text}</div>
            </div>
          ))}
          <div style={{ background: "#E53935", borderRadius: 9, padding: "0.45rem", textAlign: "center", marginTop: 5 }}>
            <span style={{ fontSize: 10.5, fontWeight: 900, color: "#fff", fontFamily: "'Plus Jakarta Sans', sans-serif", letterSpacing: 0.5 }}>HIRE</span>
          </div>
        </div>
      ),
    },
    {
      title: "Job Details",
      headerBg: "#2B9E9B",
      content: (
        <div style={{ padding: "0.75rem 0.9rem" }}>
          <div style={{ width: 48, height: 48, borderRadius: "50%", background: "#EAF6F6", margin: "0.2rem auto 5px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, border: "2px solid rgba(43,158,155,0.2)" }}>🧑‍🎓</div>
          <div style={{ textAlign: "center", fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 12, fontWeight: 700, color: "#1A1A2E", marginBottom: 8 }}>Jeffrey Ibezim</div>
          <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 15, fontWeight: 900, color: "#1A1A2E", marginBottom: 4 }}>Tutoring</div>
          <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 11, color: "#7A8390", lineHeight: 1.6, marginBottom: 10 }}>I need somebody to help me with CSC 201. Kindly apply if you think you can do this.</div>
          <div style={{ display: "flex", justifyContent: "space-around", marginBottom: 10 }}>
            {[["📍","SST"],["📅","06/07"],["₦","5,000"]].map(([ic,val]) => (
              <div key={val} style={{ textAlign: "center" }}>
                <div style={{ fontSize: 13, color: "#2B9E9B", marginBottom: 1 }}>{ic}</div>
                <div style={{ fontSize: 10.5, fontWeight: 700, color: "#2B9E9B", fontFamily: "'Plus Jakarta Sans', sans-serif" }}>{val}</div>
              </div>
            ))}
          </div>
          <div style={{ background: "#2B9E9B", borderRadius: 9, padding: "0.55rem", textAlign: "center" }}>
            <span style={{ fontSize: 11.5, fontWeight: 800, color: "#fff", fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Apply Now</span>
          </div>
        </div>
      ),
    },
  ];

  return (
    <section style={{ padding: isMobile ? "5rem 1.25rem" : "7rem 2rem", background: "linear-gradient(160deg, #EAF6F6 0%, #F7FFFE 100%)", overflow: "hidden" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <div ref={ref} style={{ textAlign: "center", marginBottom: "3rem", opacity: visible ? 1 : 0, transform: visible ? "none" : "translateY(20px)", transition: "all 0.6s ease" }}>
          <div style={{ display: "inline-block", fontSize: 10.5, fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, letterSpacing: 1.5, color: "#2B9E9B", textTransform: "uppercase", marginBottom: "0.9rem", background: "#fff", border: "1px solid rgba(43,158,155,0.2)", borderRadius: 99, padding: "0.32rem 1rem" }}>App Preview</div>
          <h2 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 900, fontSize: isMobile ? "1.75rem" : "clamp(1.9rem, 4vw, 2.8rem)", color: "#1A1A2E", letterSpacing: -0.8 }}>See it in action</h2>
          <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 15, color: "#7A8390", marginTop: "0.7rem", fontWeight: 400 }}>Clean, familiar, and campus-native.</p>
        </div>

        {isMobile ? (
          /* Mobile: horizontal scroll carousel */
          <div style={{ display: "flex", gap: "1rem", overflowX: "auto", paddingBottom: "1rem", scrollSnapType: "x mandatory", WebkitOverflowScrolling: "touch", scrollbarWidth: "none" }}>
            {phones.map((p, pi) => (
              <div key={pi} style={{ flex: "0 0 82%", scrollSnapAlign: "center" }}>
                <AppScreen title={p.title} headerBg={p.headerBg} pi={pi} isMobile={true}>{p.content}</AppScreen>
              </div>
            ))}
          </div>
        ) : (
          /* Desktop: side by side with tilts */
          <div style={{ display: "flex", justifyContent: "center", gap: "2rem", flexWrap: "wrap", alignItems: "flex-start" }}>
            {phones.map((p, pi) => (
              <AppScreen key={pi} title={p.title} headerBg={p.headerBg} pi={pi} isMobile={false}>{p.content}</AppScreen>
            ))}
          </div>
        )}

        {/* Carousel dots for mobile */}
        {isMobile && (
          <div style={{ display: "flex", justifyContent: "center", gap: 6, marginTop: "1rem" }}>
            {phones.map((_, i) => (
              <div key={i} style={{ width: i === 0 ? 20 : 6, height: 6, borderRadius: 3, background: i === 0 ? "#2B9E9B" : "rgba(43,158,155,0.25)", transition: "all 0.3s" }} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

// ─── TESTIMONIALS ──────────────────────────────────────────────────────────
const testimonials = [
  { name: "Adaeze O.", school: "UNILAG", role: "Graphic Designer", text: "I made ₦45,000 in my first month just doing logo designs. STEP changed the way I think about my skills.", avatar: "A" },
  { name: "Tunde B.", school: "UI Ibadan", role: "Hiring Student", text: "Found a photographer for our departmental dinner in 10 minutes. Payment was safe and the work was great.", avatar: "T" },
  { name: "Chioma N.", school: "OAU", role: "Tutor", text: "I run tutoring sessions between classes. Withdrawals hit my Opay same day. This is the real campus hustle.", avatar: "C" },
  { name: "Emeka J.", school: "FUTA", role: "Tech Repair", text: "My phone repair side hustle went from word-of-mouth to 20+ clients through STEP. My reputation is built.", avatar: "E" },
];

function TestimonialCard({ t, i }) {
  const [ref, visible] = useInView();
  const [hov, setHov] = useState(false);
  return (
    <div ref={ref} style={{
      background: hov ? "#fff" : "#FAFCFC",
      border: `1.5px solid ${hov ? "rgba(43,158,155,0.28)" : "rgba(43,158,155,0.1)"}`,
      borderRadius: 18, padding: "1.5rem",
      opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(24px)",
      transition: `all 0.6s ${i * 0.09}s ease`,
      boxShadow: hov ? "0 10px 32px rgba(43,158,155,0.1)" : "0 2px 8px rgba(26,26,46,0.04)",
    }}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
    >
      <div style={{ display: "flex", gap: 10, alignItems: "center", marginBottom: "0.9rem" }}>
        <div style={{ width: 42, height: 42, borderRadius: "50%", background: "#2B9E9B", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 900, fontSize: 16, color: "#fff", flexShrink: 0 }}>{t.avatar}</div>
        <div>
          <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: 14, color: "#1A1A2E" }}>{t.name}</div>
          <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 12, color: "#9BA5B4", fontWeight: 500 }}>{t.role} · {t.school}</div>
        </div>
      </div>
      <div style={{ display: "flex", gap: 2, marginBottom: "0.7rem" }}>
        {[...Array(5)].map((_,j) => <span key={j} style={{ color: "#F5A623", fontSize: 12 }}>★</span>)}
      </div>
      <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 13.5, color: "#5A6270", lineHeight: 1.72, fontStyle: "italic", fontWeight: 400 }}>"{t.text}"</p>
    </div>
  );
}

function Testimonials() {
  const [ref, visible] = useInView();
  const isMobile = useIsMobile();
  return (
    <section id="community" style={{ padding: isMobile ? "5rem 1.25rem" : "7rem 2rem", maxWidth: 1100, margin: "0 auto" }}>
      <div ref={ref} style={{ textAlign: "center", marginBottom: "3rem", opacity: visible ? 1 : 0, transform: visible ? "none" : "translateY(20px)", transition: "all 0.6s ease" }}>
        <div style={{ display: "inline-block", fontSize: 10.5, fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, letterSpacing: 1.5, color: "#2B9E9B", textTransform: "uppercase", marginBottom: "0.9rem", background: "#EAF6F6", border: "1px solid rgba(43,158,155,0.2)", borderRadius: 99, padding: "0.32rem 1rem" }}>Community</div>
        <h2 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 900, fontSize: isMobile ? "1.75rem" : "clamp(1.9rem, 4vw, 2.8rem)", color: "#1A1A2E", letterSpacing: -0.8 }}>Students are already winning</h2>
        <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 15, color: "#7A8390", marginTop: "0.7rem", fontWeight: 400 }}>Real reviews from real campus users.</p>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "repeat(auto-fill, minmax(240px, 1fr))", gap: "1.1rem" }}>
        {testimonials.map((t, i) => <TestimonialCard key={i} t={t} i={i} />)}
      </div>
    </section>
  );
}

// ─── CTA ───────────────────────────────────────────────────────────────────
function CTA() {
  const [ref, visible] = useInView();
  const isMobile = useIsMobile();
  return (
    <section style={{ padding: isMobile ? "3rem 1.25rem 6rem" : "6rem 2rem 9rem" }}>
      <div ref={ref} style={{ maxWidth: 820, margin: "0 auto", textAlign: "center", opacity: visible ? 1 : 0, transform: visible ? "none" : "translateY(28px)", transition: "all 0.7s ease" }}>
        <div style={{ background: "linear-gradient(140deg, #2B9E9B 0%, #1D7A78 100%)", borderRadius: isMobile ? 24 : 32, padding: isMobile ? "3.5rem 1.5rem" : "5rem 3rem", position: "relative", overflow: "hidden", boxShadow: "0 24px 70px rgba(43,158,155,0.32)" }}>
          <div style={{ position: "absolute", inset: 0, backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.07) 1px, transparent 1px)", backgroundSize: "20px 20px", pointerEvents: "none" }} />
          <div style={{ position: "absolute", top: "-40%", right: "-10%", width: 350, height: 350, borderRadius: "50%", background: "rgba(255,255,255,0.05)", pointerEvents: "none" }} />
          <div style={{ fontSize: isMobile ? 42 : 52, marginBottom: "1.2rem", position: "relative", zIndex: 1 }}>🚀</div>
          <h2 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 900, fontSize: isMobile ? "1.8rem" : "clamp(2rem, 5vw, 3.2rem)", color: "#fff", marginBottom: "1rem", lineHeight: 1.12, letterSpacing: -0.8, position: "relative", zIndex: 1 }}>
            Start your journey today.
          </h2>
       
          <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: isMobile ? 14.5 : 16, color: "rgba(255,255,255,0.78)", maxWidth: 420, margin: "0 auto 2.2rem", lineHeight: 1.7, fontWeight: 400, position: "relative", zIndex: 1 }}>
           Join 2,400+ students already earning and hiring on campus.
          </p>
          <div style={{ display: "flex", gap: "0.8rem", justifyContent: "center", flexWrap: "wrap", position: "relative", zIndex: 1 }}>
            <button style={{ padding: isMobile ? "0.9rem 1.8rem" : "1rem 2.4rem", borderRadius: 13, background: "#fff", border: "none", color: "#2B9E9B", fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: isMobile ? 14 : 15, cursor: "pointer", boxShadow: "0 4px 20px rgba(0,0,0,0.12)", transition: "all 0.2s", flex: isMobile ? "1 1 auto" : "0 0 auto" }}
              onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-2px)"; }}
              onMouseLeave={e => { e.currentTarget.style.transform = ""; }}
            >Download for iOS</button>
            <button style={{ padding: isMobile ? "0.9rem 1.8rem" : "1rem 2.4rem", borderRadius: 13, background: "rgba(255,255,255,0.15)", border: "1.5px solid rgba(255,255,255,0.4)", color: "#fff", fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: isMobile ? 14 : 15, cursor: "pointer", transition: "all 0.2s", flex: isMobile ? "1 1 auto" : "0 0 auto" }}
              onMouseEnter={e => { e.currentTarget.style.background = "rgba(255,255,255,0.25)"; e.currentTarget.style.transform = "translateY(-2px)"; }}
              onMouseLeave={e => { e.currentTarget.style.background = "rgba(255,255,255,0.15)"; e.currentTarget.style.transform = ""; }}
            >Get on Android</button>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── FOOTER ────────────────────────────────────────────────────────────────
function Footer() {
  const isMobile = useIsMobile();
  return (
    <footer style={{ borderTop: "1px solid rgba(43,158,155,0.12)", padding: isMobile ? "2rem 1.25rem" : "3rem 2rem", background: "#F7FFFE" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto", display: "flex", flexDirection: isMobile ? "column" : "row", justifyContent: "space-between", alignItems: isMobile ? "flex-start" : "center", gap: "1.1rem" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 9 }}>
          <img src={Logo} alt="STEP Logo" style={{ width: 34, height: 34 }} />
     
          <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 12, color: "#9BA5B4", fontWeight: 400 }}>Student Talent Employment Platform</span>
        </div>
        <div style={{ display: "flex", gap: isMobile ? "1.2rem" : "2rem", flexWrap: "wrap" }}>
          {["Privacy","Terms","Contact"].map(link => {
            const to = link === "Privacy" ? "/privacy" : link === "Terms" ? "/terms" : "/contact";
            return (
              <Link key={link} to={to} style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 13, color: "#9BA5B4", textDecoration: "none", fontWeight: 500, transition: "color 0.2s" }}
                onMouseEnter={e => e.target.style.color = "#2B9E9B"}
                onMouseLeave={e => e.target.style.color = "#9BA5B4"}
              >{link}</Link>
            );
          })}
        </div>
        <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 12, color: "#C4CBD4", fontWeight: 400 }}>© 2026 S.T.E.P. Technologies.</div>
      </div>
    </footer>
  );
}

// ─── GLOBAL CSS ────────────────────────────────────────────────────────────
const css = `
  @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:ital,wght@0,400;0,500;0,600;0,700;0,800;0,900;1,400&display=swap');
  *, *::before, *::after { margin: 0; padding: 0; box-sizing: border-box; }
  html { scroll-behavior: smooth; -webkit-text-size-adjust: 100%; }
  body { background: #F7FFFE; color: #1A1A2E; overflow-x: hidden; -webkit-font-smoothing: antialiased; }
  ::-webkit-scrollbar { width: 4px; }
  ::-webkit-scrollbar-track { background: #EAF6F6; }
  ::-webkit-scrollbar-thumb { background: #2B9E9B; border-radius: 4px; }
  /* Hide scrollbar for carousel */
  .carousel::-webkit-scrollbar { display: none; }
  @keyframes fadeUp { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
  @keyframes floatCard { 0%, 100% { transform: translateY(0px); } 40% { transform: translateY(-9px); } 70% { transform: translateY(-4px); } }
  @keyframes blobDrift { 0%, 100% { transform: translate(0,0) scale(1); } 33% { transform: translate(18px,-12px) scale(1.03); } 66% { transform: translate(-8px,8px) scale(0.97); } }
  @keyframes blink { 0%, 100% { opacity: 1; } 50% { opacity: 0.25; } }
  /* Prevent tap highlight on mobile */
  button, a { -webkit-tap-highlight-color: transparent; }
  /* Safe area padding for iPhone notch */
  nav { padding-left: max(1.25rem, env(safe-area-inset-left)); padding-right: max(1.25rem, env(safe-area-inset-right)); }
`;

// ─── APP ───────────────────────────────────────────────────────────────────
function Home() {
  return (
    <main>
      <Hero />
      <Features />
      <HowItWorks />
      <Stats />
      <Benefits />
      <AppPreview />
      <Testimonials />
      <CTA />
    </main>
  );
}

export default function App() {
  return (
    <Router>
       <ScrollToTop />
      <style>{css}</style>
      <BlobBg />
      <div style={{ position: "relative", zIndex: 1, minHeight: "100vh" }}>
        <Nav />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/privacy" element={<PrivacyPolicy />} />
          <Route path="/terms" element={<TermsOfService />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  );
}
