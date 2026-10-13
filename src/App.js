import { useEffect, useRef, useState } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Link,
  useLocation,
  useNavigate,
} from "react-router-dom";

import Logo from "./assets/logo.png";
import Apple from "./assets/apple.png";
import HomeShot from "./assets/IMG_6280 (1) (1).jpg";
import JobShot from "./assets/post.png";
import ProfileShot from "./assets/image0 (1).png";
import WalletShot from "./assets/image0.png";
import MessagesShot from "./assets/IMG_6289.PNG";
import Contact from "./files/Contact.jsx";
import PrivacyPolicy from "./files/PrivacyPolicy.jsx";
import TermsOfService from "./files/TermsOfService.jsx";
import ScrollToTop from "./ScrollToTop";

const APP_STORE =
  "https://apps.apple.com/us/app/step-hire-earn-on-campus/id6761253179";

const ALL_STORE =  "https://onelink.to/wjqwz2"

const GOOGLE_PLAY =
  "https://play.google.com/store/apps/details?id=com.jeffibezim.STEP";

function useIsMobile() {
  const [mobile, setMobile] = useState(false);

  useEffect(() => {
    const update = () => setMobile(window.innerWidth < 820);

    update();
    window.addEventListener("resize", update, { passive: true });

    return () => window.removeEventListener("resize", update);
  }, []);

  return mobile;
}

function useReveal() {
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
      { threshold: 0.12 }
    );

    observer.observe(node);

    return () => observer.disconnect();
  }, []);

  return [ref, visible];
}

function Arrow({ size = 18 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M4 12h15M13 5l7 7-7 7"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ExternalArrow({ size = 16 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M7 17 17 7M9 7h8v8"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function PhoneFrame({ image, className = "", label = "STEP app screen" }) {
  return (
    <div className={`poster-phone ${className}`}>
      <div className="poster-phone__speaker" />
      <img src={image} alt={label} />
    </div>
  );
}

function StoreButtons({ dark = true }) {
  return (
    <div className={`store-buttons ${dark ? "store-buttons--dark" : ""}`}>
      <a
        href={APP_STORE}
        target="_blank"
        rel="noopener noreferrer"
        className="store-button"
      >
        <img src={Apple} alt="" />
        <span>
          <small>DOWNLOAD ON THE</small>
          <strong>App Store</strong>
        </span>
      </a>

      <a
        href={GOOGLE_PLAY}
        target="_blank"
        rel="noopener noreferrer"
        className="store-button"
      >
        <span className="play-icon">▶</span>
        <span>
          <small>GET IT ON</small>
          <strong>Google Play</strong>
        </span>
      </a>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* NAV                                                                         */
/* -------------------------------------------------------------------------- */

function Nav() {
  const mobile = useIsMobile();
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
const links = [
  ["Terms of Service", "/terms"],
  ["Contact", "/contact"],
  ["Privacy Policy", "/privacy"],
];

  useEffect(() => {
    document.body.style.overflow = mobile && open ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [mobile, open]);

 const goToSection = (path) => {
  setOpen(false);
  navigate(path);
};

  const openFaq = () => {
    setOpen(false);
    navigate("/contact#faq");
  };

  return (
    <>
      <header className="poster-nav">
        <div className="poster-nav__inner">
          <Link
            to="/"
            className="poster-brand"
            onClick={() => setOpen(false)}
          >
            <img src={Logo} alt="STEP" />
          </Link>

          {!mobile ? (
            <>
              <div className="poster-nav__links">
                {links.map(([label, id]) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => goToSection(id)}
                  >
                    {label}
                  </button>
                ))}

                <button type="button" onClick={openFaq}>
                  FAQ
                </button>
              </div>

              <a
                href={ALL_STORE}
                target="_blank"
                rel="noopener noreferrer"
                className="poster-nav__download"
              >
                DOWNLOAD STEP
                <ExternalArrow size={15} />
              </a>
            </>
          ) : (
            <button
              type="button"
              className={`poster-menu ${open ? "is-open" : ""}`}
              onClick={() => setOpen((value) => !value)}
              aria-label={open ? "Close menu" : "Open menu"}
            >
              <span />
              <span />
              <span />
            </button>
          )}
        </div>
      </header>

      {mobile && (
        <div className={`poster-mobile-menu ${open ? "is-open" : ""}`}>
          <div className="poster-mobile-menu__number">MENU / 00</div>

          {links.map(([label, id], index) => (
            <button
              key={id}
              type="button"
              onClick={() => goToSection(id)}
            >
              <span>0{index + 1}</span>
              {label}
              <Arrow size={21} />
            </button>
          ))}

          <button type="button" onClick={openFaq}>
            <span>04</span>
            FAQ
            <Arrow size={21} />
          </button>

          <a
            href={ALL_STORE}
            target="_blank"
            rel="noopener noreferrer"
            className="poster-mobile-menu__cta"
          >
            DOWNLOAD STEP <ExternalArrow size={17} />
          </a>
        </div>
      )}
    </>
  );
}

/* -------------------------------------------------------------------------- */
/* HERO                                                                        */
/* -------------------------------------------------------------------------- */

function Hero() {
  return (
    <section className="poster-section poster-hero">
      <div className="poster-number"></div>

      <div className="scribble scribble-hero-one" />
      <div className="scribble scribble-hero-two" />

      <div className="poster-hero__inner">
        <div className="poster-hero__copy">
          <div className="poster-kicker">CAMPUS JOBS JUST GOT EASIER.</div>

          <h1 style={{
    letterSpacing: -5,
  }}>
            NEED
            <br />
            MONEY?
          </h1>

          <div  style={{
    letterSpacing: -5,
  }} className="hero-same">
            SAME<span>.</span>
          </div>

          <p>
            Find jobs on your campus.
            <br />
            Get hired. Get paid.
          </p>

          <a href="#features" className="poster-arrow-link">
            SEE HOW IT WORKS <Arrow size={19} />
          </a>

          <div className="hero-store">
            <StoreButtons />
          </div>
        </div>

        <div className="poster-hero__visual">
          <div className="hero-caption">
            CAMPUS ONLY.
            <br />
            OBVIOUSLY.
          </div>

          <div className="hero-phone-back">
            <PhoneFrame
              image={ProfileShot}
              label="STEP profile screen"
            />
          </div>

          <div className="hero-phone-front">
            <PhoneFrame
              image={HomeShot}
              label="STEP jobs screen"
            />
          </div>

       
        </div>
      </div>

      <div className="poster-bottom-note">
        <span>SCROLL</span>
        <span className="poster-bottom-line" />
        <span>↓</span>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* WHAT IS STEP                                                                */
/* -------------------------------------------------------------------------- */

function FeatureCards() {
  return (
    <section id="features" className="poster-section poster-intro">
      <div className="poster-number poster-number--dark"></div>

      <div className="poster-intro__top">
        <div>
          <span className="poster-small-label">SO...</span>

          <h2>
            WHAT
            <br />
            EXACTLY
            <br />
            IS <span>STEP?</span>
          </h2>
        </div>

        <div className="poster-intro__description">
          <p>
            STEP is a campus job marketplace that connects students
            who need something done with students ready to do it.
          </p>

          <div className="hand-underline" />
        </div>
      </div>

      <div className="intro-strip">
        <span>STUDENTS</span>
        <b>×</b>
        <span>SERVICES</span>
        <b>×</b>
        <span>JOBS</span>
        <b>×</b>
        <span>MONEY</span>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* POSTER JOB FLOW                                                             */
/* -------------------------------------------------------------------------- */

function How() {
  const steps = [
    {
      number: "03 / 08",
      title: "NEED A\nHAND?",
      accent: "POST IT.",
      text: "Create a job. Set your budget. Find someone on campus.",
      image: JobShot,
      className: "poster-step--mint",
    },
    {
      number: "04 / 08",
      title: "OR MAYBE...\nYOU NEED",
      accent: "THE MONEY.",
      text: "Browse jobs on your campus. Find one you can do. Apply.",
      image: HomeShot,
      className: "poster-step--black",
    },
    {
      number: "05 / 08",
      title: "YOU GOT\nTHE JOB.",
      accent: "GET IT DONE.",
      text: "Get hired. Do the job. Mark it complete.",
      image: MessagesShot,
      className: "poster-step--teal",
    },
    {
      number: "06 / 08",
      title: "JOB DONE?",
      accent: "GET PAID.",
      text: "Yeah. It's that simple.",
      image: WalletShot,
      className: "poster-step--mint poster-step--payment",
    },
  ];

  return (
    <section id="how" className="poster-flow">
      {steps.map((step, index) => (
        <PosterStep key={step.number} step={step} index={index} />
      ))}
    </section>
  );
}

function PosterStep({ step, index }) {
  const [ref, visible] = useReveal();

  return (
    <article
      ref={ref}
      className={`poster-step ${step.className} ${
        visible ? "is-visible" : ""
      }`}
    >
    

      <div className="poster-step__content">
        <div className="poster-step__copy">
          <span className="poster-small-label">
            {index === 0
              ? "FOR THE PEOPLE WHO NEED HELP."
              : index === 1
              ? "FOR THE PEOPLE WHO NEED MONEY."
              : index === 2
              ? "FOR THE PEOPLE WHO GOT THE JOB."
              : "FOR THE PEOPLE WHO DID THE JOB."}
          </span>

          <h2 style={{
    letterSpacing: -5,
  }}>
            {step.title.split("\n").map((line, i) => (
              <span key={i}>
                {line}
                <br />
              </span>
            ))}
          </h2>

          <div className="poster-step__accent">{step.accent}</div>

          <p >{step.text}</p>

          {index === 0 && (
            <a href="#community" className="poster-outline-button">
              POST A JOB <Arrow size={18} />
            </a>
          )}

          {index === 1 && (
            <a href="#features" className="poster-outline-button">
              FIND A JOB <Arrow size={18} />
            </a>
          )}

          {index === 2 && (
            <a href="#community" className="poster-outline-button">
              GET STARTED <Arrow size={18} />
            </a>
          )}

          {index === 3 && (
            <a href={APP_STORE} className="poster-outline-button">
              GET STEP <ExternalArrow size={17} />
            </a>
          )}
        </div>

      
          <PhoneFrame
            image={step.image}
            label={`STEP ${step.title.replace("\n", " ")}`}
          />

        
       
      </div>
    </article>
  );
}

/* -------------------------------------------------------------------------- */
/* WHY STEP                                                                    */
/* -------------------------------------------------------------------------- */

function FutureSection() {
  return (
    <section className="poster-section poster-why">
      <div className="poster-number"></div>

      <div className="poster-why__heading">
        <span className="poster-small-label">WHY STEP?</span>

        <h2  style={{
    letterSpacing: -9,
  }}>
          CAMPUS.
          <br />
          SERVICES.
          <br />
          <span>MONEY.</span>
        </h2>

        <p>
          Everything happens in one place.
          <br />
          Right where you are.
        </p>
      </div>

      <div className="poster-why__grid">
        <div className="why-word">
          <span>01</span>
          <strong>CAMPUS</strong>
          <small>Jobs around you.</small>
        </div>

        <div className="why-word why-word--black">
          <span>02</span>
          <strong>SERVICES</strong>
          <small>Work you can actually do.</small>
        </div>

        <div className="why-word">
          <span>03</span>
          <strong>PEOPLE</strong>
          <small>Students helping students.</small>
        </div>

        <div className="why-word why-word--black">
          <span>04</span>
          <strong>PAY</strong>
          <small>Do the job. Get paid.</small>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* COMMUNITY                                                                   */
/* -------------------------------------------------------------------------- */

function WhyStep() {
  return (
    <section className="poster-section poster-community-intro">
      <div className="poster-number poster-number--dark">
        COMMUNITY / 08
      </div>

      <div className="community-intro__copy">
        <span className="poster-small-label">NO BIG SPEECH.</span>

        <h2  style={{
    letterSpacing: -9,
  }}>
          JUST
          <br />
          <span>FOR</span>
          <br />
          YOU.
        </h2>

        <p>
          Students finding work.
          <br />
          Students getting things done.
          <br />
          Students getting paid.
        </p>
      </div>

      <div className="community-statement">
        <span>STEP IS FOR</span>
        <strong>STUDENTS.</strong>
      </div>
    </section>
  );
}

function Community() {
  const testimonials = [
    {
      quote:
        "STEP has made it so easy to find jobs around campus. I've met great people, earned good money and built my confidence.",
      name: "Bimbo",
      school: "Covenant University",
    },
    {
      quote:
        "I posted what I needed and found someone quickly. The whole process felt surprisingly simple.",
      name: "David",
      school: "University of Ibadan",
    },
    {
      quote:
        "I love that I can work, earn and still focus on my studies. STEP fits around my life.",
      name: "Sandra",
      school: "Pan-Atlantic University",
    },
  ];

  const [active, setActive] = useState(0);

  return (
    <section id="community" className="poster-testimonials">
      <div className="poster-testimonials__inner">
        <div className="testimonial-number">
          08 / 08
        </div>

        <div className="testimonial-quote-mark">“</div>

        <blockquote>{testimonials[active].quote}</blockquote>

        <div className="testimonial-person">
          <strong>{testimonials[active].name}</strong>
          <span>{testimonials[active].school}</span>
        </div>

        <div className="testimonial-controls">
          <button
            type="button"
            onClick={() =>
              setActive(
                (active - 1 + testimonials.length) %
                  testimonials.length
              )
            }
          >
            ←
          </button>

          <span>
            0{active + 1} / 0{testimonials.length}
          </span>

          <button
            type="button"
            onClick={() =>
              setActive((active + 1) % testimonials.length)
            }
          >
            →
          </button>
        </div>

       
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* CTA                                                                         */
/* -------------------------------------------------------------------------- */

function CTA() {
  return (
    <section className="poster-final">
      <div className="poster-final__number">STEP / 2026</div>

      <div className="poster-final__logo">
        <img src={Logo} alt="STEP" />
      </div>

    <h2
  style={{
    letterSpacing: -2,
  }}
>
  POST
  <br />
  
  APPLY
  <br />
  GET HIRED
  <br />
  <span>GET PAID</span>
</h2>

      <p>
        Your campus job marketplace.
        <br />
        Find jobs. Get hired. Get it done.
      </p>

      <StoreButtons />

      <a
        href={ALL_STORE}
        target="_blank"
        rel="noopener noreferrer"
        className="final-download"
      >
        DOWNLOAD STEP
        <Arrow size={22} />
      </a>

    
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* FOOTER                                                                      */
/* -------------------------------------------------------------------------- */

function Footer() {
  return (
    <footer className="poster-footer">
      <div className="poster-footer__top">
        <Link to="/" className="poster-footer__brand">
          <img src={Logo} alt="STEP" />
        </Link>
<div className="poster-footer__links">
  <a
    href="https://x.com/thestepapp"
    target="_blank"
    rel="noopener noreferrer"
    aria-label="X"
  >
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817-5.963 6.817H1.684l7.73-8.835L1.254 2.25H8.08l4.713 6.231 5.45-6.231Zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77Z" />
    </svg>
  </a>

  <a
    href="https://instagram.com/thestepapp"
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Instagram"
  >
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  </a>

  <a
    href="https://linkedin.com/company/s-t-e-p-tech-nologies"
    target="_blank"
    rel="noopener noreferrer"
    aria-label="LinkedIn"
  >
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5.2 3.5A2.2 2.2 0 1 1 5.2 7.9 2.2 2.2 0 0 1 5.2 3.5ZM3.5 9h3.4v11.5H3.5V9Zm5.5 0h3.3v1.6h.05c.46-.88 1.58-1.8 3.25-1.8 3.48 0 4.12 2.29 4.12 5.27v6.43h-3.4v-5.7c0-1.36-.02-3.1-1.89-3.1-1.9 0-2.19 1.48-2.19 3v5.8H9V9Z" />
    </svg>
  </a>
</div>
      </div>

      <div className="poster-footer__bottom">
        <span>STUDENT TALENT EMPLOYMENT PLATFORM</span>
        <span>© 2026 S.T.E.P. TECHNOLOGIES</span>
        <span>GET IT DONE. GET PAID.</span>
      </div>
    </footer>
  );
}

/* -------------------------------------------------------------------------- */
/* HOME                                                                        */
/* -------------------------------------------------------------------------- */

function Home() {
  const location = useLocation();

  useEffect(() => {
    const id = location.hash.replace(/^#/, "");
    if (!id) return;

    const timer = window.setTimeout(() => {
      const node = document.getElementById(id);

      if (node) {
        node.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }
    }, 100);

    return () => window.clearTimeout(timer);
  }, [location.hash]);

  return (
    <>
      <Hero />
      <FeatureCards />
      <How />
      <FutureSection />
      <WhyStep />
      <Community />
      <CTA />
    </>
  );
}

/* -------------------------------------------------------------------------- */
/* POSTER CSS                                                                  */
/* -------------------------------------------------------------------------- */

const css = `
@import url(
  'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap'
);

:root {
  --teal: #2A9D9A;
  --mint: #EAF6F6;
  --black: #050505;
  --white: #FFFFFF;
  --paper: #F5FBFB;
  --line: rgba(0,0,0,.18);
}

* {
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
}

body {
  margin: 0;
  background: var(--mint);
  color: var(--black);
  font-family: "Inter", sans-serif;
  -webkit-font-smoothing: antialiased;
  overflow-x: hidden;
}

body,
button,
a {
  cursor: default;
}

a,
button {
  -webkit-tap-highlight-color: transparent;
}


.poster-footer__links {
  display: flex;
  align-items: center;
  gap: 24px;
}

.poster-footer__links a {
  width: 24px;
  height: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #2A9D9A;
  text-decoration: none;
}

.poster-footer__links svg {
  width: 21px;
  height: 21px;
}

/* X */
.poster-footer__links a:nth-child(1) svg {
  fill: #FFFFFF;
  stroke: none;
}

/* Instagram */
.poster-footer__links a:nth-child(2) svg {
  fill: none;
  stroke: #FFFFFF;
  stroke-width: 2;
}

/* LinkedIn */
.poster-footer__links a:nth-child(3) svg {
  fill: #FFFFFF;
  stroke: none;
}

.poster-footer__links a:hover {
  opacity: 0.7;
}
a {
  color: inherit;
  text-decoration: none;
}

button {
  font: inherit;
}

img {
  display: block;
  max-width: 100%;
}

/* -------------------------------------------------------------------------- */
/* NAV                                                                         */
/* -------------------------------------------------------------------------- */

.poster-nav {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 100;
  padding: 18px 24px;
  pointer-events: none;
}

.poster-nav__inner {
  width: min(100%, 1500px);
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  pointer-events: auto;
}

.poster-brand {
  width: 72px;
}

.poster-brand img {
  width: 72px;
  height: 72px;
  object-fit: contain;
}

.poster-nav__links {
  display: flex;
  align-items: center;
  gap: 34px;
  margin-left: auto;
  margin-right: 34px;
}

.poster-nav__links button {
  border: 0;
  background: transparent;
  padding: 4px 0;
  color: var(--black);
  font-size: 11px;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: .08em;
  cursor: pointer;
}

.poster-nav__links button:hover {
  color: var(--gray);
}

.poster-nav__download {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 12px 16px;
  background: var(--black);
  color: white;
  font-size: 10px;
  font-weight: 900;
  letter-spacing: .08em;
}

.poster-menu {
  width: 50px;
  height: 50px;
  border: 2px solid var(--black);
  background: var(--mint);
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 5px;
}

.poster-menu span {
  width: 21px;
  height: 2px;
  background: var(--black);
  transition: .25s ease;
}

.poster-menu.is-open span:nth-child(1) {
  transform: translateY(7px) rotate(45deg);
}

.poster-menu.is-open span:nth-child(2) {
  opacity: 0;
}

.poster-menu.is-open span:nth-child(3) {
  transform: translateY(-7px) rotate(-45deg);
}

.poster-mobile-menu {
  position: fixed;
  inset: 0;
  z-index: 90;
  
  background: var(--teal);
  padding: 110px 24px 30px;
  transform: translateY(-100%);
  transition: transform .35s cubic-bezier(.77,0,.18,1);
}

.poster-mobile-menu.is-open {
  transform: translateY(0);
}

.poster-mobile-menu__number {
  font-size: 10px;
  font-weight: 900;
  letter-spacing: .15em;
  margin-bottom: 28px;
}

.poster-mobile-menu button {
 color: #000;
  width: 100%;
  border: 0;
  border-bottom: 2px solid rgba(0,0,0,.2);
  background: transparent;
  display: grid;
  grid-template-columns: 38px 1fr auto;
  align-items: center;
  gap: 12px;
  padding: 18px 0;
  font-size: 31px;
  font-weight: 900;
  letter-spacing: -.06em;
  text-align: left;
}

.poster-mobile-menu button span {
  font-size: 9px;
  letter-spacing: .1em;
}

.poster-mobile-menu__cta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: 28px;
  padding: 17px 18px;
  background: var(--black);
  color: white;
  font-size: 11px;
  font-weight: 900;
  letter-spacing: .08em;
}

/* -------------------------------------------------------------------------- */
/* GENERAL                                                                     */
/* -------------------------------------------------------------------------- */

.poster-section {
  position: relative;
  overflow: hidden;
}

.poster-number {
  position: absolute;
  top: 30px;
  right: 32px;
  z-index: 10;
  font-size: 9px;
  font-weight: 900;
  letter-spacing: .12em;
}

.poster-number--dark {
  color: var(--black);
}

.poster-small-label {
  display: inline-block;
  font-size: 10px;
  line-height: 1;
  font-weight: 900;
  letter-spacing: .12em;
  text-transform: uppercase;
}

.scribble {
  position: absolute;
  pointer-events: none;
}

.hand-underline {
  width: 140px;
  height: 14px;
  margin-top: 18px;
  border-bottom: 3px solid var(--teal);
  border-radius: 50%;
  transform: rotate(-3deg);
}

/* -------------------------------------------------------------------------- */
/* HERO                                                                        */
/* -------------------------------------------------------------------------- */

.poster-hero {
  min-height: 100svh;
  background: var(--teal);
  display: flex;
  align-items: center;
}

.poster-hero__inner {
  width: min(1500px, calc(100% - 64px));
  margin: 0 auto;
  min-height: 100svh;
  display: grid;
  grid-template-columns: 48% 52%;
  align-items: center;
  padding-top: 70px;
}

.poster-hero__copy {
  position: relative;
  z-index: 5;
}

.poster-kicker {
  font-size: 11px;
  font-weight: 900;
  letter-spacing: .13em;
  margin-bottom: 16px;
}

.poster-hero h1 {
  margin: 0;
  font-size: clamp(90px, 12vw, 190px);
  line-height: .78;
  letter-spacing: -.095em;
  font-weight: 900;
}

.hero-same {
  position: relative;
  width: max-content;
  margin-top: 22px;
  padding: 3px 15px 3px 0;
  font-size: clamp(60px, 7vw, 110px);
  font-weight: 900;
  line-height: .8;
  letter-spacing: -.09em;
}

.hero-same span {
  color: var(--black);
}

.hero-same::after {
  content: "";
  position: absolute;
  left: -10px;
  right: -18px;
  bottom: -10px;
  height: 25px;
  border-bottom: 5px solid var(--white);
  border-radius: 50%;
  transform: rotate(-3deg);
}

.poster-hero__copy > p {
  margin: 38px 0 0;
  font-size: 17px;
  line-height: 1.4;
  font-weight: 600;
}

.poster-arrow-link {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  margin-top: 27px;
  font-size: 11px;
  font-weight: 900;
  letter-spacing: .08em;
  border-bottom: 2px solid var(--black);
  padding-bottom: 7px;
}

.hero-store {
  margin-top: 27px;
}

.store-buttons {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.store-button {
  min-width: 155px;
  min-height: 48px;
  display: flex;
  align-items: center;
  gap: 9px;
  padding: 7px 13px;
  background: var(--black);
  color: white;
  border: 1px solid var(--black);
}

.store-button img {
  width: 21px;
  height: 21px;
  object-fit: contain;
}

.store-button small {
  display: block;
  font-size: 6px;
  line-height: 1;
  opacity: .7;
  letter-spacing: .05em;
}

.store-button strong {
  display: block;
  margin-top: 3px;
  font-size: 12px;
  line-height: 1;
  font-weight: 800;
}

.play-icon {
  width: 22px;
  height: 22px;
  display: grid;
  place-items: center;
  font-size: 8px;
  border: 1px solid white;
}

.poster-hero__visual {
  position: relative;
  min-height: 690px;
}

.poster-phone {
  position: relative;
  width: 285px;
  padding: 7px;
  background: var(--black);
  border: 2px solid var(--black);
  border-radius: 35px;
}

.poster-phone img {
  width: 100%;
  aspect-ratio: 9 / 18.5;
  object-fit: cover;
  border-radius: 27px;
  background: white;
}

.poster-phone__speaker {
  position: absolute;
  z-index: 4;
  top: 13px;
  left: 50%;
  transform: translateX(-50%);
  width: 72px;
  height: 17px;
  border-radius: 0 0 10px 10px;
  background: var(--black);
}

.hero-phone-back {
  position: absolute;
  left: 8%;
  top: 105px;
  transform: rotate(-8deg) scale(.83);
  opacity: .95;
}

.hero-phone-front {
  position: absolute;
  right: 8%;
  top: 35px;
  z-index: 3;
  transform: rotate(7deg);
}

.hero-caption {
  position: absolute;
  z-index: 8;
  left: 2%;
  bottom: 120px;
  padding: 9px 13px;
  background: var(--white);
  font-size: 10px;
  line-height: 1.1;
  border: 2px solid #000;
  font-weight: 900;
  transform: rotate(-5deg);
}

.hero-handdrawn-circle {
  position: absolute;
  z-index: 1;
  width: 470px;
  height: 470px;
  right: 3%;
  top: 90px;
  border: 3px solid var(--black);
  border-radius: 47% 53% 48% 52%;
  transform: rotate(13deg);
}

.hero-spark {
  position: absolute;
  z-index: 8;
  font-size: 35px;
  font-weight: 900;
}

.hero-spark-one {
  right: 3%;
  top: 60px;
}

.hero-spark-two {
  left: 1%;
  top: 80px;
  font-size: 23px;
}

.poster-bottom-note {
  position: absolute;
  left: 32px;
  bottom: 25px;
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 8px;
  font-weight: 900;
  letter-spacing: .12em;
}

.poster-bottom-line {
  width: 40px;
  height: 2px;
  background: var(--black);
}

/* -------------------------------------------------------------------------- */
/* INTRO                                                                       */
/* -------------------------------------------------------------------------- */

.poster-intro {
  min-height: 760px;
  background: var(--mint);
  padding: 130px 7vw 80px;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.poster-intro__top {
  width: min(1250px, 100%);
  margin: auto;
  display: grid;
  grid-template-columns: 1.15fr .85fr;
  gap: 70px;
  align-items: end;
}

.poster-intro h2 {
  margin: 20px 0 0;
  font-size: clamp(75px, 10vw, 155px);
  line-height: .79;
  letter-spacing: -.095em;
  font-weight: 900;
}

.poster-intro h2 span {
  color: var(--teal);
}

.poster-intro__description {
  max-width: 400px;
  padding-bottom: 18px;
}

.poster-intro__description p {
  margin: 0;
  font-size: 21px;
  line-height: 1.35;
  font-weight: 500;
}

.intro-strip {
  width: min(1250px, 100%);
  margin: 95px auto 0;
  padding: 19px 0;
  border-top: 2px solid var(--black);
  border-bottom: 2px solid var(--black);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  font-size: 11px;
  font-weight: 900;
  letter-spacing: .12em;
}

.intro-strip b {
  font-size: 18px;
}

/* -------------------------------------------------------------------------- */
/* STEPS                                                                       */
/* -------------------------------------------------------------------------- */

.poster-step {
  position: relative;
  min-height: 820px;
  padding: 120px 7vw 80px;
  overflow: hidden;
  opacity: 0;
  transform: translateY(35px);
  transition: opacity .7s ease, transform .7s ease;
}

.poster-step.is-visible {
  opacity: 1;
  transform: none;
}

.poster-step--mint {
  background: var(--mint);
  color: var(--black);
}

.poster-step--black {
  background: var(--black);
  color: white;
}

.poster-step--teal {
  background: var(--teal);
  color: var(--black);
}

.poster-step--payment {
  background: var(--mint);
}

.poster-step__content {
  width: min(1400px, 100%);
  min-height: 620px;
  margin: auto;
  display: grid;
  grid-template-columns: 52% 48%;
  align-items: center;
}

.poster-step__copy {
  position: relative;
  z-index: 5;
}

.poster-step__copy .poster-small-label {
  opacity: .7;
}

.poster-step h2 {
  margin: 28px 0 0;
  font-size: clamp(80px, 10vw, 160px);
  line-height: .77;
  letter-spacing: -.095em;
  font-weight: 900;
}

.poster-step__accent {
  width: max-content;
  margin-top: 23px;
  font-size: clamp(45px, 5.5vw, 85px);
  line-height: .82;
  font-weight: 900;
  letter-spacing: -.08em;
  color: var(--teal);
}

.poster-step--black .poster-step__accent {
  color: var(--mint);
}

.poster-step--teal .poster-step__accent {
  color: white;
}

.poster-step__copy p {
  max-width: 380px;
  margin: 28px 0 0;
  font-size: 16px;
  line-height: 1.5;
  font-weight: 500;
}

.poster-outline-button {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  margin-top: 25px;
  padding: 13px 17px;
  border: 2px solid currentColor;
  font-size: 10px;
  font-weight: 900;
  letter-spacing: .08em;
}

.poster-step__visual {
  position: relative;
  min-height: 610px;
  display: flex;
  justify-content: center;
  align-items: center;
}

.poster-step__visual .poster-phone {
  width: 290px;
  position: relative;
  z-index: 3;
  transform: rotate(7deg);
}

.poster-step:nth-child(even) .poster-step__visual .poster-phone {
  transform: rotate(-7deg);
}

.poster-step__scribble {
  position: absolute;
  z-index: 5;
  top: 13%;
  right: 0;
  padding: 5px 12px;
  border: 3px solid currentColor;
  border-radius: 50%;
  font-size: 19px;
  font-weight: 900;
  transform: rotate(-7deg);
}

.poster-step__mark {
  position: absolute;
  z-index: 6;
  bottom: 10%;
  left: 8%;
  font-size: 70px;
  font-weight: 900;
  line-height: 1;
}

.poster-step--black .poster-step__visual::before,
.poster-step--teal .poster-step__visual::before {
  content: "";
  position: absolute;
  width: 420px;
  height: 420px;
  border: 3px solid currentColor;
  border-radius: 48% 52% 51% 49%;
  transform: rotate(17deg);
}

.poster-step--mint:nth-child(1) .poster-step__visual::after {
  content: "";
  position: absolute;
  width: 240px;
  height: 3px;
  background: var(--teal);
  right: 0;
  bottom: 20%;
  transform: rotate(-19deg);
}

/* -------------------------------------------------------------------------- */
/* WHY                                                                         */
/* -------------------------------------------------------------------------- */

.poster-why {
  background: var(--black);
  color: white;
  min-height: 950px;
  padding: 140px 7vw 100px;
}

.poster-why__heading {
  width: min(1300px, 100%);
  margin: 0 auto;
}

.poster-why__heading h2 {
  margin: 23px 0 25px;
  font-size: clamp(90px, 13vw, 200px);
  line-height: .73;
  letter-spacing: -.1em;
  font-weight: 900;
}

.poster-why__heading h2 span {
  color: var(--teal);
}

.poster-why__heading p {
  margin: 0;
  font-size: 18px;
  line-height: 1.45;
}

.poster-why__grid {
  width: min(1300px, 100%);
  margin: 100px auto 0;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  border-top: 2px solid white;
  border-bottom: 2px solid white;
}

.why-word {
  min-height: 190px;
  padding: 22px;
  border-right: 2px solid white;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.why-word:last-child {
  border-right: 0;
}

.why-word span {
  font-size: 9px;
  font-weight: 900;
}

.why-word strong {
  font-size: clamp(29px, 3vw, 48px);
  line-height: .9;
  letter-spacing: -.07em;
}

.why-word small {
  font-size: 9px;
  opacity: .65;
}

.why-word--black {
  background: var(--teal);
  color: var(--black);
}

/* -------------------------------------------------------------------------- */
/* COMMUNITY INTRO                                                             */
/* -------------------------------------------------------------------------- */

.poster-community-intro {
  min-height: 760px;
  background: var(--mint);
  padding: 140px 7vw 90px;
  display: grid;
  grid-template-columns: 1fr 1fr;
  align-items: center;
}

.community-intro__copy {
  width: min(700px, 100%);
  margin-left: auto;
}

.community-intro__copy h2 {
  margin: 22px 0;
  font-size: clamp(85px, 12vw, 175px);
  line-height: .72;
  letter-spacing: -.1em;
  font-weight: 900;
}

.community-intro__copy h2 span {
  color: var(--teal);
}

.community-intro__copy p {
  margin: 30px 0 0;
  font-size: 18px;
  line-height: 1.45;
}

.community-statement {
  width: min(550px, 100%);
  margin-left: auto;
  padding: 55px 40px;
  border: 3px solid var(--black);
  transform: rotate(-3deg);
}

.community-statement span {
  display: block;
  font-size: 10px;
  font-weight: 900;
  letter-spacing: .15em;
}

.community-statement strong {
  display: block;
  margin-top: 8px;
  font-size: clamp(42px, 5vw, 72px);
  line-height: .85;
  letter-spacing: -.08em;
}

/* -------------------------------------------------------------------------- */
/* TESTIMONIALS                                                                */
/* -------------------------------------------------------------------------- */

.poster-testimonials {
  min-height: 800px;
  background: var(--teal);
  color: var(--black);
  padding: 130px 7vw 100px;
}

.poster-testimonials__inner {
  position: relative;
  width: min(1200px, 100%);
  min-height: 560px;
  margin: auto;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.testimonial-number {
  position: absolute;
  top: 0;
  right: 0;
  font-size: 9px;
  font-weight: 900;
  letter-spacing: .12em;
}

.testimonial-quote-mark {
  font-family: Georgia, serif;
  font-size: 120px;
  line-height: .5;
}

.poster-testimonials blockquote {
  max-width: 1100px;
  margin: 25px 0;
  font-size: clamp(38px, 5vw, 72px);
  line-height: .95;
  letter-spacing: -.06em;
  font-weight: 900;
}

.testimonial-person {
  display: flex;
  flex-direction: column;
  gap: 5px;
  margin-top: 20px;
}

.testimonial-person strong {
  font-size: 12px;
  font-weight: 900;
  text-transform: uppercase;
}

.testimonial-person span {
  font-size: 10px;
  opacity: .7;
}

.testimonial-controls {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-top: 45px;
}

.testimonial-controls button {
  width: 43px;
  height: 43px;
  border: 2px solid var(--black);
  background: transparent;
  font-size: 17px;
  cursor: pointer;
}

.testimonial-controls span {
  font-size: 9px;
  font-weight: 900;
}

.testimonial-scribble {
  position: absolute;
  right: 3%;
  bottom: 8%;
  padding: 8px 16px;
  border: 3px solid var(--black);
  border-radius: 50%;
  font-size: 18px;
  font-weight: 900;
  transform: rotate(8deg);
}

/* -------------------------------------------------------------------------- */
/* FINAL                                                                       */
/* -------------------------------------------------------------------------- */

.poster-final {
  position: relative;
  min-height: 900px;
  background: var(--mint);
  padding: 100px 7vw;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  overflow: hidden;
}

.poster-final__number {
  position: absolute;
  top: 30px;
  right: 32px;
  font-size: 9px;
  font-weight: 900;
  letter-spacing: .12em;
}

.poster-final__logo img {
  width: 86px;
  height: 86px;
  object-fit: contain;
  margin-bottom: 35px;
}

.poster-final h2 {
  margin: 0;
  font-size: clamp(75px, 11vw, 170px);
  line-height: .72;
  letter-spacing: -.1em;
  font-weight: 900;
}

.poster-final h2 span {
  color: var(--teal);
}

.poster-final > p {
  margin: 42px 0 0;
  font-size: 17px;
  line-height: 1.45;
}

.poster-final .store-buttons {
  margin-top: 28px;
  justify-content: center;
}

.final-download {
  display: inline-flex;
  align-items: center;
  gap: 13px;
  margin-top: 30px;
  padding: 16px 22px;
  background: var(--black);
  color: white;
  font-size: 11px;
  font-weight: 900;
  letter-spacing: .1em;
}

.final-scribble {
  position: absolute;
  right: 8%;
  bottom: 12%;
  padding: 9px 18px;
  border: 3px solid var(--black);
  border-radius: 50%;
  font-size: 16px;
  font-weight: 900;
  transform: rotate(-8deg);
}

/* -------------------------------------------------------------------------- */
/* FOOTER                                                                      */
/* -------------------------------------------------------------------------- */

.poster-footer {
  background: var(--black);
  color: white;
  padding: 42px 32px 25px;
}

.poster-footer__top {
  width: min(1500px, 100%);
  margin: auto;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-bottom: 35px;
  border-bottom: 1px solid rgba(255,255,255,.25);
}

.poster-footer__brand img {
  width: 65px;
  filter: none;
}

.poster-footer__links {
  display: flex;
  gap: 25px;
}

.poster-footer__links a {
  font-size: 9px;
  font-weight: 800;
  letter-spacing: .08em;
  text-transform: uppercase;
}

.poster-footer__bottom {
  width: min(1500px, 100%);
  margin: 20px auto 0;
  display: flex;
  justify-content: space-between;
  gap: 20px;
  font-size: 7px;
  font-weight: 800;
  letter-spacing: .12em;
  opacity: .55;
}

/* -------------------------------------------------------------------------- */
/* RESPONSIVE                                                                  */
/* -------------------------------------------------------------------------- */

@media (max-width: 1100px) {
  .poster-hero__inner {
    grid-template-columns: 1fr 1fr;
  }

  .poster-hero h1 {
    font-size: clamp(75px, 11vw, 135px);
  }

  .poster-phone {
    width: 245px;
  }

  .hero-handdrawn-circle {
    width: 390px;
    height: 390px;
  }

  .poster-step__content {
    grid-template-columns: 1fr 1fr;
  }

  .poster-step h2 {
    font-size: clamp(68px, 9vw, 115px);
  }

  .poster-step__accent {
    font-size: clamp(38px, 5vw, 65px);
  }
}

@media (max-width: 820px) {
  .poster-nav {
    padding: 12px 16px;
  }

  .poster-brand,
  .poster-brand img {
    width: 60px;
    height: 60px;
  }

  .poster-number {
    top: 24px;
    right: 20px;
  }

  .poster-hero {
    min-height: auto;
  }

  .poster-hero__inner {
    width: calc(100% - 36px);
    min-height: auto;
    grid-template-columns: 1fr;
    padding: 115px 0 70px;
  }

  .poster-hero__copy {
    text-align: left;
  }

  .poster-hero h1 {
    font-size: clamp(74px, 21vw, 120px);
  }

  .hero-same {
    font-size: clamp(58px, 16vw, 90px);
  }

  .poster-hero__copy > p {
    font-size: 15px;
  }

  .hero-store .store-buttons {
    flex-direction: row;
  }

  .store-button {
    min-width: 145px;
  }

  .poster-hero__visual {
    min-height: 500px;
    margin-top: 30px;
  }

  .hero-phone-front {
    right: 7%;
    top: 0;
  }

  .hero-phone-back {
    left: 5%;
    top: 60px;
  }

  .poster-phone {
    width: 220px;
  }

  .hero-handdrawn-circle {
    width: 350px;
    height: 350px;
    right: 4%;
    top: 45px;
  }

  .hero-caption {
    left: 1%;
    bottom: 55px;
  }

  .poster-intro {
    min-height: auto;
    padding: 110px 25px 70px;
  }

  .poster-intro__top {
    grid-template-columns: 1fr;
    gap: 50px;
  }

  .poster-intro h2 {
    font-size: clamp(68px, 19vw, 105px);
  }

  .poster-intro__description p {
    font-size: 18px;
  }

  .intro-strip {
    margin-top: 70px;
    flex-wrap: wrap;
    justify-content: flex-start;
  }

  .poster-step {
    min-height: auto;
    padding: 100px 25px 70px;
  }

  .poster-step__content {
    grid-template-columns: 1fr;
    min-height: auto;
  }

  .poster-step__copy {
    text-align: left;
  }

  .poster-step h2 {
    font-size: clamp(70px, 19vw, 105px);
  }

  .poster-step__accent {
    font-size: clamp(43px, 12vw, 70px);
  }

  .poster-step__visual {
    min-height: 470px;
    margin-top: 30px;
  }

  .poster-step__visual .poster-phone {
    width: 230px;
  }

  .poster-step__visual::before {
    width: 340px !important;
    height: 340px !important;
  }

  .poster-step__scribble {
    right: 4%;
  }

  .poster-why {
    min-height: auto;
    padding: 110px 25px 75px;
  }

  .poster-why__heading h2 {
    font-size: clamp(75px, 21vw, 120px);
  }

  .poster-why__grid {
    grid-template-columns: 1fr 1fr;
    margin-top: 65px;
  }

  .why-word {
    min-height: 150px;
    border-bottom: 2px solid white;
  }

  .why-word:nth-child(2) {
    border-right: 0;
  }

  .why-word:nth-child(3) {
    border-right: 2px solid white;
  }

  .why-word:nth-child(4) {
    border-right: 0;
  }

  .poster-community-intro {
    min-height: auto;
    padding: 110px 25px 80px;
    grid-template-columns: 1fr;
    gap: 70px;
  }

  .community-intro__copy {
    margin: 0;
  }

  .community-intro__copy h2 {
    font-size: clamp(76px, 21vw, 120px);
  }

  .community-statement {
    margin: auto;
  }

  .poster-testimonials {
    padding: 105px 25px 75px;
  }

  .poster-testimonials blockquote {
    font-size: clamp(33px, 8vw, 55px);
  }

  .testimonial-scribble {
    right: 0;
    bottom: 2%;
  }

  .poster-final {
    min-height: 760px;
    padding: 100px 25px 70px;
  }

  .poster-final h2 {
    font-size: clamp(68px, 18vw, 105px);
  }

  .poster-final__logo img {
    width: 70px;
    height: 70px;
  }

  .poster-footer__top,
  .poster-footer__bottom {
    flex-direction: column;
    align-items: flex-start;
  }

  .poster-footer__bottom {
    gap: 9px;
  }
}

@media (max-width: 520px) {
  .poster-hero__inner {
    width: calc(100% - 28px);
  }

  .poster-hero h1 {
    font-size: clamp(65px, 21vw, 100px);
  }

  .hero-same {
    font-size: clamp(52px, 16vw, 78px);
  }

  .poster-hero__visual {
    min-height: 430px;
  }

  .poster-phone {
    width: 190px;
    border-radius: 28px;
  }

  .poster-phone img {
    border-radius: 21px;
  }

  .hero-phone-front {
    right: 0;
  }

  .hero-phone-back {
    left: 0;
  }

  .hero-handdrawn-circle {
    width: 290px;
    height: 290px;
  }

  .hero-caption {
    bottom: 30px;
    font-size: 8px;
  }

  .hero-store .store-buttons {
    flex-direction: column;
    width: 100%;
  }

  .store-button {
    width: 100%;
    justify-content: center;
  }

  .poster-intro h2 {
    font-size: clamp(62px, 19vw, 92px);
  }

  .intro-strip {
    gap: 13px;
    font-size: 9px;
  }

  .intro-strip b {
    font-size: 13px;
  }

  .poster-step h2 {
    font-size: clamp(61px, 19vw, 88px);
  }

  .poster-step__visual {
    min-height: 390px;
  }

  .poster-step__visual .poster-phone {
    width: 200px;
  }

  .poster-step__visual::before {
    width: 285px !important;
    height: 285px !important;
  }

  .poster-step__scribble {
    font-size: 13px;
  }

  .poster-step__mark {
    font-size: 50px;
  }

  .poster-why__grid {
    grid-template-columns: 1fr;
  }

  .why-word,
  .why-word:nth-child(3) {
    border-right: 0;
  }

  .why-word:last-child {
    border-bottom: 0;
  }

  .poster-final h2 {
    font-size: clamp(61px, 19vw, 92px);
  }

  .poster-final > p {
    font-size: 14px;
  }

  .poster-footer__links {
    flex-wrap: wrap;
  }
}

@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: .01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: .01ms !important;
    scroll-behavior: auto !important;
  }
}
`;

export default function App() {
  return (
    <Router>
      <ScrollToTop />

      <style>{css}</style>

      <Nav />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/privacy" element={<PrivacyPolicy />} />
        <Route path="/terms" element={<TermsOfService />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>

      <Footer />
    </Router>
  );
}