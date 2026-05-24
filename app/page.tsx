"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { Globe, Code2, Cpu, Smartphone, ShieldCheck, HeadphonesIcon, BadgeCheck, DollarSign, Star } from "lucide-react";
import HCaptcha from "@hcaptcha/react-hcaptcha";

// ─── DATA ─────────────────────────────────────────────────────────────────────

const SERVICES = [
  {
    Icon: Globe,
    title: "Customized Web Design",
    desc: "We create visually appealing, responsive, and functional websites tailored to your brand. Every design is built to deliver an exceptional user experience that drives engagement and conversions.",
  },
  {
    Icon: Code2,
    title: "Web Development",
    desc: "Robust, scalable, and secure web solutions using the latest technologies. From simple informational sites to complex platforms, we deliver high-quality solutions aligned to your business objectives.",
  },
  {
    Icon: Cpu,
    title: "Custom Software Solutions",
    desc: "Off-the-shelf software often falls short. We develop bespoke solutions — from ERP systems to CRM platforms — that streamline your operations, enhance productivity, and give you a competitive edge.",
  },
  {
    Icon: Smartphone,
    title: "Mobile App Development",
    desc: "Native and cross-platform mobile applications for Android and iOS. Our apps are designed for seamless user experiences, leveraging the latest mobile technologies to engage users and drive results.",
  },
  {
    Icon: ShieldCheck,
    title: "QA & Testing",
    desc: "Rigorous quality assurance processes ensure every solution we deliver is free of defects and performs as intended. We conduct thorough testing and validation to guarantee optimal functionality.",
  },
  {
    Icon: HeadphonesIcon,
    title: "IT Consulting & Support",
    desc: "From initial conceptualization through to continuous support, we ensure your technological needs are met with precision. Our team is always ready with technical assistance, updates, and enhancements.",
  },
];

const STATS = [
  { value: "34+",  label: "Projects Delivered" },
  { value: "18+",  label: "Clients Worldwide"  },
  { value: "6",    label: "Specialist Teams"   },
  { value: "100%", label: "Quality Assured"    },
];

const STEPS = [
  {
    num: "01", title: "Consultation",
    desc: "We begin by understanding your business, goals, and challenges. Through detailed consultations, we gather insights that guide the development of tailored solutions.",
  },
  {
    num: "02", title: "Conceptualization",
    desc: "Based on the consultation, we conceptualize a solution that aligns with your objectives — involving brainstorming, research, and the creation of a clear project roadmap.",
  },
  {
    num: "03", title: "Development",
    desc: "Our development phase is marked by collaboration and transparency. Using agile methodologies, we ensure flexibility and adaptability throughout, allowing for adjustments as needed.",
  },
  {
    num: "04", title: "Quality Assurance",
    desc: "Quality is paramount at Glitzern. Our rigorous QA processes ensure every solution is free of defects and performs as intended through thorough testing and validation.",
  },
  {
    num: "05", title: "Deployment",
    desc: "Upon successful testing, we proceed with deployment. We handle all aspects of implementation, ensuring a seamless transition and minimal disruption to your operations.",
  },
  {
    num: "06", title: "Support & Maintenance",
    desc: "Our commitment extends beyond deployment. We provide ongoing support and maintenance to keep your solutions up-to-date, secure, and running smoothly at all times.",
  },
];

const WHY = [
  {
    Icon: DollarSign,
    title: "Quality at Affordable Cost",
    desc: "High-quality services shouldn't come with a high price tag. Our pricing models are transparent and competitive, ensuring you receive the best value for your investment regardless of budget.",
  },
  {
    Icon: BadgeCheck,
    title: "Full Project Management",
    desc: "We follow a structured approach to project management — ensuring timely delivery and adherence to budget. From initial planning to final deployment, we keep you informed at every stage.",
  },
  {
    Icon: HeadphonesIcon,
    title: "Exceptional Customer Support",
    desc: "Our relationship with clients doesn't end with project delivery. We offer comprehensive after-sales support to ensure your solutions continue to perform optimally long after launch.",
  },
  {
    Icon: Star,
    title: "Commitment to Excellence",
    desc: "Exceeding client expectations is at the core of our values. Our commitment to excellence is reflected in our meticulous attention to detail, rigorous quality control, and relentless pursuit of innovation.",
  },
];

const CLIENTS = [
  "ICICI Bank", "Aircel", "Yes Bank", "Office 360 Degree", "SGS",
  "GudMedic", "Vetha", "Ckvin", "Stop Over", "Jaya",
  "Unison", "TL Transporter", "MK Bottle", "RCBN",
  "PNP Oracle Support", "JM Computer Service", "Cogitoergosum", "WS Publication",
];

const TECH = [
  "React", "Next.js", "Flutter", "Node.js", "Python", "TypeScript",
  "AWS", "Docker", "MongoDB", "PostgreSQL", "React Native", "GraphQL", "Swift", "Kotlin",
];

const NAV_LINKS = ["Services", "Process", "Clients", "About", "Contact"];

// ─── PAGE ─────────────────────────────────────────────────────────────────────

export default function Page() {
  const [scrolled,     setScrolled]     = useState(false);
  const [menuOpen,     setMenuOpen]     = useState(false);
  const [form,         setForm]         = useState({ name: "", email: "", project: "", message: "" });
  const [sent,         setSent]         = useState(false);
  const [loading,      setLoading]      = useState(false);
  const [formError,    setFormError]    = useState<string | null>(null);
  const [captchaToken, setCaptchaToken] = useState<string | null>(null);
  const captchaRef = useRef<HCaptcha>(null);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  const go = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  const closeMenu = (id: string) => {
    setMenuOpen(false);
    go(id);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!captchaToken) {
      setFormError("Please complete the CAPTCHA.");
      return;
    }

    setLoading(true);
    setFormError(null);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, captchaToken }),
      });

      const data = await res.json();

      if (!res.ok) {
        setFormError(data.error ?? "Something went wrong. Please try again.");
        captchaRef.current?.resetCaptcha();
        setCaptchaToken(null);
        return;
      }

      setSent(true);
    } catch {
      setFormError("Network error. Please check your connection and try again.");
      captchaRef.current?.resetCaptcha();
      setCaptchaToken(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Outfit:wght@300;400;500;600;700&display=swap');

        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        html { scroll-behavior: smooth; -webkit-font-smoothing: antialiased; }
        body { overflow-x: hidden; }

        :root {
          --navy:      #1B2B6E;
          --navy-deep: #111D52;
          --cyan:      #00AEEF;
          --cyan-dark: #0090C8;
          --cyan-soft: #E6F6FD;
          --bg:        #FFFFFF;
          --bg-subtle: #F5F8FF;
          --bg-mid:    #EEF2FB;
          --text:      #1B2B6E;
          --text-body: #3D4E7A;
          --text-muted:#7080A8;
          --border:    #DDE3F5;
        }

        @keyframes fadeUp    { from { opacity:0; transform:translateY(24px); } to { opacity:1; transform:translateY(0); } }
        @keyframes marquee   { from { transform:translateX(0); } to { transform:translateX(-50%); } }
        @keyframes pulseRing { 0%,100% { transform:scale(1); opacity:.35; } 50% { transform:scale(1.12); opacity:.6; } }

        .a1 { animation: fadeUp .65s .05s both; }
        .a2 { animation: fadeUp .65s .18s both; }
        .a3 { animation: fadeUp .65s .30s both; }
        .a4 { animation: fadeUp .65s .42s both; }
        .a5 { animation: fadeUp .65s .54s both; }

        /* ── NAV LINKS ── */
        .nav-link {
          font-size:14px; font-weight:600; color:var(--text-muted);
          cursor:pointer; transition:color .18s; font-family:'Outfit',sans-serif;
        }
        .nav-link:hover { color:var(--navy); }

        /* ── BUTTONS ── */
        .btn-primary {
          background: linear-gradient(135deg, var(--cyan) 0%, var(--cyan-dark) 100%);
          color:#fff; border:none; border-radius:10px;
          padding:13px 28px; font-size:15px; font-weight:700;
          font-family:'Outfit',sans-serif; cursor:pointer;
          transition:all .22s; box-shadow:0 4px 18px rgba(0,174,239,.28);
          -webkit-tap-highlight-color: transparent;
        }
        .btn-primary:hover { transform:translateY(-2px); box-shadow:0 8px 28px rgba(0,174,239,.42); }
        .btn-primary:active { transform:translateY(0); }
        .btn-primary:disabled { opacity:0.7; cursor:not-allowed; transform:none; }

        .btn-outline {
          background:transparent; color:var(--navy);
          border:2px solid var(--border); border-radius:10px;
          padding:12px 28px; font-size:15px; font-weight:600;
          font-family:'Outfit',sans-serif; cursor:pointer; transition:all .22s;
          -webkit-tap-highlight-color: transparent;
        }
        .btn-outline:hover { border-color:var(--cyan); color:var(--cyan-dark); background:var(--cyan-soft); }

        /* ── CARDS ── */
        .svc-card {
          background:#fff; border:1.5px solid var(--border);
          border-radius:16px; padding:30px 26px;
          transition:all .26s; position:relative; overflow:hidden;
        }
        .svc-card::before {
          content:''; position:absolute; top:0; left:0; right:0; height:3px;
          background:linear-gradient(90deg,var(--cyan),var(--navy));
          transform:scaleX(0); transform-origin:left; transition:transform .3s;
        }
        .svc-card:hover { transform:translateY(-6px); box-shadow:0 16px 44px rgba(27,43,110,.1); border-color:rgba(0,174,239,.3); }
        .svc-card:hover::before { transform:scaleX(1); }

        .step-card {
          background:#fff; border:1.5px solid var(--border); border-radius:16px;
          padding:24px 22px; transition:all .24s; display:flex; gap:18px; align-items:flex-start;
        }
        .step-card:hover { border-color:var(--cyan); box-shadow:0 8px 28px rgba(0,174,239,.1); }

        .why-card {
          background:var(--bg-subtle); border:1.5px solid var(--border); border-radius:16px;
          padding:28px 26px; transition:all .24s;
        }
        .why-card:hover { background:#fff; border-color:rgba(0,174,239,.4); box-shadow:0 8px 28px rgba(27,43,110,.08); }

        /* ── CHIPS ── */
        .client-chip {
          background:#fff; border:1.5px solid var(--border); border-radius:100px;
          padding:10px 22px; font-size:13.5px; font-weight:600;
          color:var(--text-body); font-family:'Outfit',sans-serif;
          transition:all .2s; white-space:nowrap;
        }
        .client-chip:hover { border-color:var(--cyan); color:var(--navy); background:var(--cyan-soft); }

        .tech-b {
          background:#fff; border:1.5px solid var(--border); border-radius:100px;
          padding:8px 22px; font-size:13px; font-weight:600;
          color:var(--text-body); white-space:nowrap; font-family:'Outfit',sans-serif;
        }

        /* ── FORM ──
           font-size MUST be 16px to prevent iOS Safari from
           auto-zooming when an input receives focus.        */
        .f-input {
          width:100%; background:#fff; border:1.5px solid var(--border); border-radius:10px;
          padding:13px 16px; color:var(--text); font-size:16px;
          font-family:'Outfit',sans-serif; outline:none;
          transition:border-color .2s, box-shadow .2s;
        }
        .f-input:focus { border-color:var(--cyan); box-shadow:0 0 0 3px rgba(0,174,239,.12); }
        .f-input::placeholder { color:#B0BBCE; }

        /* ── LABELS ── */
        .sec-label {
          font-size:12px; font-weight:700; letter-spacing:.1em; text-transform:uppercase;
          color:var(--cyan-dark); font-family:'Outfit',sans-serif;
        }

        .grad {
          background:linear-gradient(135deg,var(--navy) 0%,var(--cyan) 100%);
          -webkit-background-clip:text; -webkit-text-fill-color:transparent; background-clip:text;
        }

        /* ── GRIDS ── */
        .g3  { display:grid; grid-template-columns:repeat(3,1fr); gap:20px; }
        .g2  { display:grid; grid-template-columns:1fr 1fr; gap:18px; }
        .g4  { display:grid; grid-template-columns:repeat(4,1fr); gap:0; }
        .g2c { display:grid; grid-template-columns:1fr 1fr; gap:72px; align-items:center; }

        /* ════════════════════════════════════════════════════
           RESPONSIVE LAYOUT CLASSES
           These must live in CSS (not inline style props) so
           that media queries can actually override them.
           Inline styles have higher specificity than any CSS
           rule, including !important, so font-size, padding,
           and flex-direction are intentionally kept here.
        ════════════════════════════════════════════════════ */

        /* Section padding — overridden per breakpoint below */
        .sec-pad { padding: 96px 6%; }

        /* Section headings — font-size overridden per breakpoint */
        .sec-h {
          font-family: 'Plus Jakarta Sans', sans-serif;
          font-size: 42px;
          font-weight: 800;
          letter-spacing: -1.2px;
          color: var(--navy);
        }

        /* Hero heading */
        .hero-h {
          font-family: 'Plus Jakarta Sans', sans-serif;
          font-size: 64px;
          font-weight: 800;
          letter-spacing: -2px;
        }

        /* Mission banner — padding overridden per breakpoint */
        .mission-banner {
          background: linear-gradient(135deg, var(--navy) 0%, #2D3F8A 100%);
          border-radius: 20px;
          padding: 44px 48px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 28px;
        }

        /* Form card — padding overridden per breakpoint */
        .form-card {
          background: #fff;
          border-radius: 20px;
          padding: 44px 40px;
          border: 1.5px solid var(--border);
          box-shadow: 0 6px 32px rgba(27,43,110,.07);
        }

        /* Contact info pills */
        .contact-pills {
          margin-top: 32px;
          display: flex;
          gap: 24px;
          flex-wrap: wrap;
          justify-content: center;
        }

        /* Stats strip */
        .stats-strip {
          background: #fff;
          border: 1.5px solid var(--border);
          border-radius: 16px;
          overflow: hidden;
          max-width: 720px;
          width: 100%;
          box-shadow: 0 4px 24px rgba(27,43,110,.08);
        }

        /* Footer */
        .footer-inner {
          display: flex;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 36px;
          margin-bottom: 40px;
        }
        .footer-cols {
          display: flex;
          gap: 56px;
          flex-wrap: wrap;
        }
        .footer-legal {
          border-top: 1px solid rgba(255,255,255,.08);
          padding-top: 24px;
          display: flex;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 10px;
        }

        /* ════════════════════════════════════════════════════
           HAMBURGER + MOBILE MENU
        ════════════════════════════════════════════════════ */
        .hamburger {
          display: none;
          flex-direction: column;
          justify-content: center;
          gap: 5px;
          cursor: pointer;
          padding: 8px;
          background: none;
          border: none;
          -webkit-tap-highlight-color: transparent;
        }
        .hamburger span {
          display: block;
          width: 24px;
          height: 2px;
          background: var(--navy);
          border-radius: 2px;
          transition: transform 0.25s, opacity 0.2s;
        }

        .mob-menu {
          display: none;
          position: fixed;
          top: 68px;
          left: 0;
          right: 0;
          background: rgba(255,255,255,0.99);
          -webkit-backdrop-filter: blur(16px);
          backdrop-filter: blur(16px);
          border-bottom: 1px solid var(--border);
          padding: 8px 6% 20px;
          z-index: 299;
          flex-direction: column;
          box-shadow: 0 8px 32px rgba(27,43,110,.12);
          overflow-y: auto;
          max-height: calc(100vh - 68px);
        }
        .mob-menu.open { display: flex; }

        .mob-link {
          font-size: 17px;
          font-weight: 600;
          color: var(--text-body);
          padding: 15px 0;
          cursor: pointer;
          border-bottom: 1px solid var(--border);
          font-family: 'Outfit', sans-serif;
          transition: color 0.2s;
          -webkit-tap-highlight-color: transparent;
        }
        .mob-link:active { color: var(--cyan-dark); }

        /* ════════════════════════════════════════════════════
           BREAKPOINT 960px — tablet / large phone landscape
        ════════════════════════════════════════════════════ */
        @media(max-width:960px){
          .g3  { grid-template-columns:1fr 1fr; }
          .g2c { grid-template-columns:1fr; gap:40px; }
          .g4  { grid-template-columns:repeat(2,1fr); }

          .hide-m   { display:none !important; }
          .hamburger{ display:flex; }

          .sec-pad       { padding: 64px 6%; }
          .sec-h         { font-size: 34px; letter-spacing: -0.8px; }
          .hero-h        { font-size: 42px; letter-spacing: -1px; }
          .mission-banner{ padding: 32px 28px; }
          .form-card     { padding: 32px 24px; }
          .footer-inner  { flex-direction: column; gap: 28px; }
          .footer-cols   { gap: 36px; }
        }

        /* ════════════════════════════════════════════════════
           BREAKPOINT 580px — small phones
        ════════════════════════════════════════════════════ */
        @media(max-width:580px){
          .g3  { grid-template-columns:1fr; }
          .g2  { grid-template-columns:1fr; }

          .sec-pad        { padding: 52px 5%; }
          .sec-h          { font-size: 27px; letter-spacing: -0.3px; }
          .hero-h         { font-size: 32px; letter-spacing: -0.5px; }
          .mission-banner { padding: 24px 18px; }
          .form-card      { padding: 24px 16px; }
          .contact-pills  { flex-direction: column; align-items: flex-start; gap: 12px; }
          .footer-cols    { flex-direction: column; gap: 20px; }
          .footer-legal   { flex-direction: column; gap: 6px; }
        }
      `}</style>

      <div style={{ fontFamily:"'Outfit',sans-serif", background:"var(--bg)", color:"var(--text)", overflowX:"hidden" }}>

        {/* ══ NAV ══ */}
        <nav style={{
          position:"fixed", top:0, left:0, right:0, zIndex:300,
          height:68, padding:"0 6%",
          display:"flex", alignItems:"center", justifyContent:"space-between",
          background: scrolled ? "rgba(255,255,255,.97)" : "rgba(255,255,255,.9)",
          backdropFilter:"blur(16px)",
          WebkitBackdropFilter:"blur(16px)",
          borderBottom: scrolled ? "1px solid var(--border)" : "1px solid transparent",
          boxShadow: scrolled ? "0 2px 20px rgba(27,43,110,.07)" : "none",
          transition:"all .3s",
        }}>
          <div
            style={{ display:"flex", alignItems:"center", gap:10, cursor:"pointer", flexShrink:0 }}
            onClick={() => go("home")}
          >
            <Image
              src="/glitzern-logo-no-bg-2.png"
              alt="Glitzern Technology"
              width={80}
              height={80}
              style={{ objectFit:"contain" }}
              priority
            />
            <span style={{ fontFamily:"'Plus Jakarta Sans',sans-serif", fontWeight:800, fontSize:16.5, letterSpacing:"-.3px" }}>
              <span style={{ color:"var(--navy)" }}>glit</span>
              <span style={{ color:"var(--cyan)" }}>zern</span>
              <span style={{ color:"var(--text-muted)", fontSize:13, fontWeight:500, marginLeft:5 }}>technology</span>
            </span>
          </div>

          {/* Desktop links — hidden on mobile */}
          <div className="hide-m" style={{ display:"flex", gap:36 }}>
            {NAV_LINKS.map(l => (
              <span key={l} className="nav-link" onClick={() => go(l.toLowerCase())}>{l}</span>
            ))}
          </div>

          {/* Desktop CTA — hidden on mobile */}
          <button
            className="btn-primary hide-m"
            style={{ padding:"10px 22px", fontSize:13.5 }}
            onClick={() => go("contact")}
          >
            Get in Touch
          </button>

          {/* Hamburger — hidden on desktop, visible on mobile */}
          <button
            className="hamburger"
            onClick={() => setMenuOpen(m => !m)}
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
          >
            <span style={menuOpen ? { transform:"rotate(45deg) translate(5px,5px)" }  : {}} />
            <span style={menuOpen ? { opacity:0 }                                     : {}} />
            <span style={menuOpen ? { transform:"rotate(-45deg) translate(5px,-5px)" } : {}} />
          </button>
        </nav>

        {/* ══ MOBILE MENU DRAWER ══ */}
        <nav className={`mob-menu${menuOpen ? " open" : ""}`} aria-label="Mobile navigation">
          {NAV_LINKS.map(l => (
            <span key={l} className="mob-link" onClick={() => closeMenu(l.toLowerCase())}>
              {l}
            </span>
          ))}
          <button
            className="btn-primary"
            style={{ marginTop:12, width:"100%" }}
            onClick={() => closeMenu("contact")}
          >
            Get in Touch
          </button>
        </nav>

        {/* ══ HERO ══ */}
        <section id="home" style={{
          minHeight:"100vh", position:"relative",
          display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center",
          padding:"120px 6% 80px", textAlign:"center",
          background:"linear-gradient(170deg,#F0F5FF 0%,#FFFFFF 55%,#E8F7FD 100%)",
          overflow:"hidden",
        }}>
          {/* Decorative rings */}
          {[{s:460,t:"-80px",r:"-80px"},{s:300,t:"-40px",r:"-40px"}].map((ring,i) => (
            <div key={i} style={{
              position:"absolute", width:ring.s, height:ring.s, borderRadius:"50%",
              top:ring.t, right:ring.r,
              border:`1.5px solid rgba(0,174,239,${i===0 ? .14 : .08})`,
              pointerEvents:"none",
              animation: i===0 ? "pulseRing 8s ease-in-out infinite" : "none",
            }} />
          ))}
          <div style={{
            position:"absolute", bottom:"-60px", left:"-60px", width:380, height:380,
            borderRadius:"50%", border:"1.5px solid rgba(0,174,239,.1)",
            pointerEvents:"none", animation:"pulseRing 10s ease-in-out infinite reverse",
          }} />
          <div style={{
            position:"absolute", inset:0, pointerEvents:"none",
            backgroundImage:"radial-gradient(circle,rgba(27,43,110,.06) 1px,transparent 1px)",
            backgroundSize:"32px 32px",
          }} />

          {/* Badge */}
          <div className="a1" style={{
            display:"inline-flex", alignItems:"center", gap:8,
            background:"rgba(0,174,239,.08)", border:"1.5px solid rgba(0,174,239,.22)",
            borderRadius:100, padding:"7px 18px", marginBottom:32,
            fontSize:13, fontWeight:600, color:"var(--cyan-dark)",
            flexWrap:"wrap", justifyContent:"center",
          }}>
            <span style={{ width:7, height:7, borderRadius:"50%", background:"var(--cyan)", display:"inline-block", flexShrink:0 }} />
            Premier Technology Solutions Provider · Serving Clients Worldwide
          </div>

          {/* hero-h carries font-size so breakpoints can override it */}
          <h1
            className="a2 hero-h"
            style={{ lineHeight:1.1, color:"var(--navy)", maxWidth:820, marginBottom:24 }}
          >
            Your Potential.{" "}
            <span className="grad">Our Passion.</span>
            <br />We Make IT Happen.
          </h1>

          <p className="a3" style={{
            fontSize:18, color:"var(--text-body)", maxWidth:560,
            lineHeight:1.75, marginBottom:42, fontWeight:400,
          }}>
            Glitzern Technology is your trusted partner throughout every stage of the software
            development lifecycle — from initial conceptualization and consulting to comprehensive
            development and continuous support.
          </p>

          <div className="a4" style={{ display:"flex", gap:14, flexWrap:"wrap", justifyContent:"center", marginBottom:72 }}>
            <button className="btn-primary" onClick={() => go("contact")}>Start Your Project →</button>
            <button className="btn-outline" onClick={() => go("services")}>Explore Services</button>
          </div>

          {/* stats-strip carries max-width / border / shadow via CSS class */}
          <div className="a5 g4 stats-strip">
            {STATS.map((s,i) => (
              <div key={i} style={{
                padding:"22px 10px", textAlign:"center",
                borderRight: i < STATS.length-1 ? "1px solid var(--border)" : "none",
              }}>
                <div style={{
                  fontFamily:"'Plus Jakarta Sans',sans-serif", fontSize:30, fontWeight:800,
                  background:"linear-gradient(135deg,var(--navy),var(--cyan))",
                  WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent",
                }}>{s.value}</div>
                <div style={{
                  fontSize:11.5, color:"var(--text-muted)", marginTop:4,
                  fontWeight:600, textTransform:"uppercase", letterSpacing:".06em",
                }}>
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ══ SERVICES ══ */}
        <section id="services" className="sec-pad" style={{ background:"var(--bg-subtle)" }}>
          <div style={{ maxWidth:1160, margin:"0 auto" }}>
            <div style={{ textAlign:"center", marginBottom:52 }}>
              <span className="sec-label">What We Do</span>
              {/* sec-h carries font-size so breakpoints can override it */}
              <h2 className="sec-h" style={{ marginTop:10, marginBottom:14 }}>
                End-to-End Technology Services
              </h2>
              <p style={{ fontSize:16.5, color:"var(--text-body)", maxWidth:520, margin:"0 auto", lineHeight:1.7 }}>
                Whether you&apos;re a start-up seeking to make your mark or an established business
                enhancing your digital presence — we have a solution for you.
              </p>
            </div>
            <div className="g3">
              {SERVICES.map((s,i) => (
                <div key={i} className="svc-card">
                  <div style={{
                    width:48, height:48, borderRadius:12, marginBottom:20,
                    background:"linear-gradient(135deg,rgba(0,174,239,.1),rgba(27,43,110,.07))",
                    display:"flex", alignItems:"center", justifyContent:"center",
                    color:"var(--cyan)",
                  }}>
                    <s.Icon size={22} strokeWidth={1.8} />
                  </div>
                  <h3 style={{ fontFamily:"'Plus Jakarta Sans',sans-serif", fontSize:17, fontWeight:700, color:"var(--navy)", marginBottom:10 }}>
                    {s.title}
                  </h3>
                  <p style={{ fontSize:14.5, color:"var(--text-body)", lineHeight:1.68 }}>{s.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ══ PROCESS ══ */}
        <section id="process" className="sec-pad" style={{ background:"var(--bg)" }}>
          <div style={{ maxWidth:1160, margin:"0 auto" }} className="g2c">
            <div>
              <span className="sec-label">How We Work</span>
              <h2 className="sec-h" style={{ lineHeight:1.15, marginTop:10, marginBottom:18 }}>
                Our Process
              </h2>
              <p style={{ fontSize:16, color:"var(--text-body)", lineHeight:1.75, marginBottom:34 }}>
                A structured, transparent six-step delivery model — from understanding your goals
                all the way through to ongoing support. We keep you informed and involved at every
                stage, making the process smooth and hassle-free.
              </p>
              <button className="btn-primary" onClick={() => go("contact")}>Discuss Your Project →</button>
            </div>
            <div style={{ display:"flex", flexDirection:"column", gap:14 }}>
              {STEPS.map((s,i) => (
                <div key={i} className="step-card">
                  <div style={{
                    flexShrink:0, width:42, height:42, borderRadius:11,
                    background: i%2===0
                      ? "linear-gradient(135deg,var(--cyan),var(--navy))"
                      : "var(--bg-mid)",
                    display:"flex", alignItems:"center", justifyContent:"center",
                    fontFamily:"'Plus Jakarta Sans',sans-serif", fontWeight:800, fontSize:12,
                    color: i%2===0 ? "#fff" : "var(--navy)",
                  }}>{s.num}</div>
                  <div>
                    <h4 style={{ fontFamily:"'Plus Jakarta Sans',sans-serif", fontSize:16, fontWeight:700, color:"var(--navy)", marginBottom:6 }}>
                      {s.title}
                    </h4>
                    <p style={{ fontSize:14, color:"var(--text-body)", lineHeight:1.65 }}>{s.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ══ WHY GLITZERN ══ */}
        <section id="about" className="sec-pad" style={{ background:"var(--bg-mid)" }}>
          <div style={{ maxWidth:1160, margin:"0 auto" }}>
            <div style={{ textAlign:"center", marginBottom:52 }}>
              <span className="sec-label">Why Choose Us</span>
              <h2 className="sec-h" style={{ marginTop:10, marginBottom:12 }}>
                Why Choose Glitzern?
              </h2>
              <p style={{ fontSize:16.5, color:"var(--text-body)", maxWidth:500, margin:"0 auto", lineHeight:1.7 }}>
                We believe every business deserves the best technology solutions to thrive in
                today&apos;s competitive market — at a price that makes sense.
              </p>
            </div>
            <div className="g2">
              {WHY.map((w,i) => (
                <div key={i} className="why-card">
                  <div style={{
                    width:44, height:44, borderRadius:12, marginBottom:18,
                    background:"#fff", border:"1.5px solid var(--border)",
                    display:"flex", alignItems:"center", justifyContent:"center",
                    color:"var(--cyan)", boxShadow:"0 2px 10px rgba(27,43,110,.07)",
                  }}>
                    <w.Icon size={20} strokeWidth={1.8} />
                  </div>
                  <h3 style={{ fontFamily:"'Plus Jakarta Sans',sans-serif", fontSize:17, fontWeight:700, color:"var(--navy)", marginBottom:10 }}>
                    {w.title}
                  </h3>
                  <p style={{ fontSize:14.5, color:"var(--text-body)", lineHeight:1.68 }}>{w.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ══ TRUSTED CLIENTS ══ */}
        <section id="clients" className="sec-pad" style={{ background:"var(--bg)" }}>
          <div style={{ maxWidth:1160, margin:"0 auto" }}>
            <div style={{ textAlign:"center", marginBottom:52 }}>
              <span className="sec-label">Our Clients</span>
              <h2 className="sec-h" style={{ marginTop:10, marginBottom:12 }}>
                Trusted by Businesses Worldwide
              </h2>
              <p style={{ fontSize:16.5, color:"var(--text-body)", maxWidth:520, margin:"0 auto", lineHeight:1.7 }}>
                From start-ups to established enterprises — our client-centric approach has earned
                us a reputation for reliability, innovation, and excellence across industries worldwide.
              </p>
            </div>

            <div style={{ display:"flex", flexWrap:"wrap", gap:12, justifyContent:"center", marginBottom:52 }}>
              {CLIENTS.map((c,i) => (
                <span key={i} className="client-chip">{c}</span>
              ))}
            </div>

            {/* mission-banner carries padding via CSS class */}
            <div className="mission-banner">
              <div style={{ maxWidth:580 }}>
                <p style={{
                  fontFamily:"'Plus Jakarta Sans',sans-serif", fontSize:22, fontWeight:700,
                  color:"#fff", lineHeight:1.5, marginBottom:12,
                }}>
                  &ldquo;Your Potential. Our Passion. We Make IT Happen.&rdquo;
                </p>
                <p style={{ fontSize:15, color:"rgba(255,255,255,.6)", lineHeight:1.7 }}>
                  Our mission is to empower businesses of every size with high-quality, customized
                  technology solutions at affordable prices — ensuring satisfaction regardless of
                  project size or budget.
                </p>
              </div>
              <button className="btn-primary" style={{ flexShrink:0 }} onClick={() => go("contact")}>
                Work With Us →
              </button>
            </div>
          </div>
        </section>

        {/* ══ TECH MARQUEE ══ */}
        <section style={{
          padding:"56px 0", background:"var(--bg-subtle)", overflow:"hidden",
          borderTop:"1px solid var(--border)", borderBottom:"1px solid var(--border)",
        }}>
          <p style={{
            textAlign:"center", fontSize:11, fontWeight:700, letterSpacing:".12em",
            textTransform:"uppercase", color:"var(--text-muted)", marginBottom:28,
          }}>
            Technologies We Work With
          </p>
          <div style={{
            display:"flex", overflow:"hidden",
            maskImage:"linear-gradient(to right,transparent,black 10%,black 90%,transparent)",
            WebkitMaskImage:"linear-gradient(to right,transparent,black 10%,black 90%,transparent)",
          }}>
            <div style={{ display:"flex", gap:12, animation:"marquee 28s linear infinite", width:"max-content" }}>
              {[...TECH,...TECH].map((t,i) => <span key={i} className="tech-b">{t}</span>)}
            </div>
          </div>
        </section>

        {/* ══ CONTACT ══ */}
        <section id="contact" className="sec-pad" style={{ background:"var(--bg)" }}>
          <div style={{ maxWidth:760, margin:"0 auto" }}>
            <div style={{ textAlign:"center", marginBottom:52 }}>
              <span className="sec-label">Contact Us</span>
              <h2 className="sec-h" style={{ marginTop:10, marginBottom:14 }}>
                Ready to Take Your Business to the Next Level?
              </h2>
              <p style={{ fontSize:16.5, color:"var(--text-body)", lineHeight:1.7 }}>
                Contact Glitzern Technology today to discuss your project requirements and discover
                how we can help you achieve your goals.
              </p>
            </div>

            {sent ? (
              <div style={{
                textAlign:"center", padding:"64px 40px",
                background:"#fff", border:"1.5px solid rgba(0,174,239,.3)",
                borderRadius:20, boxShadow:"0 8px 32px rgba(0,174,239,.1)",
              }}>
                <div style={{
                  width:64, height:64, borderRadius:"50%",
                  background:"linear-gradient(135deg,var(--cyan),var(--navy))",
                  display:"flex", alignItems:"center", justifyContent:"center",
                  fontSize:26, margin:"0 auto 20px", color:"#fff",
                }}>✓</div>
                <h3 style={{ fontFamily:"'Plus Jakarta Sans',sans-serif", fontSize:24, fontWeight:700, color:"var(--navy)", marginBottom:12 }}>
                  Message Sent!
                </h3>
                <p style={{ color:"var(--text-body)" }}>
                  Our team will be in touch within 24 hours. We look forward to working with you.
                </p>
              </div>
            ) : (
              /* form-card carries padding via CSS class */
              <div className="form-card">
                <form onSubmit={handleSubmit} style={{ display:"flex", flexDirection:"column", gap:18 }}>
                  <div className="g2">
                    <div>
                      <label style={{ display:"block", fontSize:12, fontWeight:700, color:"var(--text-muted)", marginBottom:8, textTransform:"uppercase", letterSpacing:".07em" }}>
                        Full Name
                      </label>
                      <input
                        className="f-input" type="text" required placeholder="Your name"
                        value={form.name} onChange={e => setForm({...form, name:e.target.value})}
                      />
                    </div>
                    <div>
                      <label style={{ display:"block", fontSize:12, fontWeight:700, color:"var(--text-muted)", marginBottom:8, textTransform:"uppercase", letterSpacing:".07em" }}>
                        Email Address
                      </label>
                      <input
                        className="f-input" type="email" required placeholder="you@company.com"
                        value={form.email} onChange={e => setForm({...form, email:e.target.value})}
                      />
                    </div>
                  </div>

                  <div>
                    <label style={{ display:"block", fontSize:12, fontWeight:700, color:"var(--text-muted)", marginBottom:8, textTransform:"uppercase", letterSpacing:".07em" }}>
                      Project Type
                    </label>
                    <input
                      className="f-input" type="text"
                      placeholder="e.g. Mobile App, Web Design, Custom Software"
                      value={form.project} onChange={e => setForm({...form, project:e.target.value})}
                    />
                  </div>

                  <div>
                    <label style={{ display:"block", fontSize:12, fontWeight:700, color:"var(--text-muted)", marginBottom:8, textTransform:"uppercase", letterSpacing:".07em" }}>
                      Tell Us About Your Project
                    </label>
                    <textarea
                      className="f-input" required rows={5}
                      placeholder="Describe your goals, requirements, and ideal timeline..."
                      style={{ resize:"vertical" }}
                      value={form.message} onChange={e => setForm({...form, message:e.target.value})}
                    />
                  </div>

                  <HCaptcha
                    sitekey={process.env.NEXT_PUBLIC_HCAPTCHA_SITE_KEY!}
                    onVerify={(token) => setCaptchaToken(token)}
                    onExpire={() => setCaptchaToken(null)}
                    ref={captchaRef}
                    theme="light"
                  />

                  {formError && (
                    <p style={{ fontSize:13.5, color:"#e05252", fontWeight:500, marginTop:-4 }}>
                      {formError}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="btn-primary"
                    style={{ padding:"15px", fontSize:16, marginTop:4 }}
                    disabled={loading}
                  >
                    {loading ? "Sending…" : "Send Message →"}
                  </button>
                </form>
              </div>
            )}

            {/* contact-pills stacks to column on mobile via CSS class */}
            <div className="contact-pills">
              {[
                { icon:"📍", text:"No:18/19, Nesavalar Coloni, Thuraiyur, Trichy — 621010" },
                { icon:"⏱",  text:"Response within 24 hours" },
              ].map((c,i) => (
                <div key={i} style={{
                  display:"flex", alignItems:"flex-start", gap:8,
                  fontSize:14, color:"var(--text-body)", fontWeight:500,
                }}>
                  <span style={{ flexShrink:0, marginTop:1 }}>{c.icon}</span>
                  {c.text}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ══ FOOTER ══ */}
        <footer style={{ padding:"48px 6% 32px", background:"var(--navy-deep)" }}>
          <div style={{ maxWidth:1160, margin:"0 auto" }}>

            {/* footer-inner stacks to column on ≤960px via CSS class */}
            <div className="footer-inner">
              <div style={{ maxWidth:320 }}>
                <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:16 }}>
                  <Image
                    src="/glitzern-logo-no-bg-2.png"
                    alt="Glitzern Technology"
                    width={50}
                    height={20}
                    style={{ objectFit:"contain" }}
                    priority
                  />
                  <span style={{ fontFamily:"'Plus Jakarta Sans',sans-serif", fontWeight:800, fontSize:15.5 }}>
                    <span style={{ color:"#fff" }}>glit</span>
                    <span style={{ color:"var(--cyan)" }}>zern</span>
                    <span style={{ color:"rgba(255,255,255,.45)", fontSize:12, fontWeight:500, marginLeft:4 }}>technology</span>
                  </span>
                </div>
                <p style={{ fontSize:13.5, color:"rgba(255,255,255,.4)", lineHeight:1.75, marginBottom:12 }}>
                  No:18/19, Nesavalar Coloni,<br />
                  Malayappan Salai, Thuraiyur,<br />
                  Trichy — 621010, India
                </p>
                <p style={{ fontSize:13, color:"rgba(255,255,255,.25)", fontStyle:"italic" }}>
                  &ldquo;Your Potential. Our Passion. We Make IT Happen.&rdquo;
                </p>
              </div>

              {/* footer-cols stacks to column on ≤580px via CSS class */}
              <div className="footer-cols">
                {[
                  {
                    label: "Services",
                    items: ["Customized Web Design","Web Development","Custom Software","Mobile App Development","QA & Testing","IT Consulting"],
                  },
                  {
                    label: "Company",
                    items: ["About Us","Our Process","Our Clients","Contact"],
                  },
                ].map(col => (
                  <div key={col.label}>
                    <p style={{ fontSize:11, fontWeight:700, letterSpacing:".1em", textTransform:"uppercase", color:"var(--cyan)", marginBottom:14 }}>
                      {col.label}
                    </p>
                    {col.items.map(item => (
                      <p
                        key={item}
                        style={{ fontSize:13.5, color:"rgba(255,255,255,.4)", marginBottom:9, cursor:"pointer", transition:"color .18s" }}
                        onMouseEnter={e => ((e.target as HTMLElement).style.color = "rgba(255,255,255,.8)")}
                        onMouseLeave={e => ((e.target as HTMLElement).style.color = "rgba(255,255,255,.4)")}
                      >
                        {item}
                      </p>
                    ))}
                  </div>
                ))}
              </div>
            </div>

            {/* footer-legal stacks to column on ≤580px via CSS class */}
            <div className="footer-legal">
              <p style={{ fontSize:13, color:"rgba(255,255,255,.25)" }}>
                © 2025 Glitzern Technology Pvt. Ltd. All rights reserved.
              </p>
              <p style={{ fontSize:13, color:"rgba(255,255,255,.25)" }}>
                Software Excellence · Ethical Practice · Global Standards
              </p>
            </div>

          </div>
        </footer>

      </div>
    </>
  );
}