import { useEffect, useMemo, useRef, useState } from "react";

function useIsMobile() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check, { passive: true });
    return () => window.removeEventListener("resize", check);
  }, []);

  return isMobile;
}

function useScrollProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const update = () => {
      const scrollTop = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(scrollTop / max, 1) : 0);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return progress;
}

function useInView(threshold = 0.08) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [threshold]);

  return [ref, visible];
}

function Arrow({ size = 15 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M5 12h13M13 6l6 6-6 6"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function LockIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="5.5" y="10" width="13" height="10" rx="2.5" stroke="currentColor" strokeWidth="1.7" />
      <path d="M8.5 10V7.7a3.5 3.5 0 0 1 7 0V10" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
      <circle cx="12" cy="15" r="1.2" fill="currentColor" />
    </svg>
  );
}

const sections = [
  ["1", "Information We Collect"],
  ["2", "How We Use Your Information"],
  ["3", "Data Sharing"],
  ["4", "Data Storage & Security"],
  ["5", "Your Rights"],
  ["6", "Cookies & Tracking"],
  ["7", "Children's Privacy"],
  ["8", "Changes to This Policy"],
  ["9", "Contact Us"],
];

function LegalSection({ number, title, children, id }) {
  const [ref, visible] = useInView();

  return (
    <section
      id={id}
      ref={ref}
      className={`legal-section ${visible ? "is-visible" : ""}`}
    >
      <div className="legal-section__index">{number}</div>
      <div className="legal-section__body">
        <h2>{title}</h2>
        <div className="legal-section__content">{children}</div>
      </div>
    </section>
  );
}

function P({ children }) {
  return <p>{children}</p>;
}

function Li({ children }) {
  return (
    <div className="legal-bullet">
      <span />
      <div>{children}</div>
    </div>
  );
}

function Contents({ mobile = false }) {
  const [active, setActive] = useState("1");
  const items = sections;

  useEffect(() => {
    const observers = items.map(([id]) => {
      const node = document.getElementById(`section-${id}`);
      if (!node) return null;

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActive(id);
        },
        { rootMargin: "-18% 0px -67% 0px", threshold: 0 }
      );

      observer.observe(node);
      return observer;
    }).filter(Boolean);

    return () => observers.forEach((observer) => observer.disconnect());
  }, []);

  return (
    <div className={`contents-card ${mobile ? "contents-card--mobile" : ""}`}>
      <div className="contents-card__heading">
        <span>IN THIS POLICY</span>
        <b>09 sections</b>
      </div>

      <div className="contents-card__list">
        {items.map(([id, title]) => (
          <a
            href={`#section-${id}`}
            key={id}
            className={active === id ? "active" : ""}
          >
            <span>{id.padStart(2, "0")}</span>
            <strong>{title}</strong>
            <Arrow size={12} />
          </a>
        ))}
      </div>
    </div>
  );
}

function PrivacyPolicy() {
  const isMobile = useIsMobile();
  const progress = useScrollProgress();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = isMobile && menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobile, menuOpen]);

  return (
    <>
      <style>{`
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap');
:root{--teal:#2A9D9A;--mint:#EAF6F6;--black:#050505;--ink:#10262E;--cream:#F7F1E4;--white:#fff;--line:rgba(5,5,5,.14)}
*{box-sizing:border-box}html{scroll-behavior:smooth;-webkit-text-size-adjust:100%}body{margin:0;background:var(--white);color:var(--ink);font-family:'Inter',sans-serif;-webkit-font-smoothing:antialiased;overflow-x:hidden}a{text-decoration:none;color:inherit}button{font:inherit}::selection{background:var(--teal);color:#fff}
.legal-page{min-height:100vh;overflow:hidden}.legal-shell{width:min(1180px,calc(100% - 48px));margin:auto}.legal-progress{position:fixed;z-index:120;top:0;left:0;height:3px;background:var(--black);transition:width .08s linear}
/* poster hero */
.legal-hero{position:relative;padding:150px 0 80px;background:var(--teal);color:#fff;border-bottom:2px solid var(--black);overflow:hidden}.legal-hero__grid{position:absolute;inset:0;opacity:.08;background-image:linear-gradient(#fff 1px,transparent 1px),linear-gradient(90deg,#fff 1px,transparent 1px);background-size:48px 48px}.legal-hero__inner{position:relative;z-index:2;display:grid;grid-template-columns:1.15fr .85fr;gap:70px;align-items:end}.legal-kicker{display:inline-flex;align-items:center;padding:7px 10px;border:1px solid rgba(255,255,255,.5);background:transparent;color:#fff;font-size:7px;font-weight:900;letter-spacing:.14em}.legal-kicker__dot{width:6px;height:6px;margin-right:7px;background:#fff;border-radius:50%}.legal-hero h1{margin:22px 0 18px;font-size:clamp(62px,8vw,108px);line-height:.86;letter-spacing:-.09em;font-weight:900;color:#fff}.legal-hero h1 span{color:var(--black)}.legal-hero__copy{max-width:600px;margin:0;color:rgba(255,255,255,.9);font-size:13px;line-height:1.75}.hero-meta{display:flex;gap:7px;flex-wrap:wrap;margin-top:22px}.hero-meta__item{display:inline-flex;align-items:center;gap:7px;padding:8px 10px;border:2px solid var(--black);background:#fff;color:var(--black);font-size:7px;font-weight:900}.hero-meta__item:first-child{background:var(--black);color:#fff}.hero-side{padding:18px 0 18px 25px;border-left:2px solid #fff}.hero-side small{font-size:7px;font-weight:900;letter-spacing:.14em;color:rgba(255,255,255,.65)}.hero-side strong{display:block;margin:13px 0 9px;font-size:28px;line-height:.95;letter-spacing:-.06em;font-weight:900;color:#fff}.hero-side strong span{color:var(--black)}.hero-side p{max-width:300px;margin:0;color:rgba(255,255,255,.72);font-size:9.5px;line-height:1.7}
.mobile-contents{display:none;padding:22px 0 0}.contents-card{border:2px solid var(--black);background:#fff;box-shadow:6px 6px 0 var(--black)}.contents-card__heading{display:flex;justify-content:space-between;padding:14px 15px;border-bottom:2px solid var(--black)}.contents-card__heading span{font-size:7px;font-weight:900;letter-spacing:.14em}.contents-card__heading b{font-size:7px}.contents-card__list{display:grid}.contents-card__list a{display:grid;grid-template-columns:25px 1fr 12px;align-items:center;gap:8px;padding:12px 13px;border-bottom:1px solid var(--line);font-size:8px}.contents-card__list a span{font-size:7px;font-weight:900;color:var(--teal)}.contents-card__list a strong{font-size:8px}.contents-card__list a.active{background:var(--mint)}.contents-card__list a svg{color:var(--teal)}
.legal-main{display:grid;grid-template-columns:245px minmax(0,1fr);gap:55px;padding:80px 0 110px}.legal-sidebar{position:sticky;top:85px;align-self:start}.sidebar-note{margin-top:14px;padding:18px;background:var(--black);color:#fff;border:2px solid var(--black)}.sidebar-note small{color:var(--teal);font-size:6.5px;font-weight:900;letter-spacing:.14em}.sidebar-note strong{display:block;margin-top:8px;font-size:14px;line-height:1.05;letter-spacing:-.03em}.sidebar-note p{margin:7px 0 0;color:rgba(255,255,255,.55);font-size:7.5px;line-height:1.6}
.legal-intro{padding:0 0 28px;border-bottom:2px solid var(--black)}.legal-intro__label{display:inline-block;padding:7px 9px;background:var(--mint);border:1px solid var(--teal);color:var(--teal);font-size:7px;font-weight:900;letter-spacing:.14em}.legal-intro p{max-width:700px;margin:14px 0 0;color:#64767d;font-size:12px;line-height:1.8}
.legal-section{display:grid;grid-template-columns:44px minmax(0,1fr);gap:18px;padding:40px 0;border-bottom:2px solid var(--black);opacity:0;transform:translateY(18px);transition:opacity .6s ease,transform .6s cubic-bezier(.2,.8,.2,1);scroll-margin-top:90px}.legal-section.is-visible{opacity:1;transform:none}.legal-section__index{width:32px;height:32px;display:grid;place-items:center;background:var(--teal);color:#fff;border:2px solid var(--black);font-size:8px;font-weight:900}.legal-section__body h2{margin:0 0 15px;font-size:clamp(26px,3vw,40px);line-height:.92;letter-spacing:-.07em;font-weight:900;color:var(--black)}.legal-section__content p{margin:0 0 11px;color:#596c73;font-size:11.5px;line-height:1.82}.legal-section__content p:last-child{margin-bottom:0}.legal-bullet{display:flex;gap:10px;margin:9px 0;color:#596c73;font-size:11.2px;line-height:1.75}.legal-bullet>span{width:7px;height:7px;flex:0 0 auto;margin-top:7px;background:var(--teal);border:1px solid var(--black)}
.contact-panel{margin-top:14px;padding:20px;background:var(--teal);color:#fff;border:2px solid var(--black);box-shadow:7px 7px 0 var(--black)}.contact-panel__title{display:flex;align-items:center;gap:9px;margin-bottom:14px}.contact-panel__title span{width:28px;height:28px;display:grid;place-items:center;background:#fff;color:var(--black);border:2px solid var(--black)}.contact-panel__title strong{font-size:13px}.contact-panel__rows{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}.contact-panel__row{padding:11px;border:1px solid rgba(255,255,255,.45);background:rgba(255,255,255,.08)}.contact-panel__row small{display:block;margin-bottom:4px;font-size:6.5px;font-weight:900;letter-spacing:.1em}.contact-panel__row span{font-size:8.5px}.policy-footer-note{display:flex;gap:10px;margin-top:30px;padding:15px;background:var(--mint);border:2px solid var(--black)}.policy-footer-note span{color:var(--teal);font-size:15px}.policy-footer-note p{margin:0!important;color:#53676f!important;font-size:8.5px!important;line-height:1.65!important}
@media(max-width:980px){.legal-main{grid-template-columns:1fr}.legal-sidebar{display:none}.mobile-contents{display:block}}
@media(max-width:820px){.legal-shell{width:min(calc(100% - 32px),1180px)}.legal-hero{padding:125px 0 62px}.legal-hero__inner{grid-template-columns:1fr;gap:28px}.legal-hero h1{font-size:clamp(52px,14vw,78px)}.legal-main{padding:38px 0 85px}.hero-side{max-width:520px}}
@media(max-width:620px){.legal-hero{padding-top:112px}.legal-hero h1{font-size:clamp(47px,15vw,64px)}.legal-hero__copy{font-size:12px}.hero-side strong{font-size:24px}.contents-card__list{grid-template-columns:1fr}.legal-content{padding-top:28px}.legal-section{grid-template-columns:1fr;gap:12px;padding:32px 0}.legal-section__body h2{font-size:27px}.legal-section__content p,.legal-bullet{font-size:10.5px;line-height:1.78}.contact-panel__rows{grid-template-columns:1fr}.hero-meta__item{font-size:6.5px}}
@media(prefers-reduced-motion:reduce){*,*::before,*::after{transition-duration:.01ms!important;scroll-behavior:auto!important}}
`}</style>

      <div className="legal-progress" aria-hidden="true" style={{ width: `${progress * 100}%` }} />

      <div className="legal-page">
        <section className="legal-hero">
          <div className="legal-hero__grid" />

          <div className="legal-shell legal-hero__inner">
            <div>
              <div className="legal-kicker">
                <span className="legal-kicker__dot" />
                STEP / TRUST & PRIVACY
              </div>

              <h1>
                Your privacy
                <br />
                <span>matters.</span>
              </h1>

              <p className="legal-hero__copy">
                STEP is built on trust. Here’s a clear, straightforward look at
                what information we collect, why we use it, and how we protect it.
              </p>

              <div className="hero-meta">
                <span className="hero-meta__item">
                  <LockIcon /> Privacy Policy
                </span>
                <span className="hero-meta__item">Last updated: July 2026</span>
              </div>
            </div>

            <div className="hero-side">
              <small>STEP / PRIVACY</small>
              <strong>
                Your data belongs to <span>you.</span>
              </strong>
              <p>
                This policy explains how STEP handles information across the
                platform and the measures we take to protect user privacy.
              </p>
            </div>
          </div>
        </section>

        <div className="legal-shell mobile-contents">
          <Contents mobile />
        </div>

        <main className="legal-shell legal-main">
          <aside className="legal-sidebar">
            <Contents />

            <div className="sidebar-note">
              <small>KEEP SCROLLING</small>
              <strong>Easy to read. No legal fog.</strong>
              <p>
                We’ve organised the policy so you can jump straight to the section
                you need.
              </p>
            </div>
          </aside>

          <article className="legal-content">
            <div className="legal-intro">
              <span className="legal-intro__label">THE FULL POLICY</span>
              <p>
                This policy explains how STEP collects and uses information across
                the platform, how we share it in limited situations, and the rights
                available to every STEP user.
              </p>
            </div>

            <LegalSection id="section-1" number="1" title="Information We Collect">
              <P>
                When you sign up for STEP, we collect the following types of
                information to provide and improve our services:
              </P>
              <Li><strong>Account Information:</strong> Your full name, university email address (.edu.ng), password (hashed), and profile photo.</Li>
              <Li><strong>Academic Information:</strong> Your course of study and university, used to verify student status and match you with campus-relevant jobs.</Li>
              <Li><strong>Banking Information:</strong> Your bank name and account number, collected solely to process payments and withdrawals. We do not store card details — all card transactions are handled by our payment processor, Paystack.</Li>
              <Li><strong>Job Data:</strong> Any job postings, applications, messages, and transaction history associated with your account.</Li>
              <Li><strong>Device & Usage Data:</strong> IP address, device type, operating system, and app usage analytics collected automatically to improve performance.</Li>
              <Li><strong>Portfolio Content:</strong> Images and files you voluntarily upload to your profile portfolio.</Li>
            </LegalSection>

            <LegalSection id="section-2" number="2" title="How We Use Your Information">
              <P>We use the data we collect to:</P>
              <Li>Create and manage your STEP account and student profile.</Li>
              <Li>Verify your student status via your university email.</Li>
              <Li>Match job seekers and job posters within the same campus.</Li>
              <Li>Facilitate in-app messaging between students.</Li>
              <Li>Process and release payments between hiring and working students.</Li>
              <Li>Send you important notifications about your jobs, applications, and account.</Li>
              <Li>Improve app performance, fix bugs, and conduct internal analytics.</Li>
              <Li>Prevent fraud, abuse, and unauthorized access to the platform.</Li>
            </LegalSection>

            <LegalSection id="section-3" number="3" title="Data Sharing">
              <P>
                STEP does <strong>not</strong> sell your personal data. We only
                share your data in the following limited circumstances:
              </P>
              <Li><strong>With Other Students:</strong> Your name, profile photo, course, skills, and portfolio are visible to other STEP users on your campus. Your bank account details are never shared with other users.</Li>
              <Li><strong>With Paystack:</strong> Our payment processor receives the minimum data required to execute transactions securely. Their privacy policy applies to data they receive.</Li>
              <Li><strong>With Law Enforcement:</strong> We may disclose data if required to do so by law or in response to valid legal process.</Li>
              <Li><strong>Business Transfers:</strong> In the event of a merger or acquisition, your data may be transferred to the acquiring entity, subject to equivalent privacy protections.</Li>
            </LegalSection>

            <LegalSection id="section-4" number="4" title="Data Storage & Security">
              <P>Your data is securely stored in Google Firestore on Google Cloud servers. We implement access controls to ensure only authorized personnel can access user data.</P>
              <P>Passwords are hashed — we never store your raw password.</P>
              <P>While we take strong measures to protect your data, no system is 100% secure. We encourage you to use a strong, unique password and to log out of shared devices.</P>
              <P>We retain your data for as long as your account is active. If you delete your account, we will purge your personal data within 30 days, except where retention is required by law.</P>
            </LegalSection>

            <LegalSection id="section-5" number="5" title="Your Rights">
              <P>As a STEP user, you have the following rights regarding your data:</P>
              <Li><strong>Access:</strong> Request a copy of the personal data we hold about you.</Li>
              <Li><strong>Correction:</strong> Ask us to correct inaccurate or incomplete information.</Li>
              <Li><strong>Deletion:</strong> Request that we delete your account and associated data.</Li>
              <Li><strong>Portability:</strong> Request your data in a machine-readable format.</Li>
              <Li><strong>Objection:</strong> Object to specific uses of your data, including marketing communications.</Li>
              <P>
                To exercise any of these rights, email us at{" "}
                <a href="mailto:privacy@step-technologies.ng" style={{ color: "var(--teal)", fontWeight: 700 }}>
                  privacy@step-technologies.ng
                </a>. We will respond within 14 business days.
              </P>
            </LegalSection>

            <LegalSection id="section-6" number="6" title="Cookies & Tracking">
              <P>
                The STEP mobile app does not use browser cookies. However, we do
                use lightweight, privacy-respecting analytics tools to understand
                how students use the app. This includes session duration, feature
                usage, and crash reports.
              </P>
              <P>
                Our website (this page) uses strictly necessary cookies to maintain
                session state. No third-party advertising cookies are used on our
                web properties.
              </P>
            </LegalSection>

            <LegalSection id="section-7" number="7" title="Children's Privacy">
              <P>
                STEP is designed exclusively for university students aged 18 and
                above. We do not knowingly collect personal data from individuals
                under 18. If we become aware that a user under 18 has created an
                account, we will immediately delete that account and all associated
                data.
              </P>
              <P>
                If you believe a minor has registered on our platform, please
                contact us at{" "}
                <a href="mailto:privacy@step-technologies.com" style={{ color: "var(--teal)", fontWeight: 700 }}>
                  privacy@step-technologies.com
                </a>.
              </P>
            </LegalSection>

            <LegalSection id="section-8" number="8" title="Changes to This Policy">
              <P>
                We may update this Privacy Policy from time to time as our platform
                evolves. When we make material changes, we will notify you via:
              </P>
              <Li>An in-app notification on the STEP app.</Li>
              <Li>An email to your registered university address.</Li>
              <P>
                The "Last Updated" date at the top of this page will always reflect
                the most recent revision. Continued use of STEP after changes
                constitutes your acceptance of the updated policy.
              </P>
            </LegalSection>

            <LegalSection id="section-9" number="9" title="Contact Us">
              <P>
                If you have any questions, concerns, or requests related to this
                Privacy Policy or how we handle your data, please reach out to us:
              </P>

              <div className="contact-panel">
                <div className="contact-panel__title">
                  <span>✉</span>
                  <strong>S.T.E.P Technologies</strong>
                </div>

                <div className="contact-panel__rows">
                  <div className="contact-panel__row">
                    <small>EMAIL</small>
                    <span>privacy@step-technologies.com</span>
                  </div>
                  <div className="contact-panel__row">
                    <small>WEBSITE</small>
                    <span>www.step-technologies.com</span>
                  </div>
                  <div className="contact-panel__row">
                    <small>LOCATION</small>
                    <span>Nigeria</span>
                  </div>
                </div>
              </div>

              <div className="policy-footer-note">
                <span>✦</span>
                <p>
                  If you’ve reached this section, you now know exactly where your
                  information sits in the STEP ecosystem. Transparency is part of
                  how we build trust.
                </p>
              </div>
            </LegalSection>
          </article>
        </main>
      </div>
    </>
  );
}

export default PrivacyPolicy;
