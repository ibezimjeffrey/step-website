import { useNavigate } from "react-router-dom";
import { useEffect, useRef, useState } from "react";

function useIsMobile() {
  const [mobile, setMobile] = useState(false);

  useEffect(() => {
    const update = () => setMobile(window.innerWidth < 768);
    update();
    window.addEventListener("resize", update, { passive: true });
    return () => window.removeEventListener("resize", update);
  }, []);

  return mobile;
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

function Spark({ size = 13 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 2.5 14 9.8 21 12l-7 2.2L12 21.5 10 14.2 3 12l7-2.2 2-7.3Z"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="3.5" y="5.5" width="17" height="13" rx="2.2" stroke="currentColor" strokeWidth="1.7" />
      <path d="m5 7 7 5 7-5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function HomeSectionLink({ section, icon, title, description, navigate }) {
  return (
    <button
      type="button"
      className="side-link"
      onClick={() => {
        // React Router changes the actual route to "/" before the hash.
        // The landing page owns #features/#how/#community.
        navigate(`/#${section}`);
      }}
    >
      <b className="side-link__icon">{icon}</b>
      <div>
        <strong>{title}</strong>
        <small>{description}</small>
      </div>
      <Arrow size={12} />
    </button>
  );
}

function ContactRoute({ eyebrow, title, description, href, action, icon, index }) {
  const [ref, visible] = useInView();

  return (
    <a
      ref={ref}
      href={href}
      className={`contact-route ${visible ? "visible" : ""}`}
      style={{ "--delay": `${index * 70}ms` }}
    >
      <div className="contact-route__icon">{icon}</div>

      <div className="contact-route__copy">
        <small>{eyebrow}</small>
        <strong>{title}</strong>
        <span>{description}</span>
        <b>
          {action}
          <Arrow size={13} />
        </b>
      </div>

      <span className="contact-route__number">0{index + 1}</span>
    </a>
  );
}

function Field({ label, type = "text", placeholder, value, onChange, active, onFocus, onBlur }) {
  return (
    <label className={`contact-field ${active ? "active" : ""}`}>
      <span>{label}</span>
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        onFocus={onFocus}
        onBlur={onBlur}
      />
    </label>
  );
}

function ContactForm() {
  const mobile = useIsMobile();
  const [ref, visible] = useInView();
  const [focused, setFocused] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "General Enquiry",
    message: "",
  });

  const update = (field, value) =>
    setForm((current) => ({ ...current, [field]: value }));

  const canSubmit =
    form.name.trim() && form.email.trim() && form.message.trim();

  if (submitted) {
    return (
      <div
        ref={ref}
        className={`message-card message-card--success ${visible ? "visible" : ""}`}
      >
        <div className="success-ring">
          <span>✓</span>
        </div>
        <small>MESSAGE RECEIVED</small>
        <h3>We’ve got it.</h3>
        <p>
          Thanks, {form.name.split(" ")[0] || "there"}. A real person from
          STEP will get back to you within 24–48 hours.
        </p>
        <button
          type="button"
          onClick={() => {
            setSubmitted(false);
            setForm({
              name: "",
              email: "",
              subject: "General Enquiry",
              message: "",
            });
          }}
        >
          Send another message <Arrow size={14} />
        </button>
      </div>
    );
  }

  return (
    <div ref={ref} className={`message-card ${visible ? "visible" : ""}`}>
      <div className="message-card__top">
        <div>
          <span>DIRECT LINE</span>
          <h2>Tell us what’s going on.</h2>
        </div>
        <div className="message-card__mark">
          <Spark size={15} />
        </div>
      </div>

      <p className="message-card__intro">
        Account issue, payment problem, campus partnership or something else.
        Give us the useful bits and we’ll take it from there.
      </p>

      <div className="subject-chips">
        {["Payment", "Account", "Partnership", "General"].map((chip) => {
          const active =
            (chip === "Payment" && form.subject === "Payment Problem") ||
            (chip === "Account" && form.subject === "Account Issue") ||
            (chip === "Partnership" && form.subject === "Partnership / Campus Onboarding") ||
            (chip === "General" && form.subject === "General Enquiry");

          return (
            <button
              type="button"
              key={chip}
              className={active ? "active" : ""}
              onClick={() => {
                const subjects = {
                  Payment: "Payment Problem",
                  Account: "Account Issue",
                  Partnership: "Partnership / Campus Onboarding",
                  General: "General Enquiry",
                };
                update("subject", subjects[chip]);
              }}
            >
              {chip}
            </button>
          );
        })}
      </div>

      <div className="contact-form-grid">
        <Field
          label="Full Name"
          placeholder="Adaeze Okonkwo"
          value={form.name}
          onChange={(value) => update("name", value)}
          active={focused === "name"}
          onFocus={() => setFocused("name")}
          onBlur={() => setFocused("")}
        />
        <Field
          label="Email Address"
          type="email"
          placeholder="yourname@university.edu.ng"
          value={form.email}
          onChange={(value) => update("email", value)}
          active={focused === "email"}
          onFocus={() => setFocused("email")}
          onBlur={() => setFocused("")}
        />
      </div>

      <label className={`contact-field ${focused === "subject" ? "active" : ""}`}>
        <span>Subject</span>
        <select
          value={form.subject}
          onChange={(event) => update("subject", event.target.value)}
          onFocus={() => setFocused("subject")}
          onBlur={() => setFocused("")}
        >
          {[
            "General Enquiry",
            "Account Issue",
            "Payment Problem",
            "Report a User",
            "Partnership / Campus Onboarding",
            "Press & Media",
            "Bug Report",
            "Other",
          ].map((option) => (
            <option key={option}>{option}</option>
          ))}
        </select>
      </label>

      <label className={`contact-field contact-field--message ${focused === "message" ? "active" : ""}`}>
        <span>Message</span>
        <textarea
          placeholder="Tell us what’s on your mind..."
          value={form.message}
          onChange={(event) => update("message", event.target.value)}
          onFocus={() => setFocused("message")}
          onBlur={() => setFocused("")}
        />
      </label>

      <div className="message-card__bottom">
        <small>We typically respond within 24–48 hours.</small>
        <button
          type="button"
          className={canSubmit ? "send-button ready" : "send-button"}
          disabled={!canSubmit}
          onClick={() => canSubmit && setSubmitted(true)}
        >
          Send Message <Arrow size={14} />
        </button>
      </div>
    </div>
  );
}

const faqs = [
  {
    q: "How do I report a student who scammed me?",
    a: "Email support@step-technologies.com with the student's username, a description of what happened, and screenshots from the in-app chat. We investigate all reports within 48 hours and can freeze accounts and reverse disputed escrow funds where applicable.",
  },
  {
    q: "My payment is stuck in escrow. What do I do?",
    a: "Raise a dispute directly from the job post screen in the app (tap the menu on the job). If the issue persists after 48 hours, contact us with your job ID at payments@step-technologies.com.",
  },
  {
    q: "How do I get STEP launched on my campus?",
    a: "Fill in the contact form and select 'Partnership / Campus Onboarding'. Tell us your university name and estimated student population and our team will follow up.",
  },
  {
    q: "I can't log in or forgot my password.",
    a: "Tap 'Forgot Password' on the login screen. A reset link will be sent to your registered university email. If you no longer have access to that email, contact support@step-technologies.com with your full name and university.",
  },
  {
    q: "Can I use STEP if I'm a lecturer or staff member?",
    a: "Currently STEP is exclusively for enrolled students with valid .edu.ng emails. We're exploring expanded access for campus staff. Sign up for updates via the contact form.",
  },
  {
    q: "How long do withdrawals take?",
    a: "Withdrawals are typically processed within 1 business day. If yours has taken longer, email payments@step-technologies.com with your account name and the withdrawal date.",
  },
];

function FAQItem({ item, index }) {
  const [open, setOpen] = useState(false);
  const [ref, visible] = useInView();

  return (
    <div
      ref={ref}
      className={`cool-faq ${open ? "open" : ""} ${visible ? "visible" : ""}`}
      style={{ "--delay": `${index * 45}ms` }}
    >
      <button type="button" onClick={() => setOpen((value) => !value)} aria-expanded={open}>
        <span>
          <small>0{index + 1}</small>
          {item.q}
        </span>
        <i>{open ? "−" : "+"}</i>
      </button>

      <div className={`cool-faq__answer ${open ? "expanded" : ""}`}>
        <p>{item.a}</p>
      </div>
    </div>
  );
}

function AppDownload() {
  return (
    <a
      className="app-download"
      href="https://apps.apple.com/us/app/step-hire-earn-on-campus/id6761253179"
      target="_blank"
      rel="noopener noreferrer"
    >
      <div className="app-download__orb" />
      <div className="app-download__copy">
        <small>ALREADY ON CAMPUS?</small>
        <strong>Take STEP with you.</strong>
        <span>Download the app <Arrow size={13} /></span>
      </div>
      <div className="app-download__arrow">
        <Arrow size={17} />
      </div>
    </a>
  );
}

export default function Contact() {
  const navigate = useNavigate();

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@600;700;800;900&display=swap');

        :root{
          --ink:#081C28;
          --ink2:#102E38;
          --teal:#239F9C;
          --teal2:#62CEC8;
          --mint:#E7F7F4;
          --paper:#FBFCFA;
          --cream:#FFF7E9;
          --text:#496069;
          --muted:#839197;
          --line:rgba(8,28,40,.09);
        }

        *{box-sizing:border-box}
        html{scroll-behavior:smooth;-webkit-text-size-adjust:100%}
        body{
          margin:0;
          background:#fff;
          color:var(--text);
          font-family:'DM Sans',sans-serif;
          -webkit-font-smoothing:antialiased;
          overflow-x:hidden;
        }
        a{text-decoration:none;color:inherit}
        button,input,textarea,select{font:inherit}
        button{cursor:pointer}
        ::selection{background:rgba(35,159,156,.2);color:var(--ink)}

        .contact-page{
          position:relative;
          overflow:hidden;
          background:#fff;
        }

        .contact-page::before{
          content:"";
          position:absolute;
          width:600px;height:600px;
          top:-260px;right:-260px;
          border-radius:50%;
          background:radial-gradient(circle,rgba(35,159,156,.15),transparent 68%);
          pointer-events:none;
        }

        .contact-page::after{
          content:"";
          position:absolute;
          width:500px;height:500px;
          top:980px;left:-320px;
          border-radius:50%;
          background:radial-gradient(circle,rgba(184,235,109,.09),transparent 68%);
          pointer-events:none;
        }

        .contact-wrap{
          width:min(1120px,calc(100% - 44px));
          margin:0 auto;
        }

        /* HERO */
        .contact-hero{
          position:relative;
          overflow:hidden;
          padding:145px 0 72px;
          background:
            radial-gradient(circle at 76% 35%,rgba(35,159,156,.13),transparent 30%),
            linear-gradient(145deg,#F8FFFD 0%,#EAF7F5 56%,#FBFCFA 100%);
          border-bottom:1px solid rgba(8,28,40,.06);
        }

        .contact-hero__grid{
          position:absolute;
          inset:0;
          background-image:
            linear-gradient(rgba(35,159,156,.032) 1px,transparent 1px),
            linear-gradient(90deg,rgba(35,159,156,.032) 1px,transparent 1px);
          background-size:48px 48px;
          mask-image:linear-gradient(to bottom,#000,transparent 90%);
        }

        .contact-hero__inner{
          position:relative;
          z-index:2;
          display:grid;
          grid-template-columns:1.08fr .92fr;
          gap:62px;
          align-items:end;
        }

        .contact-hero__eyebrow{
          display:inline-flex;
          align-items:center;
          gap:8px;
          color:#278681;
          font-size:8px;
          font-weight:800;
          letter-spacing:.14em;
        }

        .contact-hero__dot{
          width:7px;height:7px;
          border-radius:50%;
          background:var(--teal);
          box-shadow:0 0 0 5px rgba(35,159,156,.1);
        }

        .contact-hero h1{
          margin:19px 0 16px;
          color:var(--ink);
          font-family:'Plus Jakarta Sans',sans-serif;
          font-size:clamp(54px,6.8vw,88px);
          line-height:.91;
          letter-spacing:-.08em;
          font-weight:900;
        }

        .contact-hero h1 span{color:var(--teal)}

        .contact-hero__text{
          max-width:580px;
          margin:0;
          color:#6D7E85;
          font-size:14px;
          line-height:1.82;
        }

        .contact-hero__meta{
          display:flex;
          flex-wrap:wrap;
          gap:7px;
          margin-top:21px;
        }

        .hero-pill{
          display:inline-flex;
          align-items:center;
          gap:6px;
          padding:8px 10px;
          border:1px solid rgba(35,159,156,.12);
          border-radius:999px;
          background:rgba(255,255,255,.65);
          color:#78888D;
          font-size:7px;
          font-weight:700;
        }

        .hero-pill:first-child{color:#257D79}

        .contact-hero__aside{
          padding:0 0 5px 28px;
          border-left:1px solid rgba(35,159,156,.32);
        }

        .contact-hero__aside small{
          color:#98A4A8;
          font-size:7px;
          font-weight:800;
          letter-spacing:.14em;
        }

        .contact-hero__aside strong{
          display:block;
          max-width:340px;
          margin:10px 0 8px;
          color:var(--ink);
          font-family:'Plus Jakarta Sans',sans-serif;
          font-size:25px;
          line-height:1.04;
          letter-spacing:-.045em;
        }

        .contact-hero__aside strong span{color:var(--teal)}

        .contact-hero__aside p{
          max-width:315px;
          margin:0;
          color:#849299;
          font-size:9.5px;
          line-height:1.75;
        }

        /* ROUTES */
        .routes{
          position:relative;
          z-index:2;
          padding:64px 0 20px;
        }

        .routes__head{
          display:flex;
          align-items:end;
          justify-content:space-between;
          gap:30px;
          margin-bottom:20px;
        }

        .routes__head small{
          color:#2A8985;
          font-size:8px;
          font-weight:800;
          letter-spacing:.14em;
        }

        .routes__head h2{
          margin:8px 0 0;
          color:var(--ink);
          font-family:'Plus Jakarta Sans',sans-serif;
          font-size:34px;
          line-height:1;
          letter-spacing:-.055em;
        }

        .routes__head p{
          max-width:320px;
          margin:0;
          color:#849299;
          font-size:10px;
          line-height:1.7;
        }

        .route-list{
          border-top:1px solid var(--line);
        }

        .contact-route{
          position:relative;
          display:grid;
          grid-template-columns:50px 1fr auto;
          gap:18px;
          align-items:center;
          min-height:132px;
          border-bottom:1px solid var(--line);
          opacity:0;
          transform:translateY(18px);
          transition:
            opacity .6s ease var(--delay),
            transform .6s cubic-bezier(.2,.8,.2,1) var(--delay),
            background .22s ease,
            padding .22s ease;
        }

        .contact-route.visible{
          opacity:1;
          transform:none;
        }

        .contact-route:hover{
          padding-left:9px;
          background:linear-gradient(90deg,#F8FCFB,transparent);
        }

        .contact-route__icon{
          width:42px;height:42px;
          display:grid;place-items:center;
          border-radius:12px;
          background:#E7F7F4;
          color:#258E8A;
          font-size:16px;
        }

        .contact-route:nth-child(2) .contact-route__icon{
          background:var(--ink2);
          color:#93DDD7;
        }

        .contact-route__copy{
          display:flex;
          flex-direction:column;
          gap:4px;
        }

        .contact-route__copy small{
          color:#9BA7AB;
          font-size:7px;
          font-weight:800;
          letter-spacing:.14em;
        }

        .contact-route__copy strong{
          color:var(--ink);
          font-family:'Plus Jakarta Sans',sans-serif;
          font-size:19px;
          letter-spacing:-.03em;
        }

        .contact-route__copy>span{
          max-width:600px;
          color:#78888E;
          font-size:10px;
          line-height:1.55;
        }

        .contact-route__copy b{
          width:max-content;
          display:flex;
          align-items:center;
          gap:6px;
          margin-top:3px;
          color:#238E8A;
          font-size:8px;
          font-weight:800;
        }

        .contact-route__number{
          color:#AFBBBE;
          font-family:'Plus Jakarta Sans',sans-serif;
          font-size:8px;
          font-weight:800;
          letter-spacing:.1em;
        }

        .response-bar{
          display:flex;
          align-items:center;
          gap:14px;
          margin-top:17px;
          padding:17px 19px;
          border-radius:15px;
          background:var(--ink2);
          color:#fff;
        }

        .response-bar__dot{
          width:7px;height:7px;
          border-radius:50%;
          background:#B8EB6D;
          box-shadow:0 0 0 5px rgba(184,235,109,.09);
          flex:0 0 auto;
        }

        .response-bar__item{
          display:flex;
          flex-direction:column;
          gap:3px;
        }

        .response-bar__item small{
          color:rgba(255,255,255,.37);
          font-size:6px;
          font-weight:800;
          letter-spacing:.13em;
        }

        .response-bar__item strong{
          font-size:9px;
        }

        .response-bar__item strong span{
          color:#7ED8D3;
          font-weight:600;
        }

        .response-bar__divider{
          width:1px;height:29px;
          background:rgba(255,255,255,.12);
          margin:0 8px;
        }

        /* FORM */
        .form-section{
          position:relative;
          z-index:2;
          padding:67px 0 93px;
        }

        .form-section__head{
          margin-bottom:23px;
        }

        .form-section__head small{
          color:#2A8985;
          font-size:8px;
          font-weight:800;
          letter-spacing:.14em;
        }

        .form-section__head h2{
          margin:10px 0 8px;
          color:var(--ink);
          font-family:'Plus Jakarta Sans',sans-serif;
          font-size:40px;
          line-height:1;
          letter-spacing:-.058em;
        }

        .form-section__head p{
          margin:0;
          color:#7E8E94;
          font-size:11px;
          line-height:1.7;
        }

        .form-shell{
          display:grid;
          grid-template-columns:minmax(0,1.12fr) .68fr;
          gap:15px;
          align-items:stretch;
        }

        .message-card{
          position:relative;
          overflow:hidden;
          padding:30px;
          min-height:506px;
          border-radius:24px;
          background:#F1F8F7;
          border:1px solid rgba(35,159,156,.13);
          box-shadow:0 18px 44px rgba(8,28,40,.055);
          opacity:0;
          transform:translateY(22px);
          transition:.7s cubic-bezier(.2,.8,.2,1);
        }

        .message-card.visible{
          opacity:1;
          transform:none;
        }

        .message-card::before{
          content:"";
          position:absolute;
          width:300px;height:300px;
          right:-190px;top:-190px;
          border-radius:50%;
          border:1px solid rgba(35,159,156,.15);
        }

        .message-card::after{
          content:"";
          position:absolute;
          width:180px;height:180px;
          bottom:-120px;left:-110px;
          border-radius:50%;
          background:radial-gradient(circle,rgba(184,235,109,.12),transparent 68%);
        }

        .message-card__top{
          position:relative;
          z-index:2;
          display:flex;
          justify-content:space-between;
          gap:18px;
        }

        .message-card__top span{
          color:#799195;
          font-size:7px;
          font-weight:800;
          letter-spacing:.14em;
        }

        .message-card__top h2{
          margin:7px 0 0;
          color:var(--ink);
          font-family:'Plus Jakarta Sans',sans-serif;
          font-size:24px;
          line-height:1.05;
          letter-spacing:-.04em;
        }

        .message-card__mark{
          width:39px;height:39px;
          display:grid;place-items:center;
          border-radius:11px;
          background:var(--ink2);
          color:#88DCD6;
        }

        .message-card__intro{
          position:relative;
          z-index:2;
          max-width:520px;
          margin:13px 0 17px;
          color:#71858B;
          font-size:10.5px;
          line-height:1.7;
        }

        .subject-chips{
          position:relative;
          z-index:2;
          display:flex;
          flex-wrap:wrap;
          gap:6px;
          margin-bottom:19px;
        }

        .subject-chips button{
          padding:7px 10px;
          border:1px solid rgba(8,28,40,.09);
          border-radius:999px;
          background:#fff;
          color:#718188;
          font-size:7.5px;
          font-weight:700;
        }

        .subject-chips button.active{
          border-color:rgba(35,159,156,.17);
          background:#E2F5F2;
          color:#218985;
        }

        .contact-form-grid{
          position:relative;
          z-index:2;
          display:grid;
          grid-template-columns:1fr 1fr;
          gap:10px;
        }

        .contact-field{
          position:relative;
          z-index:2;
          display:block;
          margin-bottom:11px;
        }

        .contact-field>span{
          display:block;
          margin-bottom:6px;
          color:#50656C;
          font-size:8px;
          font-weight:800;
        }

        .contact-field input,
        .contact-field select,
        .contact-field textarea{
          width:100%;
          padding:11px 12px;
          border:1px solid rgba(8,28,40,.10);
          border-radius:10px;
          background:#fff;
          color:#29434B;
          outline:none;
          font-size:10px;
          transition:border-color .2s ease,box-shadow .2s ease;
        }

        .contact-field input::placeholder,
        .contact-field textarea::placeholder{
          color:#B4BEC1;
        }

        .contact-field textarea{
          min-height:122px;
          resize:vertical;
          line-height:1.6;
        }

        .contact-field select{cursor:pointer}

        .contact-field.active input,
        .contact-field.active textarea,
        .contact-field.active select{
          border-color:rgba(35,159,156,.52);
          box-shadow:0 0 0 3px rgba(35,159,156,.08);
        }

        .message-card__bottom{
          position:relative;
          z-index:2;
          display:flex;
          align-items:center;
          justify-content:space-between;
          gap:15px;
          margin-top:1px;
        }

        .message-card__bottom small{
          color:#9AA7AA;
          font-size:7px;
        }

        .send-button{
          display:flex;
          align-items:center;
          gap:7px;
          min-height:43px;
          padding:0 14px;
          border:0;
          border-radius:10px;
          background:#C7E4E2;
          color:#fff;
          font-size:9px;
          font-weight:800;
        }

        .send-button.ready{
          background:var(--teal);
          box-shadow:0 10px 23px rgba(35,159,156,.2);
        }

        .send-button.ready:hover{
          background:#1B817D;
          transform:translateY(-1px);
        }

        /* success */
        .message-card--success{
          display:flex;
          min-height:506px;
          align-items:center;
          justify-content:center;
          flex-direction:column;
          text-align:center;
          color:#fff;
          background:var(--ink2);
        }

        .success-ring{
          width:86px;height:86px;
          display:grid;place-items:center;
          border:1px dashed rgba(112,216,209,.5);
          border-radius:50%;
        }

        .success-ring span{
          width:56px;height:56px;
          display:grid;place-items:center;
          border-radius:50%;
          background:#DDF5F2;
          color:#1D8884;
          font-size:22px;
        }

        .message-card--success>small{
          margin-top:18px;
          color:#72D4CE;
          font-size:7px;
          font-weight:800;
          letter-spacing:.14em;
        }

        .message-card--success h3{
          margin:8px 0;
          font-family:'Plus Jakarta Sans',sans-serif;
          font-size:28px;
          letter-spacing:-.045em;
        }

        .message-card--success p{
          max-width:350px;
          margin:0;
          color:rgba(255,255,255,.54);
          font-size:10.5px;
          line-height:1.7;
        }

        .message-card--success button{
          display:flex;
          align-items:center;
          gap:6px;
          margin-top:18px;
          padding:9px 12px;
          border:1px solid rgba(255,255,255,.16);
          border-radius:10px;
          background:rgba(255,255,255,.06);
          color:#fff;
          font-size:8px;
          font-weight:800;
        }

        /* side */
        .support-side{
          display:flex;
          flex-direction:column;
          gap:12px;
        }

        .side-card{
          padding:21px;
          border-radius:21px;
          border:1px solid rgba(8,28,40,.08);
          background:#fff;
          box-shadow:0 9px 26px rgba(8,28,40,.035);
        }

        .side-card>small{
          color:#8A999D;
          font-size:7px;
          font-weight:800;
          letter-spacing:.14em;
        }

        .side-card h3{
          margin:9px 0 7px;
          color:var(--ink);
          font-family:'Plus Jakarta Sans',sans-serif;
          font-size:20px;
          line-height:1.05;
          letter-spacing:-.04em;
        }

        .side-card>p{
          margin:0;
          color:#7C8C92;
          font-size:9px;
          line-height:1.7;
        }

        .side-links{
          margin-top:15px;
          border-top:1px solid rgba(8,28,40,.08);
        }

        .side-link{
          appearance:none;
          width:100%;
          border:0;
          font:inherit;
          text-align:left;
          color:inherit;
          cursor:pointer;

          display:grid;
          grid-template-columns:28px 1fr 12px;
          align-items:center;
          gap:8px;
          padding:9px 0;
          border-bottom:1px solid rgba(8,28,40,.08);
        }

        .side-link__icon{
          width:25px;height:25px;
          display:grid;place-items:center;
          border-radius:7px;
          background:#EDF7F5;
          color:#278F8B;
          font-size:7.5px;
          font-weight:900;
        }

        .side-link>div{
          display:flex;
          flex-direction:column;
          gap:2px;
        }

        .side-link strong{font-size:8.5px;color:#2F4650}
        .side-link small{font-size:6.5px;color:#98A5A9}
        .side-link svg{color:#9CA8AC}

        .response-card{
          padding:18px 20px;
          border-radius:21px;
          background:#E9F8F5;
          border:1px solid rgba(35,159,156,.13);
        }

        .response-card>small{
          color:#27827E;
          font-size:7px;
          font-weight:800;
          letter-spacing:.13em;
        }

        .response-row{
          display:flex;
          justify-content:space-between;
          align-items:center;
          gap:10px;
          padding:9px 0;
          border-bottom:1px solid rgba(35,159,156,.10);
        }

        .response-row:last-child{border-bottom:0}
        .response-row span{color:#66777D;font-size:8.5px}
        .response-row strong{color:#9AA7AA;font-size:8px}
        .response-row strong.urgent{
          padding:5px 7px;
          border-radius:7px;
          background:rgba(35,159,156,.10);
          color:#228982;
        }

        .app-download{
          position:relative;
          overflow:hidden;
          display:flex;
          align-items:flex-end;
          justify-content:space-between;
          min-height:142px;
          padding:20px;
          border-radius:21px;
          color:#fff;
          background:linear-gradient(145deg,#249E9A,#115F60);
          box-shadow:0 15px 33px rgba(35,159,156,.18);
        }

        .app-download__orb{
          position:absolute;
          width:180px;height:180px;
          right:-85px;bottom:-100px;
          border:1px solid rgba(255,255,255,.14);
          border-radius:50%;
        }

        .app-download__copy{
          position:relative;
          z-index:2;
          display:flex;
          flex-direction:column;
          gap:5px;
        }

        .app-download__copy small{
          color:rgba(255,255,255,.56);
          font-size:6px;
          font-weight:800;
          letter-spacing:.13em;
        }

        .app-download__copy strong{
          max-width:190px;
          font-family:'Plus Jakarta Sans',sans-serif;
          font-size:19px;
          line-height:1.05;
          letter-spacing:-.04em;
        }

        .app-download__copy span{
          display:flex;
          align-items:center;
          gap:5px;
          color:#B7E8E3;
          font-size:8px;
          font-weight:800;
        }

        .app-download__arrow{
          position:relative;
          z-index:2;
          width:31px;height:31px;
          display:grid;place-items:center;
          border-radius:9px;
          background:rgba(255,255,255,.10);
          color:#fff;
        }

        /* FAQ */
        .faq-section{
          position:relative;
          z-index:2;
          padding:84px 0 107px;
          background:var(--cream);
          border-top:1px solid rgba(8,28,40,.05);
        }

        .faq-layout{
          display:grid;
          grid-template-columns:.7fr 1.3fr;
          gap:63px;
          align-items:start;
        }

        .faq-intro{
          position:sticky;
          top:92px;
        }

        .faq-intro>small{
          color:#2B8A86;
          font-size:7px;
          font-weight:800;
          letter-spacing:.14em;
        }

        .faq-intro h2{
          margin:14px 0 10px;
          color:var(--ink);
          font-family:'Plus Jakarta Sans',sans-serif;
          font-size:46px;
          line-height:.95;
          letter-spacing:-.065em;
        }

        .faq-intro h2 span{color:var(--teal)}

        .faq-intro p{
          max-width:265px;
          margin:0;
          color:#849298;
          font-size:9.5px;
          line-height:1.75;
        }

        .faq-list{
          border-top:1px solid rgba(8,28,40,.11);
        }

        .cool-faq{
          border-bottom:1px solid rgba(8,28,40,.11);
          opacity:0;
          transform:translateY(13px);
          transition:opacity .55s ease var(--delay),transform .55s cubic-bezier(.2,.8,.2,1) var(--delay);
        }

        .cool-faq.visible{opacity:1;transform:none}

        .cool-faq button{
          width:100%;
          display:flex;
          align-items:center;
          justify-content:space-between;
          gap:15px;
          padding:17px 0;
          border:0;
          background:none;
          text-align:left;
        }

        .cool-faq button>span{
          display:flex;
          align-items:flex-start;
          gap:12px;
          color:#17353F;
          font-family:'Plus Jakarta Sans',sans-serif;
          font-size:10.5px;
          font-weight:800;
          line-height:1.5;
        }

        .cool-faq button small{
          color:#2A9B97;
          font-size:7px;
          margin-top:2px;
        }

        .cool-faq button i{
          width:27px;height:27px;
          flex:0 0 auto;
          display:grid;place-items:center;
          border-radius:50%;
          background:#E8F4F2;
          color:#2A9B97;
          font-style:normal;
          font-size:15px;
          transition:.2s ease;
        }

        .cool-faq.open button i{
          background:#2A9B97;
          color:#fff;
        }

        .cool-faq__answer{
          max-height:0;
          opacity:0;
          overflow:hidden;
          transition:max-height .3s ease,opacity .2s ease;
        }

        .cool-faq__answer.expanded{
          max-height:220px;
          opacity:1;
        }

        .cool-faq__answer p{
          max-width:660px;
          margin:0;
          padding:0 0 17px 27px;
          color:#77888E;
          font-size:9.5px;
          line-height:1.8;
        }

        @media(max-width:980px){
          .contact-hero__inner{grid-template-columns:1fr;gap:24px}
          .contact-hero__aside{max-width:540px}
          .form-shell{grid-template-columns:1fr}
          .support-side{
            display:grid;
            grid-template-columns:1fr 1fr;
            align-items:start;
          }
          .side-card{grid-column:span 2}
          .app-download{grid-column:span 2}
          .faq-layout{grid-template-columns:1fr;gap:27px}
          .faq-intro{position:static}
        }

        @media(max-width:820px){
          .contact-wrap{width:min(calc(100% - 32px),1120px)}
          .contact-hero{padding:120px 0 58px}
          .contact-hero h1{font-size:clamp(48px,13.5vw,70px)}
          .routes{padding-top:52px}
          .routes__head{flex-direction:column;align-items:flex-start}
          .contact-route{
            grid-template-columns:42px 1fr;
            gap:13px;
            min-height:118px;
          }
          .contact-route__number{display:none}
          .response-bar{
            display:grid;
            grid-template-columns:auto 1fr;
            gap:11px 13px;
          }
          .response-bar__divider{display:none}
        }

        @media(max-width:620px){
          .contact-hero{padding-top:108px}
          .contact-hero h1{font-size:clamp(44px,14vw,60px)}
          .contact-hero__text{font-size:13px}
          .contact-hero__aside strong{font-size:22px}
          .routes__head h2{font-size:31px}
          .contact-route__copy strong{font-size:16px}
          .contact-route__copy>span{font-size:9px}
          .contact-route__copy b{font-size:7.5px}
          .response-bar{grid-template-columns:1fr}
          .contact-form-grid{grid-template-columns:1fr}
          .message-card{padding:23px;min-height:0}
          .message-card__mark{display:none}
          .message-card__bottom{
            flex-direction:column;
            align-items:stretch;
          }
          .send-button{justify-content:center}
          .support-side{grid-template-columns:1fr}
          .side-card,.app-download{grid-column:auto}
          .faq-section{padding:65px 0 84px}
          .faq-intro h2{font-size:40px}
          .cool-faq button>span{font-size:10px}
        }
      `}</style>

      <div className="contact-page">
        <section className="contact-hero">
          <div className="contact-hero__grid" />

          <div className="contact-wrap contact-hero__inner">
            <div>
              <div className="contact-hero__eyebrow">
                <span className="contact-hero__dot" />
                REAL PEOPLE · REAL SUPPORT
              </div>

              <h1>
                We’re here.
                <br />
                <span>Let’s talk.</span>
              </h1>

              <p className="contact-hero__text">
                Payment issue, campus partnership, or just a question.
                Reach out and a real person from the STEP team will get back to you.
              </p>

              <div className="contact-hero__meta">
                <span className="hero-pill"><MailIcon /> support@step-technologies.com</span>
                <span className="hero-pill">24–48 hr typical response</span>
              </div>
            </div>

            <div className="contact-hero__aside">
              <small>STEP / SUPPORT</small>
              <strong>
                One clear route in.
                <br />
                <span>Real help out.</span>
              </strong>
              <p>
                Choose the channel that fits your question, or send the team one
                message and we’ll route it from there.
              </p>
            </div>
          </div>
        </section>

        <section className="routes">
          <div className="contact-wrap">
            <div className="routes__head">
              <div>
                <small>GET IN TOUCH</small>
                <h2>Pick your route.</h2>
              </div>
              <p>
                Start with the team that can get you moving fastest.
              </p>
            </div>

            <div className="route-list">
              <ContactRoute
                eyebrow="01 · SUPPORT"
                title="Email Support"
                description="Account issues, payment problems, bug reports or general questions."
                href="mailto:support@step-technologies.com"
                action="support@step-technologies.com"
                icon="✉"
                index={0}
              />

              <ContactRoute
                eyebrow="02 · PARTNERSHIPS"
                title="Bring STEP to campus"
                description="Tell us your university and estimated student population and we’ll start the conversation."
                href="mailto:partnerships@step-technologies.com"
                action="partnerships@step-technologies.com"
                icon="↗"
                index={1}
              />

              <ContactRoute
                eyebrow="03 · PRESS"
                title="Press & Media"
                description="Journalists and media enquiries. We’re happy to share the STEP story."
                href="mailto:press@step-technologies.com"
                action="press@step-technologies.com"
                icon="◌"
                index={2}
              />
            </div>

            <div className="response-bar">
              <div className="response-bar__dot" />
              <div className="response-bar__item">
                <small>PAYMENT ISSUES</small>
                <strong>Under 12 hrs <span>target response</span></strong>
              </div>
              <div className="response-bar__divider" />
              <div className="response-bar__item">
                <small>ACCOUNT SUPPORT</small>
                <strong>24–48 hrs <span>typical response</span></strong>
              </div>
              <div className="response-bar__divider" />
              <div className="response-bar__item">
                <small>PARTNERSHIPS</small>
                <strong>3–5 days <span>typical response</span></strong>
              </div>
            </div>
          </div>
        </section>

        <section className="form-section">
          <div className="contact-wrap">
            <div className="form-section__head">
              <small>SEND A MESSAGE</small>
              <h2>Tell us the useful bits.</h2>
              <p>
                The more context you give us, the faster we can help.
              </p>
            </div>

            <div className="form-shell">
              <ContactForm />

              <aside className="support-side">
                <div className="side-card">
                  <small>WHILE YOU WAIT</small>
                  <h3>Quick links.</h3>
                  <p>Useful places to go while your message is on its way.</p>

                  <div className="side-links">
                    <HomeSectionLink
                      navigate={navigate}
                      section="features"
                      icon="✦"
                      title="Explore STEP"
                      description="See what you can do in the app"
                    />

                    <HomeSectionLink
                      navigate={navigate}
                      section="how"
                      icon="→"
                      title="How it works"
                      description="See how STEP fits together"
                    />

                    <HomeSectionLink
                      navigate={navigate}
                      section="community"
                      icon="◎"
                      title="STEP community"
                      description="See what students are saying"
                    />
                  </div>
                </div>

                <div className="response-card">
                  <small>RESPONSE TIMES</small>
                  <div className="response-row">
                    <span>Payment issues</span>
                    <strong className="urgent">Under 12 hrs</strong>
                  </div>
                  <div className="response-row">
                    <span>Account support</span>
                    <strong>24–48 hrs</strong>
                  </div>
                  <div className="response-row">
                    <span>General enquiries</span>
                    <strong>48 hrs</strong>
                  </div>
                  <div className="response-row">
                    <span>Partnerships</span>
                    <strong>3–5 business days</strong>
                  </div>
                </div>

                <AppDownload />
              </aside>
            </div>
          </div>
        </section>

        <section id="faq" className="faq-section">
          <div className="contact-wrap faq-layout">
            <div className="faq-intro">
              <small>FAQ / COMMON QUESTIONS</small>
              <h2>
                Before you ask,
                <br />
                <span>check here.</span>
              </h2>
              <p>
                Straight answers to the questions the STEP team gets most.
              </p>
            </div>

            <div className="faq-list">
              {faqs.map((item, index) => (
                <FAQItem key={item.q} item={item} index={index} />
              ))}
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
