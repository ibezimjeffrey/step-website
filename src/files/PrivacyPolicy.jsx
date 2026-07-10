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

// ─── NAV ──────────────────────────────────────────────────────────────────
function Nav({ isMobile }) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);
  return (
    <nav style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
      height: 64, display: "flex", alignItems: "center", justifyContent: "space-between",
      padding: "0 2rem",
      background: scrolled ? "rgba(255,255,255,0.95)" : "#fff",
      backdropFilter: "blur(20px)",
      borderBottom: "1px solid rgba(43,158,155,0.12)",
      transition: "all 0.3s ease",
      boxShadow: scrolled ? "0 2px 20px rgba(26,26,46,0.06)" : "none",
    }}>
      <a href="/" style={{ display: "flex", alignItems: "center", gap: 9, textDecoration: "none" }}>
        <img src={Logo} alt="STEP Logo" style={{ width: 100, height: 100 }} />
        {!isMobile && <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 12, color: "#9BA5B4", fontWeight: 400 }}>Student Talent Employment Platform</span>
}
      </a>
      <div style={{ display: "flex", gap: "1.5rem", alignItems: "center" }}>
        <a href="/terms" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 13.5, color: "#7A8390", textDecoration: "none", fontWeight: 500, transition: "color 0.2s" }}
          onMouseEnter={e => e.target.style.color = "#2B9E9B"} onMouseLeave={e => e.target.style.color = "#7A8390"}>Terms</a>
        <a href="/contact" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 13.5, color: "#7A8390", textDecoration: "none", fontWeight: 500, transition: "color 0.2s" }}
          onMouseEnter={e => e.target.style.color = "#2B9E9B"} onMouseLeave={e => e.target.style.color = "#7A8390"}>Contact</a>
        <a href="/" style={{ padding: "0.5rem 1.2rem", borderRadius: 10, background: "#2B9E9B", color: "#fff", fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: 13, textDecoration: "none", boxShadow: "0 4px 14px rgba(43,158,155,0.28)", transition: "all 0.2s" }}
          onMouseEnter={e => { e.currentTarget.style.background = "#238885"; e.currentTarget.style.transform = "translateY(-1px)"; }}
          onMouseLeave={e => { e.currentTarget.style.background = "#2B9E9B"; e.currentTarget.style.transform = ""; }}>← Back Home</a>
      </div>
    </nav>
  );
}

// ─── Section component ─────────────────────────────────────────────────────
function Section({ num, title, children }) {
  const [ref, visible] = useInView();
  return (
    <div ref={ref} style={{
      marginBottom: "2.5rem",
      opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(20px)",
      transition: "all 0.55s ease",
    }}>
      <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "0.9rem" }}>
        <div style={{ width: 30, height: 30, borderRadius: 8, background: "#EAF6F6", border: "1.5px solid rgba(43,158,155,0.2)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 900, fontSize: 12, color: "#2B9E9B", flexShrink: 0 }}>{num}</div>
        <h2 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: "1.15rem", color: "#1A1A2E" }}>{title}</h2>
      </div>
      <div style={{ paddingLeft: "2.6rem" }}>
        {children}
      </div>
    </div>
  );
}

function P({ children }) {
  return <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 14.5, color: "#5A6270", lineHeight: 1.8, marginBottom: "0.75rem", fontWeight: 400 }}>{children}</p>;
}

function Li({ children }) {
  return (
    <div style={{ display: "flex", gap: "0.6rem", marginBottom: "0.5rem", alignItems: "flex-start" }}>
      <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#2B9E9B", marginTop: 7, flexShrink: 0 }} />
      <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 14.5, color: "#5A6270", lineHeight: 1.75, fontWeight: 400 }}>{children}</span>
    </div>
  );
}

// ─── MAIN ─────────────────────────────────────────────────────────────────
export default function PrivacyPolicy() {
  const isMobile = useIsMobile();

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
        a { -webkit-tap-highlight-color: transparent; }
        @keyframes fadeUp { from { opacity: 0; transform: translateY(18px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes blobDrift { 0%,100% { transform: translate(0,0) scale(1); } 50% { transform: translate(15px,-10px) scale(1.03); } }
      `}</style>

      {/* Blob bg */}
      <div style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 0 }}>
        <div style={{ position: "absolute", top: "-5%", right: "-5%", width: 400, height: 400, borderRadius: "50%", background: "radial-gradient(circle, rgba(43,158,155,0.08) 0%, transparent 70%)", animation: "blobDrift 14s infinite ease-in-out" }} />
        <div style={{ position: "absolute", bottom: "5%", left: "-5%", width: 350, height: 350, borderRadius: "50%", background: "radial-gradient(circle, rgba(43,158,155,0.06) 0%, transparent 70%)", animation: "blobDrift 18s 3s infinite ease-in-out" }} />
      </div>

      <Nav isMobile={isMobile} />

      <main style={{ position: "relative", zIndex: 1, paddingTop: 64 }}>

        {/* Hero banner */}
        <div style={{
          background: "linear-gradient(140deg, #2B9E9B 0%, #1D7A78 100%)",
          padding: isMobile ? "3.5rem 1.5rem 3rem" : "5rem 2rem 4rem",
          textAlign: "center", position: "relative", overflow: "hidden",
        }}>
          <div style={{ position: "absolute", inset: 0, backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.07) 1px, transparent 1px)", backgroundSize: "22px 22px", pointerEvents: "none" }} />
          <div style={{ position: "relative", zIndex: 1 }}>
            <div style={{ display: "inline-flex", alignItems: "center", gap: 7, background: "rgba(255,255,255,0.15)", border: "1px solid rgba(255,255,255,0.25)", borderRadius: 99, padding: "0.35rem 1rem", marginBottom: "1.2rem" }}>
              <span style={{ fontSize: 16 }}>🔒</span>
              <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 12, color: "rgba(255,255,255,0.9)", fontWeight: 700, letterSpacing: 0.5 }}>Privacy Policy</span>
            </div>
            <h1 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 900, fontSize: isMobile ? "2rem" : "3rem", color: "#fff", lineHeight: 1.1, letterSpacing: -1, marginBottom: "1rem", animation: "fadeUp 0.6s ease both" }}>
              Your privacy matters to us.
            </h1>
            <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: isMobile ? 14 : 16, color: "rgba(255,255,255,0.78)", maxWidth: 520, margin: "0 auto", lineHeight: 1.7, fontWeight: 400 }}>
              STEP is built on trust. Here's exactly how we collect, use, and protect your personal data.
            </p>
            <div style={{ marginTop: "1.5rem", fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 12.5, color: "rgba(255,255,255,0.55)", fontWeight: 500 }}>
              Last updated: July 2026
            </div>
          </div>
        </div>

        {/* Table of contents */}
        <div style={{ maxWidth: 820, margin: "0 auto", padding: isMobile ? "2rem 1.25rem 0" : "3rem 2rem 0" }}>
          <div style={{ background: "#fff", border: "1.5px solid rgba(43,158,155,0.15)", borderRadius: 18, padding: "1.5rem 1.8rem", marginBottom: "2.5rem", boxShadow: "0 4px 20px rgba(26,26,46,0.05)", animation: "fadeUp 0.5s 0.1s ease both" }}>
            <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: 13, color: "#2B9E9B", letterSpacing: 1.5, textTransform: "uppercase", marginBottom: "1rem" }}>Contents</div>
            <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr", gap: "0.4rem 1.5rem" }}>
              {[
                "Information We Collect","How We Use Your Information","Data Sharing","Data Storage & Security",
                "Your Rights","Cookies & Tracking","Children's Privacy","Changes to This Policy","Contact Us"
              ].map((item, i) => (
                <a key={i} href={`#section-${i+1}`} style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 13.5, color: "#5A6270", textDecoration: "none", fontWeight: 500, padding: "0.25rem 0", display: "flex", alignItems: "center", gap: 7, transition: "color 0.2s" }}
                  onMouseEnter={e => e.currentTarget.style.color = "#2B9E9B"}
                  onMouseLeave={e => e.currentTarget.style.color = "#5A6270"}
                >
                  <span style={{ width: 18, height: 18, borderRadius: 5, background: "#EAF6F6", display: "inline-flex", alignItems: "center", justifyContent: "center", fontSize: 10, fontWeight: 900, color: "#2B9E9B", flexShrink: 0 }}>{i+1}</span>
                  {item}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Content */}
        <div style={{ maxWidth: 820, margin: "0 auto", padding: isMobile ? "0 1.25rem 5rem" : "0 2rem 6rem" }}>

          <div id="section-1"><Section num="1" title="Information We Collect">
            <P>When you sign up for STEP, we collect the following types of information to provide and improve our services:</P>
            <Li><strong>Account Information:</strong> Your full name, university email address (.edu.ng), password (hashed), and profile photo.</Li>
            <Li><strong>Academic Information:</strong> Your course of study and university, used to verify student status and match you with campus-relevant jobs.</Li>
            <Li><strong>Banking Information:</strong> Your bank name and account number, collected solely to process payments and withdrawals. We do not store card details — all card transactions are handled by our payment processor, Paystack.</Li>
            <Li><strong>Job Data:</strong> Any job postings, applications, messages, and transaction history associated with your account.</Li>
            <Li><strong>Device & Usage Data:</strong> IP address, device type, operating system, and app usage analytics collected automatically to improve performance.</Li>
            <Li><strong>Portfolio Content:</strong> Images and files you voluntarily upload to your profile portfolio.</Li>
          </Section></div>

          <div id="section-2"><Section num="2" title="How We Use Your Information">
            <P>We use the data we collect to:</P>
            <Li>Create and manage your STEP account and student profile.</Li>
            <Li>Verify your student status via your university email.</Li>
            <Li>Match job seekers and job posters within the same campus.</Li>
            <Li>Facilitate in-app messaging between students.</Li>
            <Li>Process and release payments between hiring and working students.</Li>
            <Li>Send you important notifications about your jobs, applications, and account.</Li>
            <Li>Improve app performance, fix bugs, and conduct internal analytics.</Li>
            <Li>Prevent fraud, abuse, and unauthorized access to the platform.</Li>
          </Section></div>

          <div id="section-3"><Section num="3" title="Data Sharing">
            <P>STEP does <strong>not</strong> sell your personal data. We only share your data in the following limited circumstances:</P>
            <Li><strong>With Other Students:</strong> Your name, profile photo, course, skills, and portfolio are visible to other STEP users on your campus. Your bank account details are never shared with other users.</Li>
            <Li><strong>With Paystack:</strong> Our payment processor receives the minimum data required to execute transactions securely. Their privacy policy applies to data they receive.</Li>
            <Li><strong>With Law Enforcement:</strong> We may disclose data if required to do so by law or in response to valid legal process.</Li>
            <Li><strong>Business Transfers:</strong> In the event of a merger or acquisition, your data may be transferred to the acquiring entity, subject to equivalent privacy protections.</Li>
          </Section></div>

          <div id="section-4"><Section num="4" title="Data Storage & Security">
            <P>Your data is securely stored in Google Firestore on Google Cloud servers. We implement access controls to ensure only authorized personnel can access user data.</P>
            <P>Passwords are hashed — we never store your raw password.</P>
            <P>While we take strong measures to protect your data, no system is 100% secure. We encourage you to use a strong, unique password and to log out of shared devices.</P>
            <P>We retain your data for as long as your account is active. If you delete your account, we will purge your personal data within 30 days, except where retention is required by law.</P>
          </Section></div>

          <div id="section-5"><Section num="5" title="Your Rights">
            <P>As a STEP user, you have the following rights regarding your data:</P>
            <Li><strong>Access:</strong> Request a copy of the personal data we hold about you.</Li>
            <Li><strong>Correction:</strong> Ask us to correct inaccurate or incomplete information.</Li>
            <Li><strong>Deletion:</strong> Request that we delete your account and associated data.</Li>
            <Li><strong>Portability:</strong> Request your data in a machine-readable format.</Li>
            <Li><strong>Objection:</strong> Object to specific uses of your data, including marketing communications.</Li>
            <P>To exercise any of these rights, email us at <strong style={{ color: "#2B9E9B" }}>privacy@step-technologies.ng</strong>. We will respond within 14 business days.</P>
          </Section></div>

          <div id="section-6"><Section num="6" title="Cookies & Tracking">
            <P>The STEP mobile app does not use browser cookies. However, we do use lightweight, privacy-respecting analytics tools to understand how students use the app. This includes session duration, feature usage, and crash reports.</P>
            <P>Our website (this page) uses strictly necessary cookies to maintain session state. No third-party advertising cookies are used on our web properties.</P>
          </Section></div>

          <div id="section-7"><Section num="7" title="Children's Privacy">
            <P>STEP is designed exclusively for university students aged 18 and above. We do not knowingly collect personal data from individuals under 18. If we become aware that a user under 18 has created an account, we will immediately delete that account and all associated data.</P>
            <P>If you believe a minor has registered on our platform, please contact us at <strong style={{ color: "#2B9E9B" }}>privacy@step-technologies.com</strong>.</P>
          </Section></div>

          <div id="section-8"><Section num="8" title="Changes to This Policy">
            <P>We may update this Privacy Policy from time to time as our platform evolves. When we make material changes, we will notify you via:</P>
            <Li>An in-app notification on the STEP app.</Li>
            <Li>An email to your registered university address.</Li>
            <P>The "Last Updated" date at the top of this page will always reflect the most recent revision. Continued use of STEP after changes constitutes your acceptance of the updated policy.</P>
          </Section></div>

          <div id="section-9"><Section num="9" title="Contact Us">
            <P>If you have any questions, concerns, or requests related to this Privacy Policy or how we handle your data, please reach out to us:</P>
            <div style={{ background: "#EAF6F6", borderRadius: 14, padding: "1.4rem 1.6rem", border: "1px solid rgba(43,158,155,0.15)", marginTop: "0.5rem" }}>
              <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: 15, color: "#1A1A2E", marginBottom: "0.6rem" }}>S.T.E.P Technologies</div>
              {[
                ["📧", "privacy@step-technologies.com"],
                ["🌐", "www.step-technologies.com"],
                ["📍", "Nigeria"],
              ].map(([ic, val]) => (
                <div key={val} style={{ display: "flex", gap: 8, alignItems: "center", marginBottom: "0.4rem", fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 14, color: "#5A6270", fontWeight: 500 }}>
                  <span>{ic}</span><span>{val}</span>
                </div>
              ))}
            </div>
          </Section></div>
        </div>
      </main>

   
    </>
  );
}
