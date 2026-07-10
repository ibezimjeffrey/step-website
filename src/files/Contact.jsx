import { useState, useEffect, useRef } from "react";
import Logo from "../assets/logo.png";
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

function useInView(threshold = 0.08) {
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

function Nav({ isMobile }) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);
  return (
    <nav style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 100, height: 64, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 2rem", background: "rgba(255,255,255,0.95)", backdropFilter: "blur(20px)", borderBottom: "1px solid rgba(43,158,155,0.12)", boxShadow: scrolled ? "0 2px 20px rgba(26,26,46,0.06)" : "none", transition: "box-shadow 0.3s" }}>
      <a href="/" style={{ display: "flex", alignItems: "center", gap: 9, textDecoration: "none" }}>
        <img src={Logo} alt="STEP Logo" style={{ width: 100, height: 100 }} />
        {!isMobile && <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 12, color: "#9BA5B4", fontWeight: 400 }}>Student Talent Employment Platform</span>
}              </a>
      <div style={{ display: "flex", gap: "1.5rem", alignItems: "center" }}>
        <a href="/privacy" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 13.5, color: "#7A8390", textDecoration: "none", fontWeight: 500, transition: "color 0.2s" }}
          onMouseEnter={e => e.target.style.color = "#2B9E9B"} onMouseLeave={e => e.target.style.color = "#7A8390"}>Privacy</a>
        <a href="/terms" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 13.5, color: "#7A8390", textDecoration: "none", fontWeight: 500, transition: "color 0.2s" }}
          onMouseEnter={e => e.target.style.color = "#2B9E9B"} onMouseLeave={e => e.target.style.color = "#7A8390"}>Terms</a>
        <a href="/" style={{ padding: "0.5rem 1.2rem", borderRadius: 10, background: "#2B9E9B", color: "#fff", fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: 13, textDecoration: "none", boxShadow: "0 4px 14px rgba(43,158,155,0.28)", transition: "all 0.2s" }}
          onMouseEnter={e => { e.currentTarget.style.background = "#238885"; e.currentTarget.style.transform = "translateY(-1px)"; }}
          onMouseLeave={e => { e.currentTarget.style.background = "#2B9E9B"; e.currentTarget.style.transform = ""; }}>← Back Home</a>
      </div>
    </nav>
  );
}

// ─── Contact Card ──────────────────────────────────────────────────────────
function ContactCard({ icon, title, desc, action, actionLabel, delay }) {
  const [ref, visible] = useInView();
  const [hov, setHov] = useState(false);
  return (
    <div ref={ref} style={{
      background: hov ? "#fff" : "#FAFCFC",
      border: `1.5px solid ${hov ? "rgba(43,158,155,0.3)" : "rgba(43,158,155,0.12)"}`,
      borderRadius: 20, padding: "1.8rem",
      opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(22px)",
      transition: `all 0.55s ${delay}s ease`,
      boxShadow: hov ? "0 12px 40px rgba(43,158,155,0.12)" : "0 2px 8px rgba(26,26,46,0.04)",
      cursor: "default",
    }}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
    >
      <div style={{ width: 50, height: 50, borderRadius: 14, background: hov ? "#2B9E9B" : "#EAF6F6", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, marginBottom: "1.1rem", transition: "all 0.3s" }}>{icon}</div>
      <h3 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: 16, color: "#1A1A2E", marginBottom: "0.4rem" }}>{title}</h3>
      <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 13.5, color: "#7A8390", lineHeight: 1.7, marginBottom: "1.1rem", fontWeight: 400 }}>{desc}</p>
      <a href={action} style={{
        display: "inline-flex", alignItems: "center", gap: 6,
        fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: 13.5,
        color: "#2B9E9B", textDecoration: "none",
        transition: "gap 0.2s",
      }}
        onMouseEnter={e => e.currentTarget.style.gap = "10px"}
        onMouseLeave={e => e.currentTarget.style.gap = "6px"}
      >
        {actionLabel}
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M2 7h10M8 3l4 4-4 4" stroke="#2B9E9B" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>
      </a>
      <div style={{ marginTop: "1rem", height: 2, width: hov ? "60%" : "0%", background: "#2B9E9B", transition: "width 0.4s ease", borderRadius: 2 }} />
    </div>
  );
}

// ─── FAQ Item ──────────────────────────────────────────────────────────────
function FAQItem({ q, a, i }) {
  const [open, setOpen] = useState(false);
  const [ref, visible] = useInView();
  return (
    <div ref={ref} style={{
      background: "#fff", border: `1.5px solid ${open ? "rgba(43,158,155,0.3)" : "rgba(43,158,155,0.1)"}`,
      borderRadius: 14, overflow: "hidden",
      opacity: visible ? 1 : 0, transform: visible ? "none" : "translateY(16px)",
      transition: `all 0.5s ${i * 0.06}s ease`,
      boxShadow: open ? "0 8px 30px rgba(43,158,155,0.1)" : "0 2px 8px rgba(26,26,46,0.04)",
    }}>
      <button onClick={() => setOpen(o => !o)} style={{
        width: "100%", background: "none", border: "none", cursor: "pointer",
        padding: "1.1rem 1.4rem", display: "flex", justifyContent: "space-between", alignItems: "center",
        textAlign: "left", gap: "1rem",
      }}>
        <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: 14.5, color: "#1A1A2E", lineHeight: 1.4 }}>{q}</span>
        <div style={{ width: 28, height: 28, borderRadius: "50%", background: open ? "#2B9E9B" : "#EAF6F6", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, transition: "all 0.3s" }}>
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none" style={{ transform: open ? "rotate(180deg)" : "none", transition: "transform 0.3s" }}>
            <path d="M2 4l4 4 4-4" stroke={open ? "#fff" : "#2B9E9B"} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
      </button>
      {open && (
        <div style={{ padding: "0 1.4rem 1.2rem", borderTop: "1px solid rgba(43,158,155,0.08)" }}>
          <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 14, color: "#7A8390", lineHeight: 1.75, paddingTop: "0.9rem", fontWeight: 400 }}>{a}</p>
        </div>
      )}
    </div>
  );
}

// ─── Contact Form ──────────────────────────────────────────────────────────
function ContactForm() {
  const [ref, visible] = useInView();
  const isMobile = useIsMobile();
  const [form, setForm] = useState({ name: "", email: "", subject: "General Enquiry", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [focused, setFocused] = useState(null);

  const inputStyle = (field) => ({
    width: "100%", padding: "0.85rem 1rem",
    borderRadius: 12, border: `1.5px solid ${focused === field ? "#2B9E9B" : "rgba(43,158,155,0.15)"}`,
    background: focused === field ? "#F7FFFE" : "#FAFCFC",
    fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 14, color: "#1A1A2E",
    outline: "none", transition: "all 0.2s",
    boxShadow: focused === field ? "0 0 0 3px rgba(43,158,155,0.1)" : "none",
  });

  const labelStyle = { fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: 13, color: "#1A1A2E", display: "block", marginBottom: "0.4rem" };

  const handleSubmit = () => {
    if (form.name && form.email && form.message) setSubmitted(true);
  };

  return (
    <div ref={ref} style={{
      background: "#fff", border: "1.5px solid rgba(43,158,155,0.15)", borderRadius: 24,
      padding: isMobile ? "2rem 1.5rem" : "2.8rem",
      boxShadow: "0 8px 40px rgba(26,26,46,0.07)",
      opacity: visible ? 1 : 0, transform: visible ? "none" : "translateY(24px)",
      transition: "all 0.65s ease",
    }}>
      {submitted ? (
        <div style={{ textAlign: "center", padding: "2rem 0" }}>
          <div style={{ width: 64, height: 64, borderRadius: "50%", background: "#EAF6F6", margin: "0 auto 1.5rem", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 28, boxShadow: "0 4px 20px rgba(43,158,155,0.2)" }}>✅</div>
          <h3 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 900, fontSize: "1.4rem", color: "#1A1A2E", marginBottom: "0.6rem" }}>Message sent!</h3>
          <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 14.5, color: "#7A8390", lineHeight: 1.7, maxWidth: 360, margin: "0 auto 1.5rem" }}>Thanks for reaching out, {form.name.split(" ")[0]}. Our team will respond within 24–48 hours.</p>
          <button onClick={() => { setSubmitted(false); setForm({ name: "", email: "", subject: "General Enquiry", message: "" }); }} style={{ padding: "0.75rem 1.8rem", borderRadius: 12, background: "#2B9E9B", border: "none", color: "#fff", fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: 14, cursor: "pointer" }}>
            Send Another
          </button>
        </div>
      ) : (
        <>
          <h3 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 900, fontSize: "1.35rem", color: "#1A1A2E", marginBottom: "0.4rem" }}>Send us a message</h3>
          <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 14, color: "#9BA5B4", marginBottom: "1.8rem", fontWeight: 400 }}>We typically respond within 24–48 hours.</p>

          <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr", gap: "1.1rem", marginBottom: "1.1rem" }}>
            <div>
              <label style={labelStyle}>Full Name</label>
              <input style={inputStyle("name")} placeholder="e.g. Adaeze Okonkwo" value={form.name}
                onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                onFocus={() => setFocused("name")} onBlur={() => setFocused(null)} />
            </div>
            <div>
              <label style={labelStyle}>Email Address</label>
              <input style={inputStyle("email")} placeholder="yourname@university.edu.ng" value={form.email}
                onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                onFocus={() => setFocused("email")} onBlur={() => setFocused(null)} />
            </div>
          </div>

          <div style={{ marginBottom: "1.1rem" }}>
            <label style={labelStyle}>Subject</label>
            <select style={{ ...inputStyle("subject"), cursor: "pointer" }} value={form.subject}
              onChange={e => setForm(f => ({ ...f, subject: e.target.value }))}
              onFocus={() => setFocused("subject")} onBlur={() => setFocused(null)}>
              {["General Enquiry", "Account Issue", "Payment Problem", "Report a User", "Partnership / Campus Onboarding", "Press & Media", "Bug Report", "Other"].map(o => <option key={o}>{o}</option>)}
            </select>
          </div>

          <div style={{ marginBottom: "1.5rem" }}>
            <label style={labelStyle}>Message</label>
            <textarea style={{ ...inputStyle("message"), minHeight: 140, resize: "vertical" }} placeholder="Tell us what's on your mind..." value={form.message}
              onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
              onFocus={() => setFocused("message")} onBlur={() => setFocused(null)} />
          </div>

          <button onClick={handleSubmit} style={{
            width: "100%", padding: "1rem", borderRadius: 13,
            background: form.name && form.email && form.message ? "#2B9E9B" : "#C8E8E7",
            border: "none", color: "#fff",
            fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: 15,
            cursor: form.name && form.email && form.message ? "pointer" : "default",
            transition: "all 0.2s",
            boxShadow: form.name && form.email && form.message ? "0 6px 24px rgba(43,158,155,0.3)" : "none",
          }}
            onMouseEnter={e => { if (form.name && form.email && form.message) { e.currentTarget.style.background = "#238885"; e.currentTarget.style.transform = "translateY(-1px)"; } }}
            onMouseLeave={e => { e.currentTarget.style.background = form.name && form.email && form.message ? "#2B9E9B" : "#C8E8E7"; e.currentTarget.style.transform = ""; }}
          >
            Send Message →
          </button>
        </>
      )}
    </div>
  );
}

// ─── MAIN ─────────────────────────────────────────────────────────────────
export default function Contact() {
  const isMobile = useIsMobile();

  const faqs = [
    { q: "How do I report a student who scammed me?", a: "Email support@step-technologies.com with the student's username, a description of what happened, and any screenshots from the in-app chat. We investigate all reports within 48 hours and can freeze accounts and reverse disputed escrow funds where applicable." },
    { q: "My payment is stuck in escrow. What do I do?", a: "If payment hasn't been released after the job is done, raise a dispute directly from the job post screen in the app (tap the ⋯ menu on the job). If the issue persists after 48 hours, contact us with your job ID at payments@step-technologies.com." },
    { q: "How do I get STEP launched on my campus?", a: "We're actively expanding! If your university isn't listed yet, fill in the contact form and select 'Partnership / Campus Onboarding'. Tell us your university name and estimated student population — our team will follow up." },
    { q: "I can't log in / I forgot my password.", a: "Tap 'Forgot Password' on the login screen. A reset link will be sent to your registered university email. If you no longer have access to that email, contact support@step-technologies.com with your full name and university." },
    { q: "Can I use STEP if I'm a lecturer or staff, not a student?", a: "Currently, STEP is exclusively for enrolled students with valid .edu.ng emails. We're exploring expanded access for campus staff in the future. Sign up for updates via the contact form." },
    { q: "How long do withdrawals take to hit my bank account?", a: "Withdrawals are typically processed within 1 business day. If yours has taken longer than 1 business day, email payments@step-technologies.com with your account name and the withdrawal date." },
  ];

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800;900&display=swap');
        *, *::before, *::after { margin: 0; padding: 0; box-sizing: border-box; }
        html { scroll-behavior: smooth; -webkit-text-size-adjust: 100%; }
        body { background: #F7FFFE; color: #1A1A2E; overflow-x: hidden; -webkit-font-smoothing: antialiased; }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: #EAF6F6; }
        ::-webkit-scrollbar-thumb { background: #2B9E9B; border-radius: 4px; }
        a, button { -webkit-tap-highlight-color: transparent; }
        @keyframes fadeUp { from { opacity: 0; transform: translateY(18px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes blobDrift { 0%,100% { transform: translate(0,0) scale(1); } 50% { transform: translate(14px,-10px) scale(1.03); } }
        input, textarea, select { font-family: 'Plus Jakarta Sans', sans-serif !important; }
      `}</style>

      <div style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 0 }}>
        <div style={{ position: "absolute", top: "-5%", right: "-5%", width: 400, height: 400, borderRadius: "50%", background: "radial-gradient(circle, rgba(43,158,155,0.08) 0%, transparent 70%)", animation: "blobDrift 14s infinite ease-in-out" }} />
        <div style={{ position: "absolute", bottom: "10%", left: "-5%", width: 350, height: 350, borderRadius: "50%", background: "radial-gradient(circle, rgba(43,158,155,0.06) 0%, transparent 70%)", animation: "blobDrift 18s 3s infinite ease-in-out" }} />
      </div>

      <Nav isMobile={isMobile} />

      <main style={{ position: "relative", zIndex: 1, paddingTop: 64 }}>

        {/* Hero */}
        <div style={{
          background: "linear-gradient(160deg, #F7FFFE 0%, #EAF6F6 50%, #F0F9F9 100%)",
          padding: isMobile ? "3.5rem 1.5rem 3rem" : "5rem 2rem 4.5rem",
          textAlign: "center", position: "relative", overflow: "hidden",
        }}>
          <div style={{ position: "absolute", inset: 0, backgroundImage: "radial-gradient(circle, rgba(43,158,155,0.1) 1px, transparent 1px)", backgroundSize: "24px 24px", opacity: 0.5, pointerEvents: "none" }} />
          <div style={{ position: "relative", zIndex: 1 }}>
            <div style={{ display: "inline-flex", alignItems: "center", gap: 7, background: "#fff", border: "1px solid rgba(43,158,155,0.2)", borderRadius: 99, padding: "0.35rem 1rem", marginBottom: "1.2rem", boxShadow: "0 2px 12px rgba(43,158,155,0.1)" }}>
              <div style={{ width: 7, height: 7, borderRadius: "50%", background: "#2B9E9B", boxShadow: "0 0 0 3px rgba(43,158,155,0.2)", animation: "fadeUp 0s both" }} />
              <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 12, color: "#2B9E9B", fontWeight: 700 }}>We respond within 24–48 hours</span>
            </div>
            <h1 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 900, fontSize: isMobile ? "2.1rem" : "3.2rem", color: "#1A1A2E", lineHeight: 1.08, letterSpacing: -1.2, marginBottom: "1rem", animation: "fadeUp 0.6s ease both" }}>
              We're here for you.<br />
              <span style={{ color: "#2B9E9B" }}>Always.</span>
            </h1>
            <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: isMobile ? 14.5 : 16.5, color: "#5A6270", maxWidth: 500, margin: "0 auto", lineHeight: 1.7, fontWeight: 400 }}>
              Whether it's a payment issue, a campus partnership, or just a question — reach out and a real person from the STEP team will get back to you.
            </p>
          </div>
        </div>

        <div style={{ maxWidth: 1100, margin: "0 auto", padding: isMobile ? "2.5rem 1.25rem 5rem" : "4rem 2rem 6rem" }}>

          {/* Contact channels */}
          <div style={{ marginBottom: "4rem" }}>
            <div style={{ textAlign: "center", marginBottom: "2.5rem" }}>
              <div style={{ display: "inline-block", fontSize: 10.5, fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, letterSpacing: 1.5, color: "#2B9E9B", textTransform: "uppercase", marginBottom: "0.8rem", background: "#EAF6F6", border: "1px solid rgba(43,158,155,0.2)", borderRadius: 99, padding: "0.32rem 1rem" }}>Get In Touch</div>
              <h2 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 900, fontSize: isMobile ? "1.7rem" : "2.3rem", color: "#1A1A2E", letterSpacing: -0.8 }}>Choose how to reach us</h2>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "repeat(3, 1fr)", gap: "1.2rem" }}>
              <ContactCard icon="📧" title="Email Support" desc="For account issues, payment problems, or general questions. We read every email." action="mailto:support@step-technologies.com" actionLabel="support@step-technologies.com" delay={0} />
              <ContactCard icon="🤝" title="Campus Partnerships" desc="Want to bring STEP to your university? We'd love to partner with your institution." action="mailto:partnerships@step-technologies.com" actionLabel="partnerships@step-technologies.com" delay={0.08} />
              <ContactCard icon="📰" title="Press & Media" desc="Journalists and media inquiries. We're happy to share our story and data." action="mailto:press@step-technologies.com" actionLabel="press@step-technologies.com" delay={0.16} />
            </div>
          </div>

          {/* Form + Info */}
          <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1fr 380px", gap: "2rem", marginBottom: "4rem", alignItems: "start" }}>
            <ContactForm />

            {/* Info panel */}
            <div>
              {/* Response times */}
              <div style={{ background: "#EAF6F6", border: "1.5px solid rgba(43,158,155,0.2)", borderRadius: 20, padding: "1.6rem 1.8rem", marginBottom: "1.2rem" }}>
                <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: 14, color: "#1A1A2E", marginBottom: "1.1rem" }}>⏱ Response Times</div>
                {[
                  { type: "Payment issues", time: "< 12 hrs", urgent: true },
                  { type: "Account support", time: "24–48 hrs", urgent: false },
                  { type: "General enquiries", time: "48 hrs", urgent: false },
                  { type: "Partnerships", time: "3–5 business days", urgent: false },
                ].map(item => (
                  <div key={item.type} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingBottom: "0.6rem", marginBottom: "0.6rem", borderBottom: "1px solid rgba(43,158,155,0.1)" }}>
                    <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 13.5, color: "#5A6270", fontWeight: 500 }}>{item.type}</span>
                    <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 13, fontWeight: 800, color: item.urgent ? "#2B9E9B" : "#9BA5B4", background: item.urgent ? "#EAF6F6" : "transparent", padding: item.urgent ? "2px 8px" : 0, borderRadius: 6, border: item.urgent ? "1px solid rgba(43,158,155,0.2)" : "none" }}>{item.time}</span>
                  </div>
                ))}
              </div>

              {/* Social links */}
              <div style={{ background: "#fff", border: "1.5px solid rgba(43,158,155,0.15)", borderRadius: 20, padding: "1.6rem 1.8rem", marginBottom: "1.2rem", boxShadow: "0 4px 18px rgba(26,26,46,0.05)" }}>
                <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: 14, color: "#1A1A2E", marginBottom: "1.1rem" }}>🌐 Find Us Online</div>
                {[
                  { icon: "𝕏", label: "@STEPNigeria", href: "#", color: "#1A1A2E" },
                  { icon: "📸", label: "@step.technologies", href: "#", color: "#E1306C" },
                  { icon: "in", label: "STEP Technologies", href: "#", color: "#0A66C2" },
                ].map(s => (
                  <a key={s.label} href={s.href} style={{ display: "flex", alignItems: "center", gap: 10, padding: "0.55rem 0", textDecoration: "none", borderBottom: "1px solid rgba(43,158,155,0.07)", transition: "transform 0.15s" }}
                    onMouseEnter={e => e.currentTarget.style.transform = "translateX(4px)"}
                    onMouseLeave={e => e.currentTarget.style.transform = ""}
                  >
                    <div style={{ width: 30, height: 30, borderRadius: 8, background: "#F0F2F5", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 900, fontSize: 12, color: s.color }}>{s.icon}</div>
                    <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 13.5, color: "#5A6270", fontWeight: 600 }}>{s.label}</span>
                  </a>
                ))}
              </div>

              {/* App download */}
              <div style={{ background: "linear-gradient(135deg, #2B9E9B, #1D7A78)", borderRadius: 20, padding: "1.6rem 1.8rem", textAlign: "center", boxShadow: "0 8px 30px rgba(43,158,155,0.3)", position: "relative", overflow: "hidden" }}>
                <div style={{ position: "absolute", inset: 0, backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.06) 1px, transparent 1px)", backgroundSize: "18px 18px", pointerEvents: "none" }} />
                <div style={{ fontSize: 32, marginBottom: "0.6rem", position: "relative" }}>📱</div>
                <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 900, fontSize: 15, color: "#fff", marginBottom: "0.4rem", position: "relative" }}>Try STEP for free</div>
                <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 13, color: "rgba(255,255,255,0.7)", marginBottom: "1.1rem", position: "relative" }}>Already on your campus</div>
                <div style={{ display: "flex", gap: "0.6rem", position: "relative" }}>
                  <a href="#" style={{ flex: 1, padding: "0.65rem", borderRadius: 10, background: "rgba(255,255,255,0.15)", border: "1px solid rgba(255,255,255,0.25)", color: "#fff", fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: 12, textDecoration: "none", textAlign: "center", transition: "background 0.2s" }}
                    onMouseEnter={e => e.currentTarget.style.background = "rgba(255,255,255,0.25)"}
                    onMouseLeave={e => e.currentTarget.style.background = "rgba(255,255,255,0.15)"}
                  > App Store</a>
                  <a href="#" style={{ flex: 1, padding: "0.65rem", borderRadius: 10, background: "#fff", color: "#2B9E9B", fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: 12, textDecoration: "none", textAlign: "center", transition: "background 0.2s", boxShadow: "0 2px 10px rgba(0,0,0,0.1)" }}
                    onMouseEnter={e => e.currentTarget.style.background = "#EAF6F6"}
                    onMouseLeave={e => e.currentTarget.style.background = "#fff"}
                  > Play Store</a>
                </div>
              </div>
            </div>
          </div>

          {/* FAQ */}
          <div>
            <div style={{ textAlign: "center", marginBottom: "2.5rem" }}>
              <div style={{ display: "inline-block", fontSize: 10.5, fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, letterSpacing: 1.5, color: "#2B9E9B", textTransform: "uppercase", marginBottom: "0.8rem", background: "#EAF6F6", border: "1px solid rgba(43,158,155,0.2)", borderRadius: 99, padding: "0.32rem 1rem" }}>FAQ</div>
              <h2 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 900, fontSize: isMobile ? "1.7rem" : "2.3rem", color: "#1A1A2E", letterSpacing: -0.8 }}>Common questions</h2>
              <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 15, color: "#7A8390", marginTop: "0.6rem", fontWeight: 400 }}>Quick answers before you reach out.</p>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.7rem", maxWidth: 760, margin: "0 auto" }}>
              {faqs.map((faq, i) => <FAQItem key={i} q={faq.q} a={faq.a} i={i} />)}
            </div>
          </div>

        </div>
      </main>

    </>
  );
}
