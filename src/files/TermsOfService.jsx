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
        }
             </a>
      <div style={{ display: "flex", gap: "1.5rem", alignItems: "center" }}>
        <a href="/privacy" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 13.5, color: "#7A8390", textDecoration: "none", fontWeight: 500, transition: "color 0.2s" }}
          onMouseEnter={e => e.target.style.color = "#2B9E9B"} onMouseLeave={e => e.target.style.color = "#7A8390"}>Privacy</a>
        <a href="/contact" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 13.5, color: "#7A8390", textDecoration: "none", fontWeight: 500, transition: "color 0.2s" }}
          onMouseEnter={e => e.target.style.color = "#2B9E9B"} onMouseLeave={e => e.target.style.color = "#7A8390"}>Contact</a>
        <a href="/" style={{ padding: "0.5rem 1.2rem", borderRadius: 10, background: "#2B9E9B", color: "#fff", fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: 13, textDecoration: "none", boxShadow: "0 4px 14px rgba(43,158,155,0.28)", transition: "all 0.2s" }}
          onMouseEnter={e => { e.currentTarget.style.background = "#238885"; e.currentTarget.style.transform = "translateY(-1px)"; }}
          onMouseLeave={e => { e.currentTarget.style.background = "#2B9E9B"; e.currentTarget.style.transform = ""; }}>← Back Home</a>
      </div>
    </nav>
  );
}

function Section({ num, title, children }) {
  const [ref, visible] = useInView();
  return (
    <div ref={ref} id={`section-${num}`} style={{ marginBottom: "2.5rem", opacity: visible ? 1 : 0, transform: visible ? "none" : "translateY(18px)", transition: "all 0.55s ease" }}>
      <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "0.9rem" }}>
        <div style={{ width: 30, height: 30, borderRadius: 8, background: "#EAF6F6", border: "1.5px solid rgba(43,158,155,0.2)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 900, fontSize: 12, color: "#2B9E9B", flexShrink: 0 }}>{num}</div>
        <h2 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: "1.15rem", color: "#1A1A2E" }}>{title}</h2>
      </div>
      <div style={{ paddingLeft: "2.6rem" }}>{children}</div>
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

function Highlight({ children }) {
  return (
    <div style={{ background: "#EAF6F6", border: "1px solid rgba(43,158,155,0.2)", borderLeft: "3px solid #2B9E9B", borderRadius: "0 10px 10px 0", padding: "1rem 1.2rem", marginBottom: "0.8rem" }}>
      <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 14, color: "#2B9E9B", lineHeight: 1.7, fontWeight: 600 }}>{children}</span>
    </div>
  );
}

export default function TermsOfService() {
  const isMobile = useIsMobile();

  const toc = [
    "Acceptance of Terms", "Eligibility", "User Accounts", "The STEP Marketplace",
    "Payments & Escrow", "Prohibited Conduct", "Intellectual Property",
    "Disclaimers", "Limitation of Liability", "Termination",
    "Governing Law", "Changes to Terms", "Contact"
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
        a { -webkit-tap-highlight-color: transparent; }
        @keyframes fadeUp { from { opacity: 0; transform: translateY(18px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes blobDrift { 0%,100% { transform: translate(0,0) scale(1); } 50% { transform: translate(14px,-10px) scale(1.03); } }
      `}</style>

      <div style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 0 }}>
        <div style={{ position: "absolute", top: "-5%", right: "-5%", width: 400, height: 400, borderRadius: "50%", background: "radial-gradient(circle, rgba(43,158,155,0.08) 0%, transparent 70%)", animation: "blobDrift 14s infinite ease-in-out" }} />
      </div>

      <Nav isMobile={isMobile} />

      <main style={{ position: "relative", zIndex: 1, paddingTop: 64 }}>

        {/* Hero */}
        <div style={{ background: "linear-gradient(140deg, #1A2840 0%, #2B4060 100%)", padding: isMobile ? "3.5rem 1.5rem 3rem" : "5rem 2rem 4rem", textAlign: "center", position: "relative", overflow: "hidden" }}>
          <div style={{ position: "absolute", inset: 0, backgroundImage: "radial-gradient(circle, rgba(43,158,155,0.12) 1px, transparent 1px)", backgroundSize: "22px 22px", pointerEvents: "none" }} />
          <div style={{ position: "relative", zIndex: 1 }}>
            <div style={{ display: "inline-flex", alignItems: "center", gap: 7, background: "rgba(43,158,155,0.2)", border: "1px solid rgba(43,158,155,0.35)", borderRadius: 99, padding: "0.35rem 1rem", marginBottom: "1.2rem" }}>
              <span style={{ fontSize: 16 }}>📋</span>
              <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 12, color: "#4ECAC7", fontWeight: 700, letterSpacing: 0.5 }}>Terms of Service</span>
            </div>
            <h1 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 900, fontSize: isMobile ? "2rem" : "3rem", color: "#fff", lineHeight: 1.1, letterSpacing: -1, marginBottom: "1rem", animation: "fadeUp 0.6s ease both" }}>
              Rules of the campus.
            </h1>
            <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: isMobile ? 14 : 16, color: "rgba(255,255,255,0.65)", maxWidth: 520, margin: "0 auto", lineHeight: 1.7, fontWeight: 400 }}>
              By using STEP, you agree to these terms. Please read them carefully — they protect you, other students, and the integrity of our platform.
            </p>
            <div style={{ marginTop: "1.5rem", fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 12.5, color: "rgba(255,255,255,0.4)", fontWeight: 500 }}>
              Effective: May 2026 · Version 1.0
            </div>
          </div>
        </div>

        <div style={{ maxWidth: 820, margin: "0 auto", padding: isMobile ? "2rem 1.25rem 0" : "3rem 2rem 0" }}>
          {/* TOC */}
          <div style={{ background: "#fff", border: "1.5px solid rgba(43,158,155,0.15)", borderRadius: 18, padding: "1.5rem 1.8rem", marginBottom: "2.5rem", boxShadow: "0 4px 20px rgba(26,26,46,0.05)", animation: "fadeUp 0.5s 0.1s ease both" }}>
            <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: 13, color: "#2B9E9B", letterSpacing: 1.5, textTransform: "uppercase", marginBottom: "1rem" }}>Contents</div>
            <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr", gap: "0.4rem 1.5rem" }}>
              {toc.map((item, i) => (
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

        {/* Sections */}
        <div style={{ maxWidth: 820, margin: "0 auto", padding: isMobile ? "0 1.25rem 5rem" : "0 2rem 6rem" }}>

          <Section num="1" title="Acceptance of Terms">
            <P>By downloading, installing, or using the STEP app or website, you agree to be bound by these Terms of Service. If you do not agree with any part of these terms, you may not use the platform.</P>
            <Highlight>These Terms constitute a legally binding agreement between you and S.T.E.P Technologies.</Highlight>
          </Section>

          <Section num="2" title="Eligibility">
            <P>To use STEP, you must:</P>
            <Li>Be a currently enrolled student at a Nigerian university or tertiary institution.</Li>
            <Li>Be at least 18 years of age.</Li>
            <Li>Have a valid university-issued email address (.edu.ng or equivalent).</Li>
            <Li>Provide accurate and truthful registration information.</Li>
            <P>STEP reserves the right to verify student status at any time and to suspend accounts that do not meet eligibility requirements.</P>
          </Section>

          <Section num="3" title="User Accounts">
            <P>When you create a STEP account, you are responsible for:</P>
            <Li>Keeping your password confidential and not sharing account access with others.</Li>
            <Li>All activity that occurs under your account.</Li>
            <Li>Notifying us immediately of any unauthorized use at <strong style={{ color: "#2B9E9B" }}>support@step-technologies.com</strong>.</Li>
            <P>You may not create multiple accounts. STEP reserves the right to merge or suspend duplicate accounts.</P>
          </Section>

          <Section num="4" title="The STEP Marketplace">
            <P>STEP is a peer-to-peer campus marketplace. We connect students who need services with students who provide them. STEP is <strong>not</strong> an employer or employment agency — we are a platform facilitating transactions between independent student users.</P>
            <Li><strong>Job Posters</strong> are responsible for clearly describing work, agreeing on scope, and releasing funds upon satisfactory completion.</Li>
            <Li><strong>Service Providers</strong> (working students) are responsible for delivering agreed work to the standard described in the job post.</Li>
            <Li>STEP does not guarantee the quality, safety, legality, or delivery of any job posted on the platform.</Li>
            <Li>All service agreements are between the two student parties involved. STEP may mediate disputes but is not a party to any service agreement.</Li>
          </Section>

          <Section num="5" title="Payments & Escrow">
            <Highlight>All payments on STEP are processed via Paystack and held in escrow until the job poster confirms completion.</Highlight>
            <Li>Funds are <strong>not released</strong> to the working student until the job poster approves the work or 24 hours have elapsed after the agreed completion date without a dispute being raised.</Li>
            <Li>A service fee of ₦50 is applied to each deposit transaction to cover processing costs.</Li>
            <Li>Withdrawals are processed to your registered Nigerian bank account within 1 business day.</Li>
            <Li>STEP does not facilitate refunds for work that has been approved and payment released. Disputes must be raised <strong>before</strong> releasing payment.</Li>
            <Li>Any attempt to circumvent the in-app payment system (e.g., cash deals arranged through the platform) is a violation of these Terms and may result in permanent account suspension.</Li>
          </Section>

          <Section num="6" title="Prohibited Conduct">
            <P>You agree not to use STEP to:</P>
            <Li>Post false, misleading, or fraudulent job listings.</Li>
            <Li>Harass, threaten, or abuse other users through the messaging system.</Li>
            <Li>Share another student's personal contact details without their consent.</Li>
            <Li>Attempt to bypass the in-app payment system to avoid platform fees.</Li>
            <Li>Advertise services that are illegal, dangerous, or violate university policy.</Li>
            <Li>Create fake reviews or ratings for any user or service.</Li>
            <Li>Impersonate another student, institution, or STEP staff member.</Li>
            <Li>Upload malicious files, spam content, or inappropriate imagery.</Li>
            <P>Violations may result in warnings, temporary suspension, or permanent account termination, at STEP's sole discretion.</P>
          </Section>

          <Section num="7" title="Intellectual Property">
            <P>The STEP brand, logo, app design, and all platform-generated content are the intellectual property of S.T.E.P Technologies and may not be copied, modified, or redistributed without written permission.</P>
            <P>Content you post on STEP (job descriptions, portfolio images, messages) remains yours. By posting it, you grant STEP a non-exclusive, royalty-free license to display it within the platform for the purpose of providing our service.</P>
          </Section>

          <Section num="8" title="Disclaimers">
            <P>STEP is provided on an <strong>"as is"</strong> and <strong>"as available"</strong> basis. We make no warranties, express or implied, including but not limited to:</P>
            <Li>The accuracy or completeness of any job listing or user profile.</Li>
            <Li>The reliability, quality, or safety of any service performed through the platform.</Li>
            <Li>Uninterrupted or error-free access to the app or website.</Li>
            <P>Your use of the platform and any service obtained through it is entirely at your own risk.</P>
          </Section>

          <Section num="9" title="Limitation of Liability">
            <P>To the maximum extent permitted by Nigerian law, S.T.E.P Technologies shall not be liable for any indirect, incidental, special, or consequential damages arising from your use of the platform, including but not limited to:</P>
            <Li>Loss of funds due to disputes between students.</Li>
            <Li>Physical harm arising from in-person campus service interactions.</Li>
            <Li>Data loss or unauthorized access to your account.</Li>
            <Highlight>Our maximum liability to you for any claim shall not exceed the total fees you have paid to STEP in the 3 months preceding the claim.</Highlight>
          </Section>

          <Section num="10" title="Termination">
            <P>You may delete your account at any time from the Settings screen in the app. Upon deletion, your profile and personal data will be removed within 30 days.</P>
            <P>STEP may suspend or terminate your account immediately if you:</P>
            <Li>Violate these Terms of Service.</Li>
            <Li>Are found to have provided false eligibility information.</Li>
            <Li>Engage in fraudulent or harmful behaviour on the platform.</Li>
            <P>Accounts with pending escrow balances at the time of termination will be handled on a case-by-case basis by our support team.</P>
          </Section>

          <Section num="11" title="Governing Law">
            <P>These Terms are governed by the laws of the Federal Republic of Nigeria. Any disputes arising out of or relating to these Terms shall be subject to the exclusive jurisdiction of the courts of Nigeria.</P>
          </Section>

          <Section num="12" title="Changes to Terms">
            <P>We may update these Terms of Service as our platform grows. We will notify you of material changes via:</P>
            <Li>An in-app push notification.</Li>
            <Li>An email to your registered university address.</Li>
            <P>Continued use of the platform after changes take effect constitutes acceptance of the revised Terms.</P>
          </Section>

          <Section num="13" title="Contact">
            <P>Questions about these Terms? Get in touch:</P>
            <div style={{ background: "#EAF6F6", borderRadius: 14, padding: "1.4rem 1.6rem", border: "1px solid rgba(43,158,155,0.15)", marginTop: "0.5rem" }}>
              <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: 15, color: "#1A1A2E", marginBottom: "0.6rem" }}>S.T.E.P. Technologies Legal Team</div>
              {[["📧","legal@step-technologies.com"],["🌐","www.step-technologies.com"],["📍","Nigeria"]].map(([ic, val]) => (
                <div key={val} style={{ display: "flex", gap: 8, alignItems: "center", marginBottom: "0.4rem", fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 14, color: "#5A6270", fontWeight: 500 }}>
                  <span>{ic}</span><span>{val}</span>
                </div>
              ))}
            </div>
          </Section>

        </div>
      </main>

  
    </>
  );
}
