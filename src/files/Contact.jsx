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
      href="https://onelink.to/wjqwz2"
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
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap');

:root{
  --teal:#2A9D9A;
  --teal-dark:#177C79;
  --mint:#EAF6F6;
  --black:#050505;
  --ink:#10262E;
  --cream:#F7F1E4;
  --white:#FFFFFF;
  --line:rgba(5,5,5,.16);
}

*{box-sizing:border-box}
html{scroll-behavior:smooth;-webkit-text-size-adjust:100%}
body{
  margin:0;
  background:var(--white);
  color:var(--ink);
  font-family:'Inter',sans-serif;
  -webkit-font-smoothing:antialiased;
  overflow-x:hidden;
}
a{color:inherit;text-decoration:none}
button,input,textarea,select{font:inherit}
button{cursor:pointer}
::selection{background:var(--teal);color:#fff}

.contact-page{position:relative;overflow:hidden;background:#fff}
.contact-page::before,.contact-page::after{display:none}
.contact-wrap{width:min(1180px,calc(100% - 48px));margin:0 auto}

/* HERO — poster first, website second */
.contact-hero{position:relative;overflow:hidden;min-height:720px;padding:150px 0 80px;background:var(--teal);color:#fff;border-bottom:2px solid var(--black)}
.contact-hero__grid{display:block;position:absolute;inset:0;background:linear-gradient(90deg,transparent 0 49.8%,rgba(255,255,255,.12) 50%,transparent 50.2%);opacity:.35}
.contact-hero__inner{position:relative;z-index:2;display:grid;grid-template-columns:1.05fr .95fr;gap:30px;align-items:center;min-height:560px}
.contact-hero__eyebrow{
  display:inline-flex;
  align-items:center;
  gap:8px;
  padding:7px 10px;
  border:1.5px solid #fff;
  background:transparent;
  color:#fff;
  font-size:7px;
  font-weight:900;
  letter-spacing:.13em;
}
.contact-hero__dot{display:block;width:7px;height:7px;background:#fff}
.contact-hero h1{margin:22px 0 18px;color:#fff;font-size:clamp(70px,8.5vw,116px);line-height:.84;letter-spacing:-.09em;font-weight:900}
.contact-hero h1 span{color:var(--black)}
.contact-hero__text{
  max-width:530px;
  margin:0;
  color:rgba(255,255,255,.9);
  font-size:12px;
  line-height:1.75;
}
.contact-hero__meta{display:flex;flex-wrap:wrap;gap:7px;margin-top:22px}
.hero-pill{display:inline-flex;align-items:center;gap:6px;padding:8px 10px;border:1.5px solid rgba(255,255,255,.55);border-radius:0;background:transparent;color:#fff;font-size:7px;font-weight:800}
.hero-pill:first-child{color:#fff}
.contact-hero__aside{position:relative;margin:0 4% 0 auto;width:min(390px,100%);padding:26px;border:2px solid var(--black);background:var(--mint);color:var(--black);transform:rotate(3deg);box-shadow:9px 9px 0 var(--black)}
.contact-hero__aside small{color:var(--teal-dark);font-size:7px;font-weight:900;letter-spacing:.14em}
.contact-hero__aside strong{
  display:block;
  max-width:350px;
  margin:12px 0 9px;
  color:var(--black);
  font-size:29px;
  line-height:.95;
  letter-spacing:-.055em;
  font-weight:900;
}
.contact-hero__aside strong span{color:var(--teal)}
.contact-hero__aside p{max-width:315px;margin:0;color:#53676F;font-size:9.5px;line-height:1.7}

/* ROUTES */
.routes{position:relative;z-index:2;padding:105px 0 90px;background:#fff;border-bottom:2px solid var(--black)}
.routes__head{display:flex;align-items:end;justify-content:space-between;gap:30px;margin-bottom:25px}
.routes__head small{color:var(--teal-dark);font-size:7px;font-weight:900;letter-spacing:.14em}
.routes__head h2{margin:12px 0 0;color:var(--black);font-size:clamp(54px,6vw,82px);line-height:.84;letter-spacing:-.085em;font-weight:900}
.routes__head p{max-width:300px;margin:0;color:#6E7F85;font-size:10px;line-height:1.7}
.route-list{border-top:2px solid var(--black)}
.contact-route{position:relative;display:grid;grid-template-columns:55px 1fr auto;gap:18px;align-items:center;min-height:150px;padding:0 10px
  border-bottom:2px solid var(--black);
  opacity:0;
  transform:translateY(18px);
  transition:opacity .6s ease var(--delay),transform .6s cubic-bezier(.2,.8,.2,1) var(--delay),background .2s ease,padding .2s ease;
}
.contact-route.visible{opacity:1;transform:none}
.contact-route:hover{background:var(--mint)}
.contact-route__icon{width:46px;height:46px;display:grid;place-items:center;border-radius:0;background:var(--black);color:#fff;border:2px solid var(--black);font-size:16px}
.contact-route:nth-child(2) .contact-route__icon{background:var(--teal);color:#fff}
.contact-route__copy{display:flex;flex-direction:column;gap:4px}
.contact-route__copy small{color:#7B8B90;font-size:7px;font-weight:900;letter-spacing:.14em}
.contact-route__copy strong{color:var(--black);font-size:22px;line-height:1;letter-spacing:-.045em;font-weight:900}
.contact-route__copy>span{max-width:620px;color:#718188;font-size:9.5px;line-height:1.6}
.contact-route__copy b{width:max-content;display:flex;align-items:center;gap:6px;margin-top:3px;color:var(--teal-dark);font-size:7.5px;font-weight:900}
.contact-route__number{color:#8A989D;font-size:8px;font-weight:900;letter-spacing:.1em}
.response-bar{
  display:flex;align-items:center;gap:14px;
  margin-top:20px;padding:17px 19px;
  border:2px solid var(--black);
  border-radius:0;
  background:var(--black);color:#fff;
}
.response-bar__dot{width:7px;height:7px;background:var(--teal);flex:0 0 auto}
.response-bar__item{display:flex;flex-direction:column;gap:3px}
.response-bar__item small{color:rgba(255,255,255,.42);font-size:6px;font-weight:900;letter-spacing:.13em}
.response-bar__item strong{font-size:9px}
.response-bar__item strong span{color:#75D7D2;font-weight:600}
.response-bar__divider{width:1px;height:29px;background:rgba(255,255,255,.18);margin:0 8px}

/* FORM */
.form-section{position:relative;z-index:2;padding:105px 0 115px;background:var(--mint);border-top:2px solid var(--black);border-bottom:2px solid var(--black)}
.form-section__head{margin-bottom:25px}
.form-section__head small{color:var(--teal-dark);font-size:7px;font-weight:900;letter-spacing:.14em}
.form-section__head h2{margin:12px 0 9px;color:var(--black);font-size:clamp(54px,6vw,82px);line-height:.84;letter-spacing:-.085em;font-weight:900}
.form-section__head p{margin:0;color:#60747B;font-size:10px;line-height:1.7}
.form-shell{display:grid;grid-template-columns:minmax(0,1.12fr) .68fr;gap:18px;align-items:stretch}
.message-card{
  position:relative;overflow:hidden;padding:30px;min-height:506px;
  border:2px solid var(--black);border-radius:0;
  background:#fff;box-shadow:7px 7px 0 var(--black);
  opacity:0;transform:translateY(22px);transition:.7s cubic-bezier(.2,.8,.2,1)
}
.message-card.visible{opacity:1;transform:none}
.message-card::before,.message-card::after{display:none}
.message-card__top{position:relative;z-index:2;display:flex;justify-content:space-between;gap:18px}
.message-card__top span{color:var(--teal-dark);font-size:7px;font-weight:900;letter-spacing:.14em}
.message-card__top h2{margin:8px 0 0;color:var(--black);font-size:27px;line-height:.95;letter-spacing:-.055em;font-weight:900}
.message-card__mark{width:39px;height:39px;display:grid;place-items:center;border-radius:0;background:var(--black);color:#fff}
.message-card__intro{position:relative;z-index:2;max-width:520px;margin:14px 0 18px;color:#63767D;font-size:10px;line-height:1.7}
.subject-chips{position:relative;z-index:2;display:flex;flex-wrap:wrap;gap:6px;margin-bottom:20px}
.subject-chips button{padding:7px 10px;border:1.5px solid var(--black);border-radius:0;background:#fff;color:var(--black);font-size:7.5px;font-weight:800}
.subject-chips button.active{border-color:var(--teal);background:var(--teal);color:#fff}
.contact-form-grid{position:relative;z-index:2;display:grid;grid-template-columns:1fr 1fr;gap:10px}
.contact-field{position:relative;z-index:2;display:block;margin-bottom:11px}
.contact-field>span{display:block;margin-bottom:6px;color:var(--black);font-size:8px;font-weight:900;letter-spacing:.02em}
.contact-field input,.contact-field select,.contact-field textarea{width:100%;padding:12px;border:1.5px solid rgba(5,5,5,.24);border-radius:0;background:#fff;color:var(--black);outline:none;font-size:10px;transition:border-color .2s ease,box-shadow .2s ease}
.contact-field input::placeholder,.contact-field textarea::placeholder{color:#A6B0B3}
.contact-field textarea{min-height:122px;resize:vertical;line-height:1.6}
.contact-field select{cursor:pointer}
.contact-field.active input,.contact-field.active textarea,.contact-field.active select{border-color:var(--teal);box-shadow:4px 4px 0 rgba(42,157,154,.18)}
.message-card__bottom{position:relative;z-index:2;display:flex;align-items:center;justify-content:space-between;gap:15px;margin-top:1px}
.message-card__bottom small{color:#8A989D;font-size:7px}
.send-button{display:flex;align-items:center;gap:7px;min-height:43px;padding:0 15px;border:2px solid var(--black);border-radius:0;background:#D7E6E4;color:#fff;font-size:9px;font-weight:900}
.send-button.ready{background:var(--black);box-shadow:5px 5px 0 var(--teal)}
.send-button.ready:hover{background:var(--teal-dark);transform:translateY(-1px)}

/* SUCCESS */
.message-card--success{display:flex;min-height:506px;align-items:center;justify-content:center;flex-direction:column;text-align:center;color:#fff;background:var(--black)}
.success-ring{width:72px;height:72px;display:grid;place-items:center;border:2px solid #fff;border-radius:0;transform:rotate(-4deg)}
.success-ring span{width:52px;height:52px;display:grid;place-items:center;background:var(--teal);color:#fff;font-size:22px}
.message-card--success>small{margin-top:18px;color:#76D7D2;font-size:7px;font-weight:900;letter-spacing:.14em}
.message-card--success h3{margin:8px 0;font-size:31px;letter-spacing:-.055em}
.message-card--success p{max-width:350px;margin:0;color:rgba(255,255,255,.58);font-size:10px;line-height:1.7}
.message-card--success button{display:flex;align-items:center;gap:6px;margin-top:18px;padding:9px 12px;border:1.5px solid #fff;border-radius:0;background:transparent;color:#fff;font-size:8px;font-weight:900}

/* SIDE */
.support-side{display:flex;flex-direction:column;gap:14px}
.side-card{padding:21px;border:2px solid var(--black);border-radius:0;background:#fff;box-shadow:6px 6px 0 var(--black)}
.side-card>small{color:var(--teal-dark);font-size:7px;font-weight:900;letter-spacing:.14em}
.side-card h3{margin:9px 0 7px;color:var(--black);font-size:25px;line-height:.95;letter-spacing:-.05em;font-weight:900}
.side-card>p{margin:0;color:#718188;font-size:9px;line-height:1.7}
.side-links{margin-top:15px;border-top:2px solid var(--black)}
.side-link{appearance:none;width:100%;border:0;font:inherit;text-align:left;color:inherit;cursor:pointer;display:grid;grid-template-columns:28px 1fr 12px;align-items:center;gap:8px;padding:10px 0;border-bottom:1.5px solid var(--line);background:transparent}
.side-link__icon{width:25px;height:25px;display:grid;place-items:center;border-radius:0;background:var(--teal);color:#fff;font-size:7.5px;font-weight:900}
.side-link>div{display:flex;flex-direction:column;gap:2px}
.side-link strong{font-size:8.5px;color:var(--black);font-weight:900}.side-link small{font-size:6.5px;color:#89979C}.side-link svg{color:var(--black)}
.response-card{padding:18px 20px;border:2px solid var(--black);border-radius:0;background:var(--cream)}
.response-card>small{color:var(--teal-dark);font-size:7px;font-weight:900;letter-spacing:.13em}
.response-row{display:flex;justify-content:space-between;align-items:center;gap:10px;padding:9px 0;border-bottom:1px solid rgba(5,5,5,.12)}
.response-row:last-child{border-bottom:0}.response-row span{color:#53666D;font-size:8.5px}.response-row strong{color:#7B898E;font-size:8px}.response-row strong.urgent{padding:5px 7px;border-radius:0;background:var(--teal);color:#fff}
.app-download{position:relative;overflow:hidden;display:flex;align-items:flex-end;justify-content:space-between;min-height:142px;padding:20px;border:2px solid var(--black);border-radius:0;color:#fff;background:var(--black);box-shadow:6px 6px 0 var(--teal)}
.app-download__orb{display:none}
.app-download__copy{position:relative;z-index:2;display:flex;flex-direction:column;gap:5px}.app-download__copy small{color:#72D4CF;font-size:6px;font-weight:900;letter-spacing:.13em}.app-download__copy strong{max-width:190px;font-size:22px;line-height:.95;letter-spacing:-.05em}.app-download__copy span{display:flex;align-items:center;gap:5px;color:#fff;font-size:8px;font-weight:900}
.app-download__arrow{position:relative;z-index:2;width:31px;height:31px;display:grid;place-items:center;border:1.5px solid #fff;border-radius:0;background:transparent;color:#fff}

/* FAQ */
.faq-section{position:relative;z-index:2;padding:105px 0 120px;background:var(--black);color:#fff;border-top:2px solid var(--black)}
.faq-layout{display:grid;grid-template-columns:.7fr 1.3fr;gap:63px;align-items:start}
.faq-intro{position:sticky;top:92px}.faq-intro>small{color:#71D3CE;font-size:7px;font-weight:900;letter-spacing:.14em}
.faq-intro h2{margin:14px 0 10px;color:#fff;font-size:clamp(54px,6vw,82px);line-height:.84;letter-spacing:-.09em;font-weight:900}.faq-intro h2 span{color:var(--teal)}
.faq-intro p{max-width:265px;margin:0;color:rgba(255,255,255,.55);font-size:9.5px;line-height:1.75}
.faq-list{border-top:2px solid rgba(255,255,255,.45)}
.cool-faq{border-bottom:1px solid rgba(255,255,255,.22);opacity:0;transform:translateY(13px);transition:opacity .55s ease var(--delay),transform .55s cubic-bezier(.2,.8,.2,1) var(--delay)}
.cool-faq.visible{opacity:1;transform:none}
.cool-faq button{width:100%;display:flex;align-items:center;justify-content:space-between;gap:15px;padding:18px 0;border:0;background:none;text-align:left}
.cool-faq button>span{display:flex;align-items:flex-start;gap:12px;color:#fff;font-size:10.5px;font-weight:900;line-height:1.5}.cool-faq button small{color:#6ED0CB;font-size:7px;margin-top:2px}
.cool-faq button i{width:27px;height:27px;flex:0 0 auto;display:grid;place-items:center;border:1px solid rgba(255,255,255,.5);border-radius:0;background:transparent;color:#fff;font-style:normal;font-size:15px;transition:.2s ease}
.cool-faq.open button i{background:var(--teal);border-color:var(--teal);color:#fff}
.cool-faq__answer{max-height:0;opacity:0;overflow:hidden;transition:max-height .3s ease,opacity .2s ease}.cool-faq__answer.expanded{max-height:220px;opacity:1}
.cool-faq__answer p{max-width:660px;margin:0;padding:0 0 18px 27px;color:rgba(255,255,255,.56);font-size:9.5px;line-height:1.8}

@media(max-width:980px){
  .contact-hero__inner{grid-template-columns:1fr;gap:40px}.contact-hero__aside{max-width:540px}
  .form-shell{grid-template-columns:1fr}.support-side{display:grid;grid-template-columns:1fr 1fr;align-items:start}.side-card{grid-column:span 2}.app-download{grid-column:span 2}.faq-layout{grid-template-columns:1fr;gap:30px}.faq-intro{position:static}
}
@media(max-width:820px){
  .contact-wrap{width:calc(100% - 32px)}
  .contact-hero{min-height:0;padding:118px 0 70px}.contact-hero h1{font-size:clamp(58px,15vw,82px)}
  .routes{padding-top:60px}.routes__head{flex-direction:column;align-items:flex-start}.contact-route{grid-template-columns:42px 1fr;gap:13px;min-height:125px}.contact-route__number{display:none}
  .response-bar{display:grid;grid-template-columns:auto 1fr;gap:11px 13px}.response-bar__divider{display:none}
}
@media(max-width:620px){
  .contact-hero{padding-top:105px}.contact-hero h1{font-size:clamp(52px,16vw,76px)}.contact-hero__text{font-size:12px}.contact-hero__aside{padding:17px}.contact-hero__aside strong{font-size:25px}
  .routes__head h2{font-size:52px}.contact-route__copy strong{font-size:18px}.contact-route__copy>span{font-size:9px}.contact-route__copy b{font-size:7px}.response-bar{grid-template-columns:1fr}
  .contact-form-grid{grid-template-columns:1fr}.message-card{padding:23px;min-height:0}.message-card__mark{display:none}.message-card__bottom{flex-direction:column;align-items:stretch}.send-button{justify-content:center}
  .support-side{grid-template-columns:1fr}.side-card,.app-download{grid-column:auto}.faq-section{padding:68px 0 88px}.faq-intro h2{font-size:52px}.cool-faq button>span{font-size:10px}
}
      `}</style>

      <div className="contact-page">
        <section className="contact-hero">
          <div className="contact-hero__grid" />

          <div className="contact-wrap contact-hero__inner">
            <div>
              <div className="contact-hero__eyebrow">
                <span className="contact-hero__dot" />
                 SUPPORT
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
