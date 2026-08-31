import { useEffect, useRef, useState } from "react";
import { BrowserRouter as Router, Routes, Route, Link, useLocation, useNavigate } from "react-router-dom";
import Logo from "./assets/logo.png";
import Apple from "./assets/apple.png";
import HomeShot from "./assets/IMG_6280 (1) (1).jpg";
import JobShot from "./assets/IMG_6278 (1).jpg";
import ProfileShot from "./assets/image0 (1).png";
import WalletShot from "./assets/image0.png";
import MessagesShot from "./assets/IMG_6289.PNG";
import CreatePostShot from "./assets/IMG_6278 (1).jpg";
import ChatShot from "./assets/IMG_6289.PNG";
import Contact from "./files/Contact.jsx";
import PrivacyPolicy from "./files/PrivacyPolicy.jsx";
import TermsOfService from "./files/TermsOfService.jsx";
import ScrollToTop from "./ScrollToTop";

const APP_STORE =
  "https://apps.apple.com/us/app/step-hire-earn-on-campus/id6761253179";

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
  const [show, setShow] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShow(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return [ref, show];
}

function Arrow({ size = 16 }) {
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

function ExternalArrow({ size = 15 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M7 17 17 7M9 7h8v8"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function Spark({ size = 14 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 2.4 13.8 9 20 12l-6.2 3L12 21l-1.8-6L4 12l6.2-3L12 2.4Z"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function PhoneFrame({ image, className = "", label, action }) {
  return (
    <div className={`phone-frame ${className}`}>
      <div className="phone-frame__notch" />
      <img src={image} alt={label || "STEP app screen"} />
      {action && <button className="phone-frame__action">{action}</button>}
    </div>
  );
}

function Nav() {
  const mobile = useIsMobile();
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 25);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobile && open ? "hidden" : "";
    return () => (document.body.style.overflow = "");
  }, [mobile, open]);

  const links = [
    ["Features", "features"],
    ["How It Works", "how"],
    ["Community", "community"],
    ["FAQ", "faq"],
  ];

  const goToSection = (id) => {
    setOpen(false);

    // FAQ currently lives on the Contact page in this project.
    if (id === "faq") {
      if (location.pathname === "/contact") {
        const node = document.getElementById("faq");
        if (node) {
          node.scrollIntoView({ behavior: "smooth", block: "start" });
        } else {
          window.location.hash = "faq";
        }
      } else {
        navigate("/contact#faq");
      }
      return;
    }

    // If we're already on Home, scroll without leaving the page.
    if (location.pathname === "/") {
      const node = document.getElementById(id);
      if (node) {
        node.scrollIntoView({ behavior: "smooth", block: "start" });

        // Keep the URL in sync without causing a route change.
        window.history.replaceState(null, "", `/#${id}`);
      }
      return;
    }

    // From Privacy / Terms / Contact, go to the Home route first.
    // Home reads location.hash and performs the actual scroll after mount.
    navigate({
      pathname: "/",
      hash: `#${id}`,
    });
  };

  return (
    <>
      <header className={`site-nav ${solid ? "site-nav--solid" : ""}`}>
        <nav className="site-nav__inner">
          <Link to="/" className="brand" onClick={() => setOpen(false)}>
            <img src={Logo} alt="STEP" />
            <span>
              <strong>STEP</strong>
              <small>Student Talent Employment Platform</small>
            </span>
          </Link>

          {!mobile ? (
            <>
              <div className="site-nav__links">
                {links.map(([label, id]) => (
                  <button
                    key={label}
                    type="button"
                    onClick={() => goToSection(id)}
                    className="site-nav__link-button"
                  >
                    {label}
                  </button>
                ))}
              </div>

              <a
                href={APP_STORE}
                target="_blank"
                rel="noopener noreferrer"
                className="nav-button"
              >
                <span>Get the App</span>
                <ExternalArrow size={14} />
              </a>
            </>
          ) : (
            <button
              className={`hamburger ${open ? "hamburger--open" : ""}`}
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              type="button"
            >
              <span />
              <span />
              <span />
            </button>
          )}
        </nav>
      </header>

      {mobile && (
        <div className={`mobile-nav ${open ? "mobile-nav--open" : ""}`}>
          {links.map(([label, id]) => (
            <button
              key={label}
              type="button"
              onClick={() => goToSection(id)}
              className="mobile-nav__link"
            >
              {label} <Arrow size={15} />
            </button>
          ))}

          <a
            href={APP_STORE}
            target="_blank"
            rel="noopener noreferrer"
            className="mobile-nav__cta"
            onClick={() => setOpen(false)}
          >
            Download STEP <ExternalArrow size={15} />
          </a>
        </div>
      )}
    </>
  );
}


function Hero() {
  const mobile = useIsMobile();
  const [active, setActive] = useState(0);

  const slides = [
    { image: HomeShot, title: "Real jobs. Real opportunities." },
    { image: ProfileShot, title: "Build your profile as you grow." },
    { image: MessagesShot, title: "Connect and get things done." },
  ];

  useEffect(() => {
    // The carousel is a desktop enhancement only. On mobile the hero is a
    // single, intentionally composed product shot.
    if (mobile) return undefined;

    const timer = window.setInterval(() => {
      setActive((value) => (value + 1) % slides.length);
    }, 3600);

    return () => window.clearInterval(timer);
  }, [mobile]);

  if (mobile) {
    return (
      <section className="hero-ref hero-ref--mobile">
        <div className="hero-ref__blob hero-ref__blob--one" />
        <div className="hero-ref__blob hero-ref__blob--two" />
        <div className="hero-ref__grid" />

        <div className="page hero-mobile">
          <div className="hero-mobile__copy">
            

            <h1>
              Real Jobs.
              <br />
              Real Opportunities.
              <br />
              <span>Right for You.</span>
            </h1>

            <p>
              Discover jobs posted by students on campus.
          
            </p>

            <div className="hero-mobile__downloads">
            <a
  href={APP_STORE}
  target="_blank"
  rel="noopener noreferrer"
  className="app-store-button app-store-button--cta"
>
  <div className="app-store-button__apple">
    <img src={Apple} alt="App Store" />
  </div>

  <span>
    <small>Download on the</small>
    <strong>App Store</strong>
  </span>
</a>

              <a
                href="https://play.google.com/store/apps/details?id=com.steptechnologies.step"
                target="_blank"
                rel="noopener noreferrer"
                className="play-store-button hero-mobile__store"
              >
                <span className="play-store-button__icon">▶</span>
                <span>
                  <small>GET IT ON</small>
                  <strong>Google Play</strong>
                </span>
              </a>
            </div>

            <div className="used-by">
              <div className="used-by__avatars">
                {["J", "A", "T", "C", "E"].map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>
              <div>
                <strong>Used by thousands</strong>
                <small>of students</small>
              </div>
            </div>
          </div>

          <div className="hero-mobile__product">
            <div className="hero-mobile__phone">
              <PhoneFrame
                image={slides[active].image}
                label={slides[active].title}
              />
            </div>

            <div className="hero-mobile__phone-echo">
              <PhoneFrame
                image={ProfileShot}
                label="STEP profile screen"
              />
            </div>

            <div className="hero-mobile__halo hero-mobile__halo--one" />
            <div className="hero-mobile__halo hero-mobile__halo--two" />

          
            <div className="hero-mobile__progress" aria-hidden="true">
              {slides.map((slide, index) => (
                <span
                  key={slide.title}
                  className={active === index ? "active" : ""}
                />
              ))}
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="hero-ref">
      <div className="hero-ref__blob hero-ref__blob--one" />
      <div className="hero-ref__blob hero-ref__blob--two" />
      <div className="hero-ref__grid" />

      <div className="page hero-ref__inner">
        <div className="hero-ref__copy">
        

          <h1>
            Real Jobs.
            <br />
            Real Opportunities.
            <br />
            <span>Right for You.</span>
          </h1>

          <p>
            Discover jobs posted by students on campus.
            
          </p>

          <div className="hero-ref__buttons">
        <a
  href={APP_STORE}
  target="_blank"
  rel="noopener noreferrer"
  className="app-store-button app-store-button--cta"
>
  <div className="app-store-button__apple">
    <img src={Apple} alt="App Store" />
  </div>

  <span>
    <small>Download on the</small>
    <strong>App Store</strong>
  </span>
</a>

            <a href="#how" className="watch-button">
              <span>▶</span>
              Watch How It Works
            </a>
          </div>

          <div className="used-by">
            <div className="used-by__avatars">
              {["J", "A", "T", "C", "E"].map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
            <div>
              <strong>Used by thousands</strong>
              <small>of students</small>
            </div>
          </div>
        </div>

        <div className="hero-ref__phones">
          <div className="hero-phone__back">
            <PhoneFrame image={ProfileShot} label="STEP profile" />
          </div>
          <div className="hero-phone__front">
            <PhoneFrame image={slides[active].image} label={slides[active].title} />
          </div>

          <div className="hero-ref__orbit hero-ref__orbit--one" />
          <div className="hero-ref__orbit hero-ref__orbit--two" />

      

          <div className="hero-ref__dots">
            {slides.map((_, index) => (
              <button
                key={index}
                aria-label={`Show screen ${index + 1}`}
                className={active === index ? "active" : ""}
                onClick={() => setActive(index)}
              />
            ))}
          </div>
        </div>
      </div>

    
    </section>
  );
}

const featureItems = [
  {
    icon: "⌕",
    title: "Find Jobs",
    text: "Browse opportunities posted by students and businesses around you.",
  },
  {
    icon: "+",
    title: "Post Jobs",
    text: "Need help? Post a job in minutes and connect with skilled students.",
  },
  {
    icon: "◌",
    title: "Chat & Connect",
    text: "Message job posters or applicants directly in the app.",
  },
  {
    icon: "",
    title: "Get Paid",
    text: "Receive payments quickly and withdraw when you need it.",
  },
];

function FeatureCards() {
  return (
    <section id="features" className="section-ref section-ref--white">
      <div className="page">
        <div className="center-heading">
          <div className="eyebrow-pill">WHAT YOU CAN DO</div>
          <h2>
            Everything You Need.
            <br />
            <span>In One App.</span>
          </h2>
          <p>Find opportunities. Post jobs. Connect. Get paid.</p>
        </div>

        <div className="feature-cards-ref">
          {featureItems.map((item, index) => (
            <FeatureCard key={item.title} item={item} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

function FeatureCard({ item, index }) {
  const [ref, visible] = useReveal();

  return (
    <article
      ref={ref}
      className={`feature-card-ref ${visible ? "is-visible" : ""}`}
      style={{ "--d": `${index * 80}ms` }}
    >
      <h3>{item.title}</h3>
      <p>{item.text}</p>
      <a href="#how">
        <span>→</span>
      </a>
    </article>
  );
}

function How() {
  const steps = [
    ["1", "Explore", "Find jobs or post what you need."],
    ["2", "Connect", "Chat with posters or applicants."],
    ["3", "Get It Done", "Work, deliver and build your profile."],
    ["4", "Get Paid", "Receive earnings and withdraw easily."],
  ];

  return (
    <section id="how" className="section-ref section-ref--white">
      <div className="page how-ref">
        <div className="how-ref__intro">
          <div className="eyebrow-pill">SIMPLE. FAST. RELIABLE.</div>
          <h2>How It Works</h2>
          <p>Everything you need in four simple steps.</p>
          <a href="#features" className="outline-link">
            Learn more <ArrowRight />
          </a>
        </div>

        <div className="how-ref__steps">
          {steps.map(([number, title, text]) => (
            <div key={number} className="how-ref__step">
              <span className={`step-dot step-dot--${number}`}>{number}</span>
              <div>
                <strong>{title}</strong>
                <small>{text}</small>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ArrowRight() {
  return <Arrow size={15} />;
}

function FutureSection() {
  const mobile = useIsMobile();
  const [ref, visible] = useReveal();

  return (
    <section className="section-ref section-ref--teal-soft">
      <div
        ref={ref}
        className={`page future-ref ${visible ? "is-visible" : ""} ${
          mobile ? "future-ref--mobile" : ""
        }`}
      >
        {mobile ? (
          <>
            <div className="future-mobile__heading">
              <div className="eyebrow-pill">MORE THAN A JOB</div>
              <h2>
                Your Skills.
                <br />
                <span>Your Earnings.</span>
              </h2>
              <p>
                Turn your skills, time and talent into income — on your terms.
              </p>
            </div>

            <div className="future-mobile__phones">
              <div className="future-mobile__phone future-mobile__phone--back">
                <PhoneFrame image={ProfileShot} label="STEP profile" />
              </div>
              <div className="future-mobile__phone future-mobile__phone--front">
                <PhoneFrame image={WalletShot} label="STEP wallet" />
              </div>
              <div className="future-mobile__ring" />
            </div>

            <div className="future-mobile__features">
              {[
                ["✦", "Flexible work"],
                ["◈", "On-campus opportunities"],
                ["↗", "Build your profile"],
                ["▣", "Secure payments"],
              ].map(([icon, label]) => (
                <div key={label}>
                  <span>{icon}</span>
                  <strong>{label}</strong>
                </div>
              ))}
            </div>
          </>
        ) : (
          <>
            <div className="future-ref__phones">
              <div className="future-phone future-phone--left">
                <PhoneFrame image={WalletShot} label="STEP wallet" />
              </div>
              <div className="future-phone future-phone--right">
                <PhoneFrame image={ProfileShot} label="STEP profile" />
              </div>
              <div className="future-ref__burst">✦</div>
            </div>

            <div className="future-ref__copy">
              <div className="eyebrow-pill">MORE THAN A JOB</div>
              <h2>
                Your Skills.
                <br />
                <span>Your Earnings.</span>
              </h2>
              <p>
                Turn your skills, time and talent into income — on your terms.
              </p>

              <div className="future-ref__list">
                {[
                  ["✦", "Flexible work"],
                  ["◈", "On-campus opportunities"],
                  ["↗", "Build your profile"],
                  ["▣", "Secure payments"],
                ].map(([icon, text]) => (
                  <div key={text}>
                    <span>{icon}</span>
                    <strong>{text}</strong>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}
      </div>
    </section>
  );
}

function WhyStep() {
  const items = [
    ["01", "Student-focused", "Designed around campus life."],
    ["02", "Safe & secure", "Your data and payments are protected."],
    ["03", "Easy to use", "Simple, fast and intuitive."],
    ["04", "Real opportunities", "Jobs that fit your skills and schedule."],
  ];

  return (
    <section className="section-ref section-ref--white">
      <div className="page why-ref">
        <div className="why-ref__heading">
          <div className="eyebrow-pill">WHY STEP?</div>
          <h2>Learn. Work. Earn.
<br /><span>All in One Place.</span></h2>
         
        </div>

        <div className="why-ref__grid">
          {items.map(([num, title, text]) => (
            <div key={num} className="why-ref__item">
              <span>{num}</span>
              <div>
                <strong>{title}</strong>
                <small>{text}</small>
              </div>
            </div>
          ))}
        </div>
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
    <section id="community" className="section-ref section-ref--white">
      <div className="page">
        <div className="community-card-ref">
          <div className="community-card-ref__photo">
            <div className="community-card-ref__person"></div>
          
          </div>

          <div className="community-card-ref__content">
            <div className="quote-mark">“</div>
            <p>{testimonials[active].quote}</p>
            <strong>{testimonials[active].name}, {testimonials[active].school}</strong>
            <div className="stars">★★★★★</div>

            <div className="community-controls">
              <button
                onClick={() =>
                  setActive((active - 1 + testimonials.length) % testimonials.length)
                }
                aria-label="Previous testimonial"
              >
                ←
              </button>
              <button
                onClick={() => setActive((active + 1) % testimonials.length)}
                aria-label="Next testimonial"
              >
                →
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function CTA() {
  return (
    <section className="section-ref cta-ref-wrap">
      <div className="page">
        <div className="cta-ref">
          <div>
            <span className="cta-ref__eyebrow">READY TO GET STARTED?</span>
            <h2>Take the next step.</h2>
            <p>Join thousands of students already using STEP.</p>
          </div>

          <div className="cta-ref__actions">
       <a
  href={APP_STORE}
  target="_blank"
  rel="noopener noreferrer"
  className="app-store-button app-store-button--cta"
>
  <div className="app-store-button__apple">
    <img src={Apple} alt="App Store" />
  </div>

  <span>
    <small>Download on the</small>
    <strong>App Store</strong>
  </span>
</a>

           
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer-ref">
      <div className="page footer-ref__inner">
        <div className="footer-ref__brand">
          <Link to="/" className="brand">
            <img src={Logo} alt="STEP" />
            <span>
              <strong>STEP</strong>
              <small>Student Talent Employment Platform</small>
            </span>
          </Link>
        </div>

        <div className="footer-ref__links">
          <Link to="/privacy">Privacy</Link>
          <Link to="/terms">Terms</Link>
          <Link to="/contact">Contact</Link>
        </div>

        <div className="footer-ref__social">
          <span>◎</span>
          <span>𝕏</span>
          <span>in</span>
          <span>▶</span>
        </div>

        <small>© 2026 S.T.E.P. Technologies. All rights reserved.</small>
      </div>
    </footer>
  );
}

function Home() {
  const location = useLocation();

  useEffect(() => {
    const id = location.hash.replace(/^#/, "");
    if (!id) return;

    const timer = window.setTimeout(() => {
      const node = document.getElementById(id);
      if (node) {
        node.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }, 80);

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

const css = `
@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap');

:root{
  --navy:#061A2A;
  --navy2:#0C2A38;
  --teal:#209E9D;
  --teal2:#28B4B0;
  --mint:#E9F8F5;
  --cream:#FFF8EC;
  --text:#17313B;
  --muted:#71848B;
  --line:rgba(9,30,40,.09);
}

*{box-sizing:border-box}
html{scroll-behavior:smooth}
body{
  margin:0;
  font-family:'DM Sans',sans-serif;
  color:var(--text);
  background:#fff;
  -webkit-font-smoothing:antialiased;
  overflow-x:hidden;
}
a{color:inherit;text-decoration:none}
button{font:inherit}
img{display:block;max-width:100%}
button,a{-webkit-tap-highlight-color:transparent}

.page{
  width:min(1140px,calc(100% - 44px));
  margin:0 auto;
}

.section-ref{
  position:relative;
  padding:86px 0;
}

.section-ref--white{background:#fff}
.section-ref--teal-soft{
  background:linear-gradient(135deg,#E9F8F5 0%,#F7FFFD 100%);
}

/* nav */

.site-nav{
  position:fixed;
  inset:0 0 auto;
  z-index:50;
  padding:14px 0;
  transition:.3s ease;
}
.site-nav--solid{
  padding:8px 0;
  background:rgba(255,255,255,.86);
  backdrop-filter:blur(18px);
  border-bottom:1px solid rgba(8,27,36,.07);
}
.site-nav__inner{
  width:min(1140px,calc(100% - 30px));
  min-height:54px;
  margin:auto;
  display:flex;
  align-items:center;
  justify-content:space-between;
  padding:0 8px 0 10px;
  border-radius:16px;
}
.site-nav--solid .site-nav__inner{
  background:rgba(255,255,255,.55);
}
.brand{
  display:flex;
  align-items:center;
  gap:8px;
}
.brand img{
  width:42px;
  height:42px;
  object-fit:contain;
}
.brand span{
  display:flex;
  flex-direction:column;
  gap:1px;
}
.brand strong{
  font-family:'Plus Jakarta Sans',sans-serif;
  font-size:13px;
  letter-spacing:.05em;
}
.brand small{
  font-size:7.5px;
  color:#83939A;
}
.site-nav__links{
  display:flex;
  gap:34px;
  margin-left:80px;
  align-items:center;
}
.site-nav__link-button{
  appearance:none;
  border:0;
  background:transparent;
  padding:0;
  color:#66777D;
  font:inherit;
  font-size:11px;
  font-weight:600;
  cursor:pointer;
  transition:color .2s ease;
}
.site-nav__link-button:hover{color:var(--teal)}

.mobile-nav__link{
  width:100%;
  display:flex;
  justify-content:space-between;
  align-items:center;
  padding:18px 4px;
  border:0;
  border-bottom:1px solid var(--line);
  background:transparent;
  color:inherit;
  font-family:'Plus Jakarta Sans',sans-serif;
  font-size:17px;
  font-weight:700;
  text-align:left;
  cursor:pointer;
}
.nav-button{
  display:flex;
  align-items:center;
  gap:6px;
  padding:10px 14px;
  border-radius:10px;
  background:var(--teal);
  color:#fff;
  font-size:9px;
  font-weight:800;
  box-shadow:0 10px 24px rgba(32,158,157,.2);
}
.hamburger{
  width:42px;height:42px;border:0;background:transparent;
  display:flex;flex-direction:column;align-items:center;justify-content:center;gap:5px;
}
.hamburger span{
  width:21px;height:2px;background:var(--navy);border-radius:99px;transition:.2s;
}
.hamburger--open span:nth-child(1){transform:translateY(7px) rotate(45deg)}
.hamburger--open span:nth-child(2){opacity:0}
.hamburger--open span:nth-child(3){transform:translateY(-7px) rotate(-45deg)}
.mobile-nav{
  position:fixed;z-index:45;inset:0;padding:105px 22px 28px;
  background:rgba(250,255,253,.98);backdrop-filter:blur(18px);
  opacity:0;pointer-events:none;transform:translateY(-12px);transition:.25s;
}
.mobile-nav--open{opacity:1;pointer-events:auto;transform:none}
.mobile-nav__cta{
  margin-top:14px;padding:14px 18px !important;
  border:0 !important;border-radius:13px;background:var(--navy);color:#fff;
  justify-content:center !important;
}

/* hero */

.hero-ref{
  position:relative;
  min-height:750px;
  overflow:hidden;
  background:#F8FFFD;
}
.hero-ref__inner{
  min-height:750px;
  display:grid;
  grid-template-columns:1fr 1fr;
  gap:30px;
  align-items:center;
  padding-top:90px;
  padding-bottom:75px;
}
.hero-ref__grid{
  position:absolute;inset:0;
  background-image:radial-gradient(rgba(32,158,157,.08) 1px,transparent 1px);
  background-size:25px 25px;
  mask-image:linear-gradient(to bottom,#000,transparent 88%);
}
.hero-ref__blob{
  position:absolute;border-radius:50%;pointer-events:none;
}
.hero-ref__blob--one{
  width:620px;height:620px;right:-260px;top:30px;
  background:radial-gradient(circle,rgba(32,158,157,.18),transparent 68%);
}
.hero-ref__blob--two{
  width:430px;height:430px;left:-250px;bottom:-190px;
  background:radial-gradient(circle,rgba(184,235,109,.11),transparent 68%);
}
.hero-ref__copy{position:relative;z-index:2}
.eyebrow-pill{
  display:inline-flex;align-items:center;gap:6px;
  padding:8px 11px;border-radius:999px;
  background:#DDF5F2;border:1px solid rgba(32,158,157,.12);
  color:#217C79;font-size:8px;font-weight:800;letter-spacing:.11em;
  text-transform:uppercase;
}
.hero-ref h1{
  margin:24px 0 19px;
  font-family:'Plus Jakarta Sans',sans-serif;
  font-size:clamp(54px,6.7vw,92px);
  line-height:.95;
  letter-spacing:-.072em;
  font-weight:800;
}
.hero-ref h1 span{color:var(--teal)}
.hero-ref__copy>p{
  max-width:500px;margin:0;color:#667A81;
  font-size:15px;line-height:1.8;
}
.hero-ref__buttons{
  display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin-top:27px;
}
.app-store-button {
  display: flex;
  align-items: center;
  gap: 10px;
  min-height: 50px;
  padding: 0 15px;
  border-radius: 13px;
  background: #081C28;
  color: #fff;
  box-shadow: 0 12px 28px rgba(8, 28, 40, .17);
}

.app-store-button__apple {
  width: 24px;
  height: 24px;
  display: grid;
  place-items: center;
  border-radius: 7px;
  background: #fff;
  color: #081C28;
  font-size: 7px;
  flex-shrink: 0; /* Prevents container from squishing */
}

/* ADD THIS: Constrain the img element inside the container */
.app-store-button__apple img {
  width: 14px; /* Adjust between 12px-16px depending on logo padding preference */
  height: auto;
  max-height: 14px;
  object-fit: contain;
}

.app-store-button span:last-child {
  display: flex;
  flex-direction: column;
  gap: 1px;
}

.app-store-button small {
  font-size: 6px;
  opacity: .64;
}

.app-store-button strong {
  font-family: 'Plus Jakarta Sans', sans-serif;
  font-size: 13px;
}

.watch-button {
  display: flex;
  align-items: center;
  gap: 8px;
  min-height: 50px;
  padding: 0 15px;
  border-radius: 13px;
  background: #fff;
  border: 1px solid rgba(8, 28, 40, .1);
  font-size: 10px;
  font-weight: 700;
  box-shadow: 0 7px 18px rgba(8, 28, 40, .05);
}

.watch-button>span{
  width:28px;height:28px;display:grid;place-items:center;border-radius:50%;
  background:#E8F6F5;color:var(--teal);font-size:8px;
}
.used-by{display:flex;align-items:center;gap:10px;margin-top:28px}
.used-by__avatars{display:flex}
.used-by__avatars span{
  width:28px;height:28px;display:grid;place-items:center;margin-left:-6px;
  border:2px solid #F8FFFD;border-radius:50%;background:#16343C;color:#fff;
  font-size:8px;font-weight:800;
}
.used-by__avatars span:first-child{margin-left:0}
.used-by>div:last-child{display:flex;flex-direction:column;gap:2px}
.used-by strong{font-size:9px}
.used-by small{font-size:8px;color:#8B9A9F}

.hero-ref__phones{position:relative;min-height:570px}
.phone-frame{
  position:relative;
  width:255px;
  aspect-ratio:9/18.5;
  padding:9px;
  border-radius:37px;
  background:linear-gradient(145deg,#0C1216,#424D51 70%,#0A1114);
  box-shadow:0 30px 75px rgba(7,28,38,.22);
  border:1px solid rgba(255,255,255,.28);
}
.phone-frame::before{
  content:"";position:absolute;inset:5px;border-radius:33px;
  border:1px solid rgba(255,255,255,.1);pointer-events:none;
}
.phone-frame img{
  width:100%;height:100%;object-fit:cover;border-radius:29px;
}
.phone-frame__notch{
  position:absolute;z-index:3;top:15px;left:50%;transform:translateX(-50%);
  width:79px;height:19px;border-radius:0 0 12px 12px;background:#070C10;
}
.hero-phone__front{
  position:absolute;z-index:4;right:4%;top:28px;
  transform:rotate(-7deg);
  transition:transform .5s ease;
}
.hero-phone__back{
  position:absolute;z-index:2;right:39%;top:100px;
  transform:rotate(7deg) scale(.93);opacity:.92;
}
.hero-phone__caption{
  position:absolute;z-index:5;left:6%;bottom:42px;
  display:flex;flex-direction:column;gap:4px;
  padding:11px 13px;border-radius:13px;background:rgba(255,255,255,.92);
  border:1px solid rgba(8,28,40,.08);box-shadow:0 12px 28px rgba(8,28,40,.08);
}
.hero-phone__caption span{color:var(--teal);font-size:7px;font-weight:800}
.hero-phone__caption strong{font-family:'Plus Jakarta Sans',sans-serif;font-size:10px}
.hero-ref__dots{
  position:absolute;z-index:5;right:10%;bottom:48px;display:flex;gap:5px
}
.hero-ref__dots button{
  width:6px;height:6px;padding:0;border:0;border-radius:50%;background:rgba(32,158,157,.23)
}
.hero-ref__dots button.active{width:20px;border-radius:99px;background:var(--teal)}
.hero-ref__orbit{
  position:absolute;border:1px dashed rgba(32,158,157,.28);border-radius:50%
}
.hero-ref__orbit--one{width:430px;height:430px;right:4%;top:38px;transform:rotate(24deg)}
.hero-ref__orbit--two{width:330px;height:230px;right:17%;top:110px;transform:rotate(-25deg);border-color:rgba(32,158,157,.14)}
.paper-plane-line{position:absolute;z-index:2;right:3%;top:145px;width:130px;height:280px;pointer-events:none}
.paper-plane{
  position:absolute;right:0;top:0;color:var(--teal);font-size:25px;transform:rotate(-17deg)
}
.paper-plane-line i{
  position:absolute;left:52px;top:50px;width:2px;height:205px;
  background:repeating-linear-gradient(to bottom,var(--teal) 0 8px,transparent 8px 17px);
  transform:rotate(21deg);opacity:.7;
}

/* headings */

.center-heading{text-align:center;margin-bottom:40px}
.center-heading h2{
  margin:13px 0 9px;
  font-family:'Plus Jakarta Sans',sans-serif;
  font-size:clamp(39px,4.7vw,61px);
  line-height:1;
  letter-spacing:-.06em;
}
.center-heading h2 span{color:var(--teal)}
.center-heading p{margin:0;color:#819096;font-size:13px}

/* cards */

.feature-cards-ref{display:grid;grid-template-columns:repeat(4,1fr);gap:14px}
.feature-card-ref{
  position:relative;min-height:220px;padding:22px;
  border:1px solid rgba(8,28,40,.09);border-radius:19px;background:#fff;
  box-shadow:0 10px 28px rgba(8,28,40,.04);
  opacity:0;transform:translateY(20px);
  transition:opacity .65s ease var(--d),transform .65s cubic-bezier(.2,.8,.2,1) var(--d),box-shadow .25s ease,border-color .25s ease;
}
.feature-card-ref.is-visible{opacity:1;transform:none}
.feature-card-ref:hover{box-shadow:0 18px 44px rgba(8,28,40,.08);border-color:rgba(32,158,157,.18)}
.feature-card-ref__icon{
  width:39px;height:39px;display:grid;place-items:center;border-radius:12px;
  background:#E7F7F4;color:var(--teal);font-size:17px;font-weight:800
}
.feature-card-ref h3{margin:29px 0 8px;font-family:'Plus Jakarta Sans',sans-serif;font-size:17px}
.feature-card-ref p{max-width:220px;margin:0;color:#74858C;font-size:11px;line-height:1.75}
.feature-card-ref>a{
  position:absolute;right:18px;bottom:17px;width:29px;height:29px;
  display:grid;place-items:center;border-radius:50%;background:#EEF7F6;color:var(--teal);
  font-size:16px
}

/* how */

.how-ref{display:grid;grid-template-columns:.85fr 1.15fr;gap:45px;align-items:center}
.how-ref__intro h2{
  margin:15px 0 10px;
  font-family:'Plus Jakarta Sans',sans-serif;
  font-size:clamp(42px,4.8vw,60px);
  line-height:1;letter-spacing:-.055em;
}
.how-ref__intro p{margin:0;color:#7D8C91;font-size:13px}
.outline-link{
  display:inline-flex;align-items:center;gap:7px;margin-top:24px;
  padding:10px 13px;border:1px solid rgba(32,158,157,.22);border-radius:999px;
  color:var(--teal);font-size:9px;font-weight:800
}
.how-ref__steps{
  display:grid;grid-template-columns:repeat(4,1fr);gap:8px
}
.how-ref__step{
  min-height:170px;padding:18px;border:1px solid rgba(8,28,40,.08);border-radius:17px;
  background:#fff;display:flex;flex-direction:column;gap:18px;justify-content:flex-start;
  box-shadow:0 7px 22px rgba(8,28,40,.035)
}
.step-dot{
  width:28px;height:28px;display:grid;place-items:center;border-radius:50%;color:#fff;
  font-size:9px;font-weight:800
}
.step-dot--1{background:#1E9F9C}
.step-dot--2{background:#6D6DE7}
.step-dot--3{background:#F3B73A}
.step-dot--4{background:#1FA0A0}
.how-ref__step strong{display:block;font-family:'Plus Jakarta Sans',sans-serif;font-size:11px}
.how-ref__step small{display:block;margin-top:5px;color:#839299;font-size:8px;line-height:1.55}

/* future */

.future-ref{
  display:grid;grid-template-columns:1fr 1fr;gap:45px;align-items:center;
  opacity:0;transform:translateY(25px);transition:.75s cubic-bezier(.2,.8,.2,1)
}
.future-ref.is-visible{opacity:1;transform:none}
.future-ref__phones{position:relative;min-height:500px}
.future-phone{position:absolute}
.future-phone--left{left:5%;top:45px;transform:rotate(-7deg);z-index:3}
.future-phone--right{left:30%;top:0;transform:rotate(6deg) scale(.9);z-index:2}
.future-phone .phone-frame{width:225px}
.future-ref__burst{
  position:absolute;left:9%;bottom:45px;width:55px;height:55px;border-radius:50%;
  display:grid;place-items:center;background:#fff;color:var(--teal);
  box-shadow:0 9px 22px rgba(8,28,40,.08);font-size:20px
}
.future-ref__copy h2{
  margin:16px 0 15px;font-family:'Plus Jakarta Sans',sans-serif;
  font-size:clamp(45px,5.2vw,66px);line-height:.98;letter-spacing:-.06em
}
.future-ref__copy h2 span{color:var(--teal)}
.future-ref__copy>p{max-width:420px;color:#6F8087;font-size:14px;line-height:1.75}
.future-ref__list{display:grid;grid-template-columns:1fr 1fr;gap:13px 24px;margin-top:24px}
.future-ref__list div{display:flex;align-items:center;gap:8px}
.future-ref__list div>span{
  width:28px;height:28px;display:grid;place-items:center;border-radius:50%;
  background:#E1F5F2;color:var(--teal);font-size:11px
}
.future-ref__list strong{font-size:10px}

/* why */

.why-ref{display:grid;grid-template-columns:.8fr 1.2fr;gap:60px;align-items:center}
.why-ref__heading h2{
  margin:17px 0 16px;font-family:'Plus Jakarta Sans',sans-serif;
  font-size:clamp(39px,4.9vw,61px);line-height:1;letter-spacing:-.06em
}
.why-ref__heading h2 span{color:var(--teal)}
.dark-download{
  display:inline-flex;align-items:center;gap:7px;padding:11px 14px;border-radius:10px;
  background:var(--navy);color:#fff;font-size:9px;font-weight:800
}
.dark-download__apple{
  width:20px;height:20px;display:grid;place-items:center;background:#fff;color:var(--navy);
  border-radius:6px;font-size:6px
}
.why-ref__grid{display:grid;grid-template-columns:1fr 1fr;gap:11px}
.why-ref__item{
  display:flex;gap:12px;padding:18px;border-radius:16px;background:#fff;
  border:1px solid rgba(8,28,40,.08);box-shadow:0 7px 20px rgba(8,28,40,.03)
}
.why-ref__item>span{color:var(--teal);font-size:7px;font-weight:800;letter-spacing:.1em}
.why-ref__item div{display:flex;flex-direction:column;gap:4px}
.why-ref__item strong{font-size:10px}
.why-ref__item small{color:#839198;font-size:8px;line-height:1.45}

/* community */

.community-card-ref{
  display:grid;grid-template-columns:.35fr .65fr;overflow:hidden;min-height:250px;border-radius:22px;
  background:var(--navy);color:#fff;box-shadow:0 22px 52px rgba(8,28,40,.14)
}
.community-card-ref__photo{
  position:relative;min-height:250px;
  background:radial-gradient(circle at 48% 39%,#6CB2AA 0 12%,transparent 13%),
             
             linear-gradient(145deg,#0E4D57,#071E2B)
}
.community-card-ref__person{
  position:absolute;left:50%;bottom:-25px;transform:translateX(-50%);
  width:120px;height:120px;display:grid;place-items:center;border-radius:50%;
  background:linear-gradient(145deg,#D8F1EF,#72C0BA);
  color:#144A4E;font-family:'Plus Jakarta Sans',sans-serif;font-size:38px;font-weight:800
}
.community-card-ref__badge{
  position:absolute;left:22px;bottom:20px;display:flex;flex-direction:column;
  padding:9px 11px;border-radius:12px;background:#fff;color:var(--navy);
  box-shadow:0 8px 20px rgba(0,0,0,.15)
}
.community-card-ref__badge strong{font-size:10px}
.community-card-ref__badge small{font-size:6px;color:#809096}
.community-card-ref__content{position:relative;padding:34px}
.quote-mark{color:#6BD4CE;font-family:Georgia,serif;font-size:50px;line-height:.5}
.community-card-ref__content p{
  max-width:530px;margin:23px 0 12px;font-family:'Plus Jakarta Sans',sans-serif;
  font-size:19px;line-height:1.42;letter-spacing:-.025em
}
.community-card-ref__content>strong{font-size:9px;color:rgba(255,255,255,.7)}
.stars{margin-top:5px;color:#F4B53B;font-size:9px;letter-spacing:1px}
.community-controls{
  position:absolute;right:25px;bottom:25px;display:flex;gap:7px
}
.community-controls button{
  width:31px;height:31px;border-radius:50%;border:1px solid rgba(255,255,255,.16);
  background:rgba(255,255,255,.06);color:#fff
}

/* CTA */

.cta-ref-wrap{padding-top:48px;padding-bottom:78px}
.cta-ref{
  position:relative;overflow:hidden;display:flex;justify-content:space-between;align-items:center;
  gap:30px;min-height:175px;padding:30px 38px;border-radius:22px;
  background:linear-gradient(110deg,#1B9C98,#16A8A3 60%,#42BBB5);
  color:#fff;box-shadow:0 23px 55px rgba(32,158,157,.22)
}
.cta-ref::after{
  content:"";position:absolute;right:-80px;top:-190px;width:430px;height:430px;border-radius:50%;
  background:radial-gradient(circle,rgba(255,255,255,.12),transparent 67%)
}
.cta-ref__eyebrow{color:rgba(255,255,255,.75);font-size:8px;font-weight:800;letter-spacing:.13em}
.cta-ref h2{margin:11px 0 5px;font-family:'Plus Jakarta Sans',sans-serif;font-size:33px;letter-spacing:-.045em}
.cta-ref p{margin:0;color:rgba(255,255,255,.67);font-size:11px}
.cta-ref__actions{display:flex;align-items:center;gap:16px;position:relative;z-index:2}
.app-store-button--cta{background:#061C26}
.qr-box{display:flex;align-items:center;gap:9px}
.qr-grid{
  width:62px;height:62px;padding:5px;display:grid;grid-template-columns:repeat(7,1fr);gap:2px;
  background:#fff;border-radius:3px
}
.qr-grid i{background:#fff}
.qr-grid i.on{background:#081C28}
.qr-box>span{font-family:'Plus Jakarta Sans',sans-serif;font-size:9px;line-height:1.45}

/* footer */

.footer-ref{padding:29px 0;border-top:1px solid rgba(8,28,40,.08);background:#FCFEFD}
.footer-ref__inner{
  display:grid;grid-template-columns:1.4fr 1fr .6fr auto;align-items:center;gap:20px
}
.footer-ref__links{display:flex;gap:20px}
.footer-ref__links a{font-size:9px;color:#73858B}
.footer-ref__social{display:flex;gap:8px;justify-content:center}
.footer-ref__social span{
  width:27px;height:27px;display:grid;place-items:center;border:1px solid #DDE9E7;
  border-radius:50%;font-size:8px;color:#63777E
}
.footer-ref__inner>small{color:#A2ADB1;font-size:7px;text-align:right}

/* responsive */



.hero-mobile__downloads{
  display:grid;
  grid-template-columns:1fr 1fr;
  gap:8px;
  width:min(100%,390px);
  margin:21px auto 0;
}

.hero-mobile__store{
  width:100%;
  min-height:48px;
  justify-content:center;
}

.play-store-button{
  display:flex;
  align-items:center;
  justify-content:center;
  gap:9px;
  min-height:50px;
  padding:0 14px;
  border-radius:13px;
  background:#fff;
  border:1px solid rgba(8,28,40,.1);
  color:#081C28;
  box-shadow:0 9px 20px rgba(8,28,40,.05);
}

.play-store-button__icon{
  width:24px;
  height:24px;
  display:grid;
  place-items:center;
  border-radius:7px;
  background:#081C28;
  color:#fff;
  font-size:8px;
}

.play-store-button span:last-child{
  display:flex;
  flex-direction:column;
  gap:1px;
  text-align:left;
}

.play-store-button small{
  font-size:5.5px;
  font-weight:700;
  color:#7B8A90;
  letter-spacing:.04em;
}

.play-store-button strong{
  font-family:'Plus Jakarta Sans',sans-serif;
  font-size:10.5px;
}

.hero-mobile__progress{
  position:absolute;
  left:50%;
  bottom:0;
  transform:translateX(-50%);
  display:flex;
  gap:5px;
}

.hero-mobile__progress span{
  width:6px;
  height:6px;
  border-radius:999px;
  background:rgba(35,159,156,.2);
}

.hero-mobile__progress span.active{
  width:20px;
  background:#239F9C;
}

/* MOBILE PRODUCT COMPOSITIONS --------------------------------------------- */
.hero-mobile{
  position:relative;
  display:flex;
  flex-direction:column;
  align-items:center;
  min-height:0;
  padding-top:103px;
  padding-bottom:45px;
  text-align:center;
}

.hero-mobile__copy{
  position:relative;
  z-index:5;
  width:100%;
  max-width:440px;
}

.hero-mobile__copy .eyebrow-pill{margin-inline:auto}

.hero-mobile__copy h1{
  margin:18px 0 14px;
  font-family:'Plus Jakarta Sans',sans-serif;
  font-size:clamp(45px,13.8vw,65px);
  line-height:.94;
  letter-spacing:-.075em;
}

.hero-mobile__copy h1 span{color:var(--teal)}

.hero-mobile__copy>p{
  max-width:380px;
  margin:0 auto;
  color:#667A81;
  font-size:13px;
  line-height:1.7;
}

.hero-mobile__app{
  width:min(100%,340px);
  margin:21px auto 0;
  justify-content:center;
}

.hero-mobile__product{
  position:relative;
  width:100%;
  height:448px;
  margin-top:18px;
  isolation:isolate;
}

.hero-mobile__phone{
  position:absolute;
  z-index:5;
  top:0;
  left:50%;
  transform:translateX(-50%) rotate(-3deg);
}

.hero-mobile__phone .phone-frame{
  width:218px;
}

.hero-mobile__phone-echo{
  position:absolute;
  z-index:2;
  top:40px;
  left:8%;
  opacity:.18;
  transform:rotate(7deg) scale(.70);
}

.hero-mobile__phone-echo .phone-frame{
  width:218px;
}

.hero-mobile__halo{
  position:absolute;
  left:50%;
  border:1px dashed rgba(32,158,157,.23);
  border-radius:50%;
  pointer-events:none;
}

.hero-mobile__halo--one{
  width:360px;
  height:360px;
  top:13px;
  transform:translateX(-50%) rotate(18deg);
}

.hero-mobile__halo--two{
  width:262px;
  height:170px;
  top:76px;
  transform:translateX(-50%) rotate(-22deg);
  border-color:rgba(32,158,157,.11);
}

.hero-mobile__caption{
  position:absolute;
  z-index:7;
  left:50%;
  bottom:8px;
  transform:translateX(-50%);
  width:max-content;
  max-width:90%;
  padding:9px 11px;
  border:1px solid rgba(8,28,40,.08);
  border-radius:11px;
  background:rgba(255,255,255,.94);
  box-shadow:0 9px 24px rgba(8,28,40,.08);
  text-align:left;
}

.hero-mobile__caption small{
  display:block;
  color:#239D99;
  font-size:6px;
  font-weight:800;
  letter-spacing:.13em;
}

.hero-mobile__caption strong{
  display:block;
  margin-top:3px;
  font-family:'Plus Jakarta Sans',sans-serif;
  font-size:8.5px;
  color:#1B373F;
}

.future-ref--mobile{
  display:block;
}

.future-mobile__heading{
  text-align:center;
}

.future-mobile__heading .eyebrow-pill{
  margin-inline:auto;
}

.future-mobile__heading h2{
  margin:15px 0 12px;
  font-family:'Plus Jakarta Sans',sans-serif;
  font-size:clamp(42px,11.5vw,55px);
  line-height:.96;
  letter-spacing:-.06em;
}

.future-mobile__heading h2 span{color:var(--teal)}

.future-mobile__heading p{
  max-width:390px;
  margin:0 auto;
  color:#708188;
  font-size:12.5px;
  line-height:1.7;
}

.future-mobile__phones{
  position:relative;
  width:100%;
  height:450px;
  margin-top:18px;
}

.future-mobile__phone{
  position:absolute;
}

.future-mobile__phone .phone-frame{
  width:194px;
}

.future-mobile__phone--back{
  z-index:2;
  left:6%;
  top:51px;
  transform:rotate(-6deg) scale(.83);
  opacity:.38;
}

.future-mobile__phone--front{
  z-index:4;
  left:31%;
  top:0;
  transform:rotate(5deg);
}

.future-mobile__ring{
  position:absolute;
  z-index:1;
  width:320px;
  height:320px;
  left:50%;
  top:22px;
  transform:translateX(-50%) rotate(15deg);
  border-radius:50%;
  border:1px dashed rgba(32,158,157,.22);
}

.future-mobile__features{
  display:grid;
  grid-template-columns:1fr 1fr;
  gap:9px;
  max-width:400px;
  margin:0 auto;
}

.future-mobile__features>div{
  display:flex;
  align-items:center;
  gap:7px;
  min-height:50px;
  padding:9px 10px;
  border:1px solid rgba(8,28,40,.08);
  border-radius:12px;
  background:rgba(255,255,255,.72);
}

.future-mobile__features span{
  width:25px;
  height:25px;
  display:grid;
  place-items:center;
  flex:0 0 auto;
  border-radius:50%;
  background:#E1F5F2;
  color:var(--teal);
  font-size:10px;
}

.future-mobile__features strong{
  font-size:8px;
  line-height:1.35;
}


@media(max-width:560px){
  .hero-mobile__downloads{
    grid-template-columns:1fr 1fr;
    gap:7px;
    width:100%;
    max-width:350px;
  }

  .hero-mobile__store{
    min-height:46px;
  }

  .play-store-button,
  .app-store-button{
    padding:0 9px;
  }

  .hero-mobile__phone-echo{
    left:1%;
  }

  .hero-mobile{
    padding-top:91px;
    padding-bottom:33px;
  }

  .hero-mobile__copy h1{
    font-size:clamp(43px,14.4vw,57px);
  }

  .hero-mobile__copy>p{
    max-width:350px;
    font-size:12.5px;
  }

  .hero-mobile__app{
    width:100%;
    max-width:350px;
  }

  .hero-mobile__product{
    height:412px;
    margin-top:13px;
  }

  .hero-mobile__phone .phone-frame{
    width:204px;
  }

  .hero-mobile__phone-echo{
    left:3%;
    top:40px;
    transform:rotate(7deg) scale(.61);
  }

  .hero-mobile__halo--one{
    width:315px;
    height:315px;
    top:14px;
  }

  .hero-mobile__halo--two{
    width:225px;
    height:145px;
    top:73px;
  }

  .hero-mobile__caption{
    bottom:4px;
  }

  .future-mobile__phones{
    height:405px;
  }

  .future-mobile__phone .phone-frame{
    width:177px;
  }

  .future-mobile__phone--back{
    left:-1%;
    top:47px;
    transform:rotate(-6deg) scale(.73);
  }

  .future-mobile__phone--front{
    left:27%;
  }

  .future-mobile__ring{
    width:292px;
    height:292px;
    top:23px;
  }

  .future-mobile__features{
    grid-template-columns:1fr;
    max-width:360px;
  }
}

@media(max-width:1060px){
  .hero-ref__inner{grid-template-columns:1fr}
  .hero-ref__copy{text-align:center;max-width:720px;margin:auto}
  .hero-ref__copy>p{margin-left:auto;margin-right:auto}
  .eyebrow-pill{margin-left:auto;margin-right:auto}
  .hero-ref__buttons,.used-by{justify-content:center}
  .hero-ref__phones{width:min(680px,100%);margin:auto}
  .feature-cards-ref{grid-template-columns:1fr 1fr}
  .how-ref{grid-template-columns:1fr}
  .how-ref__intro{text-align:center}
  .outline-link{margin-left:auto;margin-right:auto}
  .future-ref{grid-template-columns:1fr}
  .future-ref__copy{text-align:center}
  .future-ref__copy>p{margin-left:auto;margin-right:auto}
  .future-ref__list{max-width:520px;margin:24px auto 0;text-align:left}
  .future-ref__phones{width:min(650px,100%);margin:auto}
  .why-ref{grid-template-columns:1fr}
  .why-ref__heading{text-align:center}
  .why-ref__grid{max-width:700px;margin:auto}
}

@media(max-width:820px){
  .page{width:min(calc(100% - 32px),1140px)}
  .section-ref{padding:72px 0}
  .hero-ref{min-height:auto}
  .hero-ref__inner{min-height:auto;padding-top:120px;padding-bottom:70px}
  .hero-ref h1{font-size:clamp(47px,13.8vw,69px)}
  .hero-ref__phones{min-height:530px}
  .hero-phone__front{right:18%}
  .hero-phone__back{right:39%}
  .paper-plane-line{display:none}
  .community-card-ref{grid-template-columns:1fr}
  .community-card-ref__photo{min-height:180px}
  .community-card-ref__person{width:90px;height:90px;font-size:28px;bottom:-19px}
  .footer-ref__inner{grid-template-columns:1fr 1fr}
  .footer-ref__inner>small{grid-column:1/-1;text-align:left}
}

@media(max-width:620px){
  .hero-ref__inner{padding-top:112px}
  .hero-ref h1{font-size:clamp(44px,15vw,61px)}
  .hero-ref__buttons{flex-direction:column}
  .app-store-button,.watch-button{width:100%;justify-content:center}
  .hero-ref__phones{
    min-height:475px;
    transform:scale(.78);
    transform-origin:top center;
    margin-bottom:-80px;
  }
  .hero-phone__front{right:8%}
  .hero-phone__back{right:37%}
  .feature-cards-ref{grid-template-columns:1fr}
  .how-ref__steps{grid-template-columns:1fr 1fr}
  .future-ref__phones{
    min-height:445px;
    transform:scale(.82);
    transform-origin:top center;
    margin-bottom:-65px
  }
  .future-ref__copy h2{font-size:44px}
  .future-ref__list{grid-template-columns:1fr}
  .why-ref__grid{grid-template-columns:1fr}
  .community-card-ref__content{padding:25px}
  .community-card-ref__content p{font-size:17px}
  .cta-ref{flex-direction:column;align-items:flex-start;padding:27px 22px}
  .cta-ref__actions{width:100%;flex-direction:column;align-items:flex-start}
  .cta-ref__actions .app-store-button{width:auto}
  .footer-ref__inner{grid-template-columns:1fr}
  .footer-ref__links{gap:18px}
  .footer-ref__social{justify-content:flex-start}
}

@media(prefers-reduced-motion:reduce){
  *{animation-duration:.01ms !important;transition-duration:.01ms !important;scroll-behavior:auto !important}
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
