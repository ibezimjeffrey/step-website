import { useEffect, useRef, useState } from "react";

function useIsMobile() {
  const [mobile, setMobile] = useState(false);

  useEffect(() => {
    const check = () => setMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check, { passive: true });
    return () => window.removeEventListener("resize", check);
  }, []);

  return mobile;
}

function useScrollProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(window.scrollY / max, 1) : 0);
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

    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { threshold }
    );

    obs.observe(node);
    return () => obs.disconnect();
  }, [threshold]);

  return [ref, visible];
}

function Arrow({ size = 14 }) {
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

function ShieldIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 3.2 19 6v5.1c0 4.7-2.9 8.1-7 9.7-4.1-1.6-7-5-7-9.7V6l7-2.8Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="m9.1 12 2 2 3.9-4.1"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const sections = [
  ["1", "Acceptance of Terms"],
  ["2", "Eligibility"],
  ["3", "User Accounts"],
  ["4", "The STEP Marketplace"],
  ["5", "Payments & Escrow"],
  ["6", "Prohibited Conduct"],
  ["7", "Intellectual Property"],
  ["8", "Disclaimers"],
  ["9", "Limitation of Liability"],
  ["10", "Termination"],
  ["11", "Governing Law"],
  ["12", "Changes to Terms"],
  ["13", "Contact"],
];

function LegalSection({ number, title, children }) {
  const [ref, visible] = useInView();

  return (
    <section
      ref={ref}
      id={`section-${number}`}
      className={`terms-section ${visible ? "is-visible" : ""}`}
    >
      <div className="terms-section__number">
        {number.padStart(2, "0")}
      </div>
      <div className="terms-section__content">
        <h2>{title}</h2>
        {children}
      </div>
    </section>
  );
}

function P({ children }) {
  return <p>{children}</p>;
}

function Li({ children }) {
  return (
    <div className="terms-bullet">
      <span />
      <div>{children}</div>
    </div>
  );
}

function Highlight({ children, tone = "mint" }) {
  return (
    <div className={`terms-highlight terms-highlight--${tone}`}>
      <span className="terms-highlight__mark">!</span>
      <div>{children}</div>
    </div>
  );
}

function Contents({ mobile = false }) {
  const [active, setActive] = useState("1");

  useEffect(() => {
    const observers = sections
      .map(([id]) => {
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
      })
      .filter(Boolean);

    return () => observers.forEach((observer) => observer.disconnect());
  }, []);

  return (
    <div className={`terms-contents ${mobile ? "terms-contents--mobile" : ""}`}>
      <div className="terms-contents__top">
        <span>ON THIS PAGE</span>
        <b>{sections.length} sections</b>
      </div>

      <div className="terms-contents__list">
        {sections.map(([id, title]) => (
          <a
            key={id}
            href={`#section-${id}`}
            className={active === id ? "active" : ""}
          >
            <span>{id.padStart(2, "0")}</span>
            <strong>{title}</strong>
            <Arrow size={11} />
          </a>
        ))}
      </div>
    </div>
  );
}

export default function TermsOfService() {
  const mobile = useIsMobile();
  const progress = useScrollProgress();

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@600;700;800;900&display=swap');

        :root{
          --ink:#081C28;
          --ink2:#102E38;
          --teal:#239F9C;
          --teal2:#5CC7C1;
          --mint:#E8F7F4;
          --paper:#FBFCFA;
          --cream:#FFF7E9;
          --text:#4A5E66;
          --muted:#819197;
          --line:rgba(8,28,40,.09);
        }

        *{box-sizing:border-box}
        html{scroll-behavior:smooth;-webkit-text-size-adjust:100%}
        body{
          margin:0;
          background:var(--paper);
          color:var(--text);
          font-family:'DM Sans',sans-serif;
          -webkit-font-smoothing:antialiased;
          overflow-x:hidden;
        }
        a{text-decoration:none;color:inherit}
        button{font:inherit}
        ::selection{background:rgba(35,159,156,.2);color:var(--ink)}

        .terms-page{
          position:relative;
          min-height:100vh;
          overflow:hidden;
        }

        .terms-page::before{
          content:"";
          position:absolute;
          top:-190px;
          right:-260px;
          width:620px;
          height:620px;
          border-radius:50%;
          background:radial-gradient(circle,rgba(35,159,156,.13),transparent 68%);
          pointer-events:none;
        }

        .terms-page::after{
          content:"";
          position:absolute;
          left:-280px;
          top:760px;
          width:480px;
          height:480px;
          border-radius:50%;
          background:radial-gradient(circle,rgba(184,235,109,.10),transparent 68%);
          pointer-events:none;
        }

        .terms-progress{
          position:fixed;
          z-index:120;
          top:0;
          left:0;
          height:3px;
          background:linear-gradient(90deg,var(--teal),var(--teal2));
          box-shadow:0 0 12px rgba(35,159,156,.22);
        }

        .terms-wrap{
          width:min(1120px,calc(100% - 44px));
          margin:0 auto;
        }

        /* HERO */
        .terms-hero{
          position:relative;
          overflow:hidden;
          padding:143px 0 68px;
          background:
            radial-gradient(circle at 78% 26%,rgba(35,159,156,.14),transparent 31%),
            linear-gradient(145deg,#F8FFFD 0%,#EAF7F5 56%,#FBFCFA 100%);
          border-bottom:1px solid rgba(8,28,40,.06);
        }

        .terms-hero__grid{
          position:absolute;
          inset:0;
          background-image:
            linear-gradient(rgba(35,159,156,.032) 1px,transparent 1px),
            linear-gradient(90deg,rgba(35,159,156,.032) 1px,transparent 1px);
          background-size:48px 48px;
          mask-image:linear-gradient(to bottom,#000,transparent 88%);
        }

        .terms-hero__inner{
          position:relative;
          z-index:2;
          display:grid;
          grid-template-columns:1.08fr .92fr;
          gap:60px;
          align-items:end;
        }

        .terms-kicker{
          display:flex;
          align-items:center;
          gap:8px;
          color:#278783;
          font-size:8px;
          font-weight:800;
          letter-spacing:.14em;
        }

        .terms-kicker__dot{
          width:7px;height:7px;
          border-radius:50%;
          background:var(--teal);
          box-shadow:0 0 0 5px rgba(35,159,156,.10);
        }

        .terms-hero h1{
          margin:20px 0 16px;
          font-family:'Plus Jakarta Sans',sans-serif;
          font-size:clamp(53px,6.8vw,88px);
          line-height:.91;
          letter-spacing:-.08em;
          font-weight:900;
          color:var(--ink);
        }

        .terms-hero h1 span{color:var(--teal)}

        .terms-hero__copy{
          max-width:600px;
          margin:0;
          color:#6D7F85;
          font-size:14px;
          line-height:1.82;
        }

        .terms-meta{
          display:flex;
          flex-wrap:wrap;
          gap:8px;
          margin-top:21px;
        }

        .terms-meta span{
          display:inline-flex;
          align-items:center;
          gap:7px;
          padding:8px 10px;
          border:1px solid rgba(35,159,156,.13);
          border-radius:999px;
          background:rgba(255,255,255,.68);
          color:#78898F;
          font-size:7px;
          font-weight:700;
        }

        .terms-meta span:first-child{color:#237B78}

        .terms-side{
          padding:0 0 6px 27px;
          border-left:1px solid rgba(35,159,156,.33);
        }

        .terms-side small{
          color:#97A3A7;
          font-size:7px;
          font-weight:800;
          letter-spacing:.13em;
        }

        .terms-side strong{
          display:block;
          max-width:335px;
          margin:10px 0 8px;
          font-family:'Plus Jakarta Sans',sans-serif;
          font-size:25px;
          line-height:1.04;
          letter-spacing:-.045em;
          color:var(--ink);
        }

        .terms-side strong span{color:var(--teal)}

        .terms-side p{
          max-width:325px;
          margin:0;
          color:#839198;
          font-size:9.5px;
          line-height:1.75;
        }

        /* MAIN */
        .terms-main{
          position:relative;
          z-index:2;
          display:grid;
          grid-template-columns:246px minmax(0,1fr);
          gap:55px;
          padding:62px 0 108px;
        }

        .terms-sidebar{
          position:sticky;
          top:92px;
          align-self:start;
        }

        .terms-contents{
          overflow:hidden;
          border:1px solid rgba(8,28,40,.08);
          border-radius:17px;
          background:#fff;
          box-shadow:0 10px 28px rgba(8,28,40,.04);
        }

        .terms-contents__top{
          display:flex;
          align-items:center;
          justify-content:space-between;
          padding:14px 15px;
          border-bottom:1px solid rgba(8,28,40,.07);
        }

        .terms-contents__top span{
          color:#278783;
          font-size:7px;
          font-weight:800;
          letter-spacing:.13em;
        }

        .terms-contents__top b{
          color:#A1ACB0;
          font-size:6.5px;
        }

        .terms-contents__list a{
          display:grid;
          grid-template-columns:23px 1fr 11px;
          align-items:center;
          gap:8px;
          min-height:39px;
          padding:7px 10px;
          border-bottom:1px solid rgba(8,28,40,.055);
          color:#77878D;
          transition:background .2s ease,color .2s ease;
        }

        .terms-contents__list a:last-child{border-bottom:0}

        .terms-contents__list a span{
          color:#2C9995;
          font-size:6px;
          font-weight:800;
        }

        .terms-contents__list a strong{
          font-size:7.5px;
          line-height:1.35;
        }

        .terms-contents__list a svg{color:#A8B2B5}

        .terms-contents__list a.active{
          background:#EEF8F6;
          color:#1A373F;
        }

        .terms-sidebar__note{
          margin-top:12px;
          padding:16px;
          border-radius:15px;
          background:#102E38;
          color:#fff;
        }

        .terms-sidebar__note small{
          color:#70D3CC;
          font-size:6.5px;
          font-weight:800;
          letter-spacing:.13em;
        }

        .terms-sidebar__note strong{
          display:block;
          margin-top:7px;
          font-family:'Plus Jakarta Sans',sans-serif;
          font-size:12px;
          line-height:1.2;
        }

        .terms-sidebar__note p{
          margin:6px 0 0;
          color:rgba(255,255,255,.46);
          font-size:7.5px;
          line-height:1.6;
        }

        .terms-content{
          min-width:0;
        }

        .terms-intro{
          padding-bottom:27px;
          border-bottom:1px solid rgba(8,28,40,.09);
        }

        .terms-intro small{
          color:#A0ACB0;
          font-size:7px;
          font-weight:800;
          letter-spacing:.14em;
        }

        .terms-intro p{
          max-width:690px;
          margin:10px 0 0;
          color:#667980;
          font-size:11.5px;
          line-height:1.8;
        }

        .terms-section{
          display:grid;
          grid-template-columns:38px minmax(0,1fr);
          gap:16px;
          padding:34px 0;
          border-bottom:1px solid rgba(8,28,40,.075);
          scroll-margin-top:90px;
          opacity:0;
          transform:translateY(17px);
          transition:opacity .62s ease,transform .62s cubic-bezier(.2,.8,.2,1);
        }

        .terms-section.is-visible{
          opacity:1;
          transform:none;
        }

        .terms-section__number{
          width:30px;
          height:30px;
          display:grid;
          place-items:center;
          border-radius:9px;
          background:#E7F6F3;
          color:#258E8A;
          font-size:7.5px;
          font-weight:900;
        }

        .terms-section__content h2{
          margin:0 0 14px;
          font-family:'Plus Jakarta Sans',sans-serif;
          font-size:20px;
          line-height:1.1;
          letter-spacing:-.04em;
          color:var(--ink);
        }

        .terms-section__content p{
          margin:0 0 10px;
          color:#66777D;
          font-size:11.4px;
          line-height:1.82;
        }

        .terms-section__content p:last-child{margin-bottom:0}

        .terms-bullet{
          display:flex;
          align-items:flex-start;
          gap:9px;
          margin:8px 0;
          color:#687A80;
          font-size:11.1px;
          line-height:1.73;
        }

        .terms-bullet>span{
          width:5px;
          height:5px;
          margin-top:7px;
          flex:0 0 auto;
          border-radius:50%;
          background:var(--teal);
          box-shadow:0 0 0 4px rgba(35,159,156,.075);
        }

        .terms-highlight{
          display:flex;
          align-items:flex-start;
          gap:10px;
          margin:13px 0;
          padding:13px 14px;
          border-radius:13px;
          font-size:10.5px;
          line-height:1.65;
        }

        .terms-highlight--mint{
          background:#E9F8F5;
          border:1px solid rgba(35,159,156,.14);
          color:#287A76;
        }

        .terms-highlight--dark{
          background:#102E38;
          color:#fff;
        }

        .terms-highlight__mark{
          width:22px;
          height:22px;
          display:grid;
          place-items:center;
          flex:0 0 auto;
          border-radius:7px;
          background:rgba(35,159,156,.11);
          color:var(--teal);
          font-size:9px;
          font-weight:900;
        }

        .terms-highlight--dark .terms-highlight__mark{
          background:rgba(255,255,255,.09);
          color:#8ADBD5;
        }

        .terms-contact{
          margin-top:12px;
          padding:18px;
          border-radius:16px;
          background:#102E38;
          color:#fff;
          box-shadow:0 15px 31px rgba(8,28,40,.10);
        }

        .terms-contact__top{
          display:flex;
          align-items:center;
          gap:8px;
          margin-bottom:12px;
        }

        .terms-contact__top span{
          width:27px;height:27px;
          display:grid;place-items:center;
          border-radius:8px;
          background:#DDF5F2;
          color:#218682;
        }

        .terms-contact__top strong{
          font-family:'Plus Jakarta Sans',sans-serif;
          font-size:11px;
        }

        .terms-contact__grid{
          display:grid;
          grid-template-columns:1fr 1fr;
          gap:7px;
        }

        .terms-contact__item{
          padding:9px;
          border:1px solid rgba(255,255,255,.07);
          border-radius:9px;
          background:rgba(255,255,255,.04);
        }

        .terms-contact__item small{
          display:block;
          margin-bottom:3px;
          color:rgba(255,255,255,.37);
          font-size:6px;
          font-weight:800;
          letter-spacing:.1em;
        }

        .terms-contact__item span{
          color:rgba(255,255,255,.76);
          font-size:8px;
        }

        .terms-end-note{
          display:flex;
          align-items:flex-start;
          gap:8px;
          margin-top:27px;
          padding:13px;
          border:1px solid rgba(35,159,156,.13);
          border-radius:12px;
          background:#EEF9F6;
        }

        .terms-end-note>span{
          color:#2B908B;
          font-size:12px;
        }

        .terms-end-note p{
          margin:0 !important;
          color:#708187 !important;
          font-size:8.3px !important;
          line-height:1.65 !important;
        }

        .terms-mobile-contents{display:none}

        @media(max-width:980px){
          .terms-main{
            grid-template-columns:1fr;
            gap:0;
          }
          .terms-sidebar{display:none}
          .terms-mobile-contents{
            display:block;
            padding:23px 0 0;
          }
        }

        @media(max-width:820px){
          .terms-wrap{width:min(calc(100% - 32px),1120px)}
          .terms-hero{padding:122px 0 58px}
          .terms-hero__inner{
            grid-template-columns:1fr;
            gap:24px;
          }
          .terms-hero h1{font-size:clamp(48px,13.5vw,70px)}
          .terms-side{max-width:520px}
          .terms-main{padding:35px 0 84px}
        }

        @media(max-width:620px){
          .terms-hero{padding-top:110px}
          .terms-hero h1{font-size:clamp(44px,14vw,59px)}
          .terms-hero__copy{font-size:13px}
          .terms-meta{gap:6px}
          .terms-meta span{font-size:6.5px}
          .terms-side strong{font-size:22px}
          .terms-mobile-contents{padding-top:19px}
          .terms-contents__list a{min-height:43px}
          .terms-contents__list a strong{font-size:7.8px}
          .terms-main{padding-top:28px}
          .terms-intro p{font-size:10.5px}
          .terms-section{
            grid-template-columns:1fr;
            gap:10px;
            padding:29px 0;
          }
          .terms-section__number{width:28px;height:28px}
          .terms-section__content h2{font-size:18px}
          .terms-section__content p,.terms-bullet{
            font-size:10.5px;
            line-height:1.78;
          }
          .terms-contact__grid{grid-template-columns:1fr}
        }

        @media(prefers-reduced-motion:reduce){
          *,*::before,*::after{
            transition-duration:.01ms !important;
            scroll-behavior:auto !important;
          }
        }
      `}</style>

      <div className="terms-progress" style={{ width: `${progress * 100}%` }} />

      <div className="terms-page">
        <section className="terms-hero">
          <div className="terms-hero__grid" />

          <div className="terms-wrap terms-hero__inner">
            <div>
              <div className="terms-kicker">
                <span className="terms-kicker__dot" />
                STEP / THE GROUND RULES
              </div>

              <h1>
                Know the rules.
                <br />
                <span>Then get moving.</span>
              </h1>

              <p className="terms-hero__copy">
                These terms explain how STEP works, what’s expected from everyone
                using the platform, and how we keep the campus marketplace fair.
              </p>

              <div className="terms-meta">
                <span><ShieldIcon /> Terms of Service</span>
                <span>Effective: May 2026</span>
                <span>Version 1.0</span>
              </div>
            </div>

            <div className="terms-side">
              <small>STEP / TERMS</small>
              <strong>
                Fair platform.
                <br />
                <span>Clear expectations.</span>
              </strong>
              <p>
                These terms set out the expectations for everyone using the STEP
                marketplace and help keep transactions fair and responsible.
              </p>
            </div>
          </div>
        </section>

        <div className="terms-wrap terms-mobile-contents">
          <Contents mobile />
        </div>

        <main className="terms-wrap terms-main">
          <aside className="terms-sidebar">
            <Contents />

            <div className="terms-sidebar__note">
              <small>READ IT YOUR WAY</small>
              <strong>No legal fog. Just the important bits.</strong>
              <p>
                Jump to any section from the index and keep your place as you read.
              </p>
            </div>
          </aside>

          <article className="terms-content">
            <div className="terms-intro">
              <small>THE FULL TERMS</small>
              <p>
                By using the STEP app or website, you agree to these terms. They’re
                here to protect students, keep transactions moving, and define the
                responsibilities of everyone using the platform.
              </p>
            </div>

            <LegalSection number="1" title="Acceptance of Terms">
              <P>
                By downloading, installing, or using the STEP app or website, you
                agree to be bound by these Terms of Service. If you do not agree
                with any part of these terms, you may not use the platform.
              </P>
              <Highlight>
                These Terms constitute a legally binding agreement between you and
                S.T.E.P Technologies.
              </Highlight>
            </LegalSection>

            <LegalSection number="2" title="Eligibility">
              <P>To use STEP, you must:</P>
              <Li>Be a currently enrolled student at a Nigerian university or tertiary institution.</Li>
              <Li>Be at least 18 years of age.</Li>
              <Li>Have a valid university-issued email address (.edu.ng or equivalent).</Li>
              <Li>Provide accurate and truthful registration information.</Li>
              <P>
                STEP reserves the right to verify student status at any time and to
                suspend accounts that do not meet eligibility requirements.
              </P>
            </LegalSection>

            <LegalSection number="3" title="User Accounts">
              <P>When you create a STEP account, you are responsible for:</P>
              <Li>Keeping your password confidential and not sharing account access with others.</Li>
              <Li>All activity that occurs under your account.</Li>
              <Li>
                Notifying us immediately of any unauthorized use at{" "}
                <strong style={{ color: "var(--teal)" }}>
                  support@step-technologies.com
                </strong>.
              </Li>
              <P>
                You may not create multiple accounts. STEP reserves the right to
                merge or suspend duplicate accounts.
              </P>
            </LegalSection>

            <LegalSection number="4" title="The STEP Marketplace">
              <P>
                STEP is a peer-to-peer campus marketplace. We connect students who
                need services with students who provide them. STEP is{" "}
                <strong>not</strong> an employer or employment agency — we are a
                platform facilitating transactions between independent student users.
              </P>
              <Li><strong>Job Posters</strong> are responsible for clearly describing work, agreeing on scope, and releasing funds upon satisfactory completion.</Li>
              <Li><strong>Service Providers</strong> (working students) are responsible for delivering agreed work to the standard described in the job post.</Li>
              <Li>STEP does not guarantee the quality, safety, legality, or delivery of any job posted on the platform.</Li>
              <Li>All service agreements are between the two student parties involved. STEP may mediate disputes but is not a party to any service agreement.</Li>
            </LegalSection>

            <LegalSection number="5" title="Payments & Escrow">
              <Highlight>
                All payments on STEP are processed via Paystack and held in escrow
                until the job poster confirms completion.
              </Highlight>
              <Li>Funds are <strong>not released</strong> to the working student until the job poster approves the work or 24 hours have elapsed after the agreed completion date without a dispute being raised.</Li>
              <Li>A service fee of ₦50 is applied to each deposit transaction to cover processing costs.</Li>
              <Li>Withdrawals are processed to your registered Nigerian bank account within 1 business day.</Li>
              <Li>STEP does not facilitate refunds for work that has been approved and payment released. Disputes must be raised <strong>before</strong> releasing payment.</Li>
              <Li>Any attempt to circumvent the in-app payment system (e.g., cash deals arranged through the platform) is a violation of these Terms and may result in permanent account suspension.</Li>
            </LegalSection>

            <LegalSection number="6" title="Prohibited Conduct">
              <P>You agree not to use STEP to:</P>
              <Li>Post false, misleading, or fraudulent job listings.</Li>
              <Li>Harass, threaten, or abuse other users through the messaging system.</Li>
              <Li>Share another student's personal contact details without their consent.</Li>
              <Li>Attempt to bypass the in-app payment system to avoid platform fees.</Li>
              <Li>Advertise services that are illegal, dangerous, or violate university policy.</Li>
              <Li>Create fake reviews or ratings for any user or service.</Li>
              <Li>Impersonate another student, institution, or STEP staff member.</Li>
              <Li>Upload malicious files, spam content, or inappropriate imagery.</Li>
              <P>
                Violations may result in warnings, temporary suspension, or
                permanent account termination, at STEP's sole discretion.
              </P>
            </LegalSection>

            <LegalSection number="7" title="Intellectual Property">
              <P>
                The STEP brand, logo, app design, and all platform-generated content
                are the intellectual property of S.T.E.P Technologies and may not
                be copied, modified, or redistributed without written permission.
              </P>
              <P>
                Content you post on STEP (job descriptions, portfolio images,
                messages) remains yours. By posting it, you grant STEP a
                non-exclusive, royalty-free license to display it within the
                platform for the purpose of providing our service.
              </P>
            </LegalSection>

            <LegalSection number="8" title="Disclaimers">
              <P>
                STEP is provided on an <strong>"as is"</strong> and{" "}
                <strong>"as available"</strong> basis. We make no warranties,
                express or implied, including but not limited to:
              </P>
              <Li>The accuracy or completeness of any job listing or user profile.</Li>
              <Li>The reliability, quality, or safety of any service performed through the platform.</Li>
              <Li>Uninterrupted or error-free access to the app or website.</Li>
              <P>
                Your use of the platform and any service obtained through it is
                entirely at your own risk.
              </P>
            </LegalSection>

            <LegalSection number="9" title="Limitation of Liability">
              <P>
                To the maximum extent permitted by Nigerian law, S.T.E.P
                Technologies shall not be liable for any indirect, incidental,
                special, or consequential damages arising from your use of the
                platform, including but not limited to:
              </P>
              <Li>Loss of funds due to disputes between students.</Li>
              <Li>Physical harm arising from in-person campus service interactions.</Li>
              <Li>Data loss or unauthorized access to your account.</Li>
              <Highlight>
                Our maximum liability to you for any claim shall not exceed the
                total fees you have paid to STEP in the 3 months preceding the claim.
              </Highlight>
            </LegalSection>

            <LegalSection number="10" title="Termination">
              <P>
                You may delete your account at any time from the Settings screen in
                the app. Upon deletion, your profile and personal data will be
                removed within 30 days.
              </P>
              <P>STEP may suspend or terminate your account immediately if you:</P>
              <Li>Violate these Terms of Service.</Li>
              <Li>Are found to have provided false eligibility information.</Li>
              <Li>Engage in fraudulent or harmful behaviour on the platform.</Li>
              <P>
                Accounts with pending escrow balances at the time of termination
                will be handled on a case-by-case basis by our support team.
              </P>
            </LegalSection>

            <LegalSection number="11" title="Governing Law">
              <P>
                These Terms are governed by the laws of the Federal Republic of
                Nigeria. Any disputes arising out of or relating to these Terms
                shall be subject to the exclusive jurisdiction of the courts of
                Nigeria.
              </P>
            </LegalSection>

            <LegalSection number="12" title="Changes to Terms">
              <P>
                We may update these Terms of Service as our platform grows. We will
                notify you of material changes via:
              </P>
              <Li>An in-app push notification.</Li>
              <Li>An email to your registered university address.</Li>
              <P>
                Continued use of the platform after changes take effect constitutes
                acceptance of the revised Terms.
              </P>
            </LegalSection>

            <LegalSection number="13" title="Contact">
              <P>Questions about these Terms? Get in touch:</P>

              <div className="terms-contact">
                <div className="terms-contact__top">
                  <span>✉</span>
                  <strong>S.T.E.P. Technologies Legal Team</strong>
                </div>

                <div className="terms-contact__grid">
                  <div className="terms-contact__item">
                    <small>EMAIL</small>
                    <span>legal@step-technologies.com</span>
                  </div>
                  <div className="terms-contact__item">
                    <small>WEBSITE</small>
                    <span>www.step-technologies.com</span>
                  </div>
                  <div className="terms-contact__item">
                    <small>LOCATION</small>
                    <span>Nigeria</span>
                  </div>
                </div>
              </div>

              <div className="terms-end-note">
                <span>✦</span>
                <p>
                  These terms are designed to keep STEP useful, fair and safe for
                  everyone using the campus marketplace.
                </p>
              </div>
            </LegalSection>
          </article>
        </main>
      </div>
    </>
  );
}
