import { useState, useEffect, useRef } from "react";

const NAV_LINKS = ["Home", "Services", "About", "Why Us", "Contact"];

const SERVICES = [
  {
    icon: "📊",
    title: "GST Filing",
    desc: "End-to-end GST compliance, timely returns, and reconciliation to keep your business penalty-free.",
    detail: "Monthly/Quarterly GSTR-1, GSTR-3B, Annual Returns, GST Audit",
  },
  {
    icon: "🏦",
    title: "Tax Planning",
    desc: "Strategic tax advisory that minimizes liability and maximizes savings — legally and intelligently.",
    detail: "Income Tax, Advance Tax, Tax Deduction Optimization, ITR Filing",
  },
  {
    icon: "🏢",
    title: "Company Registration",
    desc: "From sole proprietorship to private limited — we handle every step of your business formation.",
    detail: "Pvt Ltd, LLP, OPC, Partnership Firm, MSME Registration",
  },
  {
    icon: "💰",
    title: "Payroll Management",
    desc: "Accurate, compliant payroll processing with PF, ESI, and TDS handled precisely every month.",
    detail: "Salary Processing, PF/ESI, Form-16, TDS Compliance",
  },
  {
    icon: "📈",
    title: "Financial Consulting",
    desc: "Insight-driven financial guidance to help your business grow with confidence and clarity.",
    detail: "Financial Projections, Cash Flow Analysis, Business Advisory",
  },
  {
    icon: "📒",
    title: "Bookkeeping",
    desc: "Meticulous day-to-day records ensuring your books are always clean, current, and audit-ready.",
    detail: "Tally, Zoho Books, QuickBooks, Monthly MIS Reports",
  },
];

const STATS = [
  { value: "500+", label: "Clients Served" },
  { value: "₹50Cr+", label: "Tax Saved" },
  { value: "8+", label: "Years Experience" },
  { value: "99%", label: "Client Retention" },
];

const TESTIMONIALS = [
  {
    name: "Rajesh Gupta",
    role: "Director, Gupta Enterprises",
    text: "Their GST filing and tax planning saved us lakhs this year. Professional, responsive, and genuinely invested in our growth.",
    avatar: "RG",
  },
  {
    name: "Priya Sharma",
    role: "Founder, TechNova Solutions",
    text: "Handling our company registration and compliance has never been smoother. Highly recommend their services.",
    avatar: "PS",
  },
  {
    name: "Amit Verma",
    role: "MD, Verma Manufacturing",
    text: "The payroll and bookkeeping team is exceptional. Always accurate, always on time. We can focus on business while they handle the numbers.",
    avatar: "AV",
  },
];

const WHY_US = [
  { icon: "⚡", title: "Swift Turnaround", desc: "Filings done before deadlines — every single time, without chasing." },
  { icon: "🔒", title: "100% Confidential", desc: "Your financial data stays protected under strict professional ethics." },
  { icon: "🧠", title: "Expert Knowledge", desc: "Deep expertise across GST, Income Tax, Company Law and more." },
  { icon: "📞", title: "Direct Access", desc: "Speak directly with your accountant — no call centres, no delays." },
];

export default function AccountingFirm() {
  const [activeNav, setActiveNav] = useState("Home");
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeService, setActiveService] = useState<number | null>(null);
  const [contactForm, setContactForm] = useState({ name: "", email: "", phone: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const heroRef = useRef<HTMLDivElement>(null);
  const [visibleSections, setVisibleSections] = useState<Set<string>>(new Set());

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisibleSections((prev) => new Set([...prev, entry.target.id]));
          }
        });
      },
      { threshold: 0.15 }
    );
    document.querySelectorAll("section[id]").forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: "smooth" });
    setActiveNav(id);
    setMenuOpen(false);
  };

  const handleSubmit = () => {
    if (contactForm.name && contactForm.email) setSubmitted(true);
  };

  const isVisible = (id: string) => visibleSections.has(id);

  return (
    <div style={{ fontFamily: "'DM Sans', sans-serif", background: "#fff", color: "#0f1f3d", overflowX: "hidden" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600;700;900&family=DM+Sans:wght@300;400;500;600;700&display=swap');

        * { margin: 0; padding: 0; box-sizing: border-box; }
        :root {
          --navy: #0a1628;
          --blue: #1a3a6b;
          --mid-blue: #1e4d8c;
          --accent: #2563eb;
          --light-blue: #dbeafe;
          --gold: #c9a84c;
          --white: #ffffff;
          --grey: #f8fafc;
          --text-light: #64748b;
        }

        html { scroll-behavior: smooth; }

        .fade-up {
          opacity: 0;
          transform: translateY(40px);
          transition: all 0.7s cubic-bezier(0.22, 1, 0.36, 1);
        }
        .fade-up.visible {
          opacity: 1;
          transform: translateY(0);
        }
        .fade-up.delay-1 { transition-delay: 0.1s; }
        .fade-up.delay-2 { transition-delay: 0.2s; }
        .fade-up.delay-3 { transition-delay: 0.3s; }
        .fade-up.delay-4 { transition-delay: 0.4s; }
        .fade-up.delay-5 { transition-delay: 0.5s; }
        .fade-up.delay-6 { transition-delay: 0.6s; }

        .service-card {
          background: white;
          border: 1.5px solid #e2e8f0;
          border-radius: 16px;
          padding: 32px 28px;
          cursor: pointer;
          transition: all 0.3s ease;
          position: relative;
          overflow: hidden;
        }
        .service-card::before {
          content: '';
          position: absolute;
          top: 0; left: 0; right: 0;
          height: 3px;
          background: linear-gradient(90deg, var(--accent), var(--gold));
          transform: scaleX(0);
          transition: transform 0.3s ease;
        }
        .service-card:hover::before { transform: scaleX(1); }
        .service-card:hover {
          border-color: var(--accent);
          box-shadow: 0 20px 60px rgba(37, 99, 235, 0.12);
          transform: translateY(-4px);
        }

        .stat-card {
          text-align: center;
          padding: 32px 20px;
          border-radius: 16px;
          background: rgba(255,255,255,0.08);
          border: 1px solid rgba(255,255,255,0.15);
          backdrop-filter: blur(10px);
          transition: all 0.3s ease;
        }
        .stat-card:hover {
          background: rgba(255,255,255,0.15);
          transform: translateY(-4px);
        }

        .why-card {
          display: flex;
          gap: 20px;
          align-items: flex-start;
          padding: 28px;
          border-radius: 16px;
          border: 1.5px solid #e2e8f0;
          transition: all 0.3s ease;
          background: white;
        }
        .why-card:hover {
          border-color: var(--accent);
          box-shadow: 0 12px 40px rgba(37, 99, 235, 0.1);
        }

        .testimonial-card {
          background: white;
          border-radius: 20px;
          padding: 36px 32px;
          border: 1.5px solid #e2e8f0;
          transition: all 0.3s ease;
          position: relative;
        }
        .testimonial-card::before {
          content: '"';
          font-family: 'Playfair Display', serif;
          font-size: 80px;
          color: var(--light-blue);
          position: absolute;
          top: 10px;
          left: 24px;
          line-height: 1;
        }
        .testimonial-card:hover {
          box-shadow: 0 20px 60px rgba(37, 99, 235, 0.1);
          transform: translateY(-4px);
        }

        .btn-primary {
          background: linear-gradient(135deg, var(--accent), var(--mid-blue));
          color: white;
          border: none;
          padding: 14px 32px;
          border-radius: 8px;
          font-size: 15px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
          font-family: 'DM Sans', sans-serif;
        }
        .btn-primary:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 30px rgba(37, 99, 235, 0.4);
        }

        .btn-secondary {
          background: transparent;
          color: white;
          border: 2px solid rgba(255,255,255,0.6);
          padding: 14px 32px;
          border-radius: 8px;
          font-size: 15px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
          font-family: 'DM Sans', sans-serif;
        }
        .btn-secondary:hover {
          background: rgba(255,255,255,0.1);
          border-color: white;
        }

        .input-field {
          width: 100%;
          padding: 14px 18px;
          border: 1.5px solid #e2e8f0;
          border-radius: 10px;
          font-size: 15px;
          font-family: 'DM Sans', sans-serif;
          transition: border-color 0.2s;
          outline: none;
          color: var(--navy);
          background: white;
        }
        .input-field:focus { border-color: var(--accent); }

        .nav-link {
          cursor: pointer;
          font-size: 14px;
          font-weight: 500;
          padding: 8px 16px;
          border-radius: 6px;
          transition: all 0.2s ease;
          letter-spacing: 0.3px;
        }

        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        @keyframes pulse-ring {
          0% { transform: scale(0.9); opacity: 0.8; }
          100% { transform: scale(1.4); opacity: 0; }
        }
        @keyframes shimmer {
          0% { background-position: -200% 0; }
          100% { background-position: 200% 0; }
        }

        .hero-badge {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: rgba(255,255,255,0.1);
          border: 1px solid rgba(255,255,255,0.25);
          padding: 8px 18px;
          border-radius: 100px;
          font-size: 13px;
          font-weight: 500;
          color: rgba(255,255,255,0.9);
          backdrop-filter: blur(10px);
          margin-bottom: 24px;
        }

        .floating-card {
          position: absolute;
          background: white;
          border-radius: 16px;
          padding: 16px 20px;
          box-shadow: 0 20px 60px rgba(0,0,0,0.15);
          display: flex;
          align-items: center;
          gap: 12px;
          animation: float 4s ease-in-out infinite;
        }

        .grid-bg {
          background-image: linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px);
          background-size: 60px 60px;
        }
      `}</style>

      {/* NAVBAR */}
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 1000,
        padding: scrolled ? "12px 0" : "20px 0",
        background: scrolled ? "rgba(10, 22, 40, 0.97)" : "transparent",
        backdropFilter: scrolled ? "blur(20px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(255,255,255,0.08)" : "none",
        transition: "all 0.4s ease",
      }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 32px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{
              width: 38, height: 38, borderRadius: 10,
              background: "linear-gradient(135deg, #2563eb, #c9a84c)",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 18, fontWeight: 700, color: "white",
            }}>F</div>
            <div>
              <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 18, fontWeight: 700, color: "white", letterSpacing: "0.3px" }}>Finaxis</div>
              <div style={{ fontSize: 10, color: "rgba(255,255,255,0.5)", letterSpacing: "1.5px", textTransform: "uppercase", marginTop: -2 }}>Advisory</div>
            </div>
          </div>

          <div style={{ display: "flex", gap: 4, alignItems: "center" }}>
            {NAV_LINKS.map((link) => (
              <div
                key={link}
                className="nav-link"
                onClick={() => scrollTo(link)}
                style={{
                  color: activeNav === link ? "white" : "rgba(255,255,255,0.7)",
                  background: activeNav === link ? "rgba(37,99,235,0.3)" : "transparent",
                }}
              >{link}</div>
            ))}
            <button className="btn-primary" style={{ marginLeft: 12, padding: "10px 22px", fontSize: 13 }} onClick={() => scrollTo("Contact")}>
              Get Consultation
            </button>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <section id="home" style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #0a1628 0%, #1a3a6b 50%, #0f2044 100%)",
        display: "flex", alignItems: "center",
        position: "relative", overflow: "hidden",
      }} className="grid-bg">
        {/* Decorative circles */}
        <div style={{ position: "absolute", top: "10%", right: "5%", width: 500, height: 500, borderRadius: "50%", background: "radial-gradient(circle, rgba(37,99,235,0.2) 0%, transparent 70%)", pointerEvents: "none" }} />
        <div style={{ position: "absolute", bottom: "5%", left: "-5%", width: 400, height: 400, borderRadius: "50%", background: "radial-gradient(circle, rgba(201,168,76,0.15) 0%, transparent 70%)", pointerEvents: "none" }} />

        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "120px 32px 80px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80, alignItems: "center", width: "100%" }}>
          <div>
            <div className="hero-badge">
              <span style={{ width: 8, height: 8, borderRadius: "50%", background: "#4ade80", display: "inline-block" }} />
              Trusted by 500+ businesses across India
            </div>
            <h1 style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "clamp(42px, 5vw, 64px)",
              fontWeight: 900,
              color: "white",
              lineHeight: 1.1,
              marginBottom: 24,
              letterSpacing: "-1px",
            }}>
              Financial Clarity.<br />
              <span style={{ background: "linear-gradient(90deg, #60a5fa, #c9a84c)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                Business Growth.
              </span>
            </h1>
            <p style={{ fontSize: 18, color: "rgba(255,255,255,0.7)", lineHeight: 1.75, marginBottom: 40, maxWidth: 480 }}>
              From GST filing to strategic tax planning — we handle your finances with precision so you can focus on building your business.
            </p>
            <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
              <button className="btn-primary" style={{ fontSize: 16, padding: "16px 36px" }} onClick={() => scrollTo("Contact")}>
                Book Free Consultation
              </button>
              <button className="btn-secondary" style={{ fontSize: 16, padding: "16px 36px" }} onClick={() => scrollTo("Services")}>
                Our Services
              </button>
            </div>
            <div style={{ marginTop: 48, display: "flex", gap: 32 }}>
              {[["500+", "Clients"], ["₹50Cr+", "Tax Saved"], ["99%", "Retention"]].map(([val, label]) => (
                <div key={label}>
                  <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 28, fontWeight: 700, color: "white" }}>{val}</div>
                  <div style={{ fontSize: 13, color: "rgba(255,255,255,0.5)", marginTop: 2 }}>{label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Hero Visual */}
          <div style={{ position: "relative", height: 480 }}>
            <div style={{
              position: "absolute", inset: "10%",
              borderRadius: 32,
              background: "linear-gradient(135deg, rgba(255,255,255,0.06), rgba(255,255,255,0.02))",
              border: "1px solid rgba(255,255,255,0.1)",
              backdropFilter: "blur(10px)",
              display: "flex", alignItems: "center", justifyContent: "center",
            }}>
              <div style={{ textAlign: "center" }}>
                <div style={{ fontSize: 80, marginBottom: 16 }}>📊</div>
                <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 22, color: "white", fontWeight: 600 }}>Financial Excellence</div>
                <div style={{ fontSize: 14, color: "rgba(255,255,255,0.5)", marginTop: 8 }}>Precision in every number</div>
                <div style={{ marginTop: 24, display: "flex", gap: 8, justifyContent: "center", flexWrap: "wrap" }}>
                  {["GST", "ITR", "Payroll", "Audit"].map(tag => (
                    <span key={tag} style={{ background: "rgba(37,99,235,0.3)", color: "#93c5fd", padding: "4px 12px", borderRadius: 100, fontSize: 12, border: "1px solid rgba(37,99,235,0.4)" }}>{tag}</span>
                  ))}
                </div>
              </div>
            </div>
            <div className="floating-card" style={{ top: "5%", right: "0%", animationDelay: "0s" }}>
              <div style={{ width: 36, height: 36, borderRadius: 10, background: "#dbeafe", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18 }}>✅</div>
              <div>
                <div style={{ fontSize: 13, fontWeight: 600, color: "#0a1628" }}>GST Filed</div>
                <div style={{ fontSize: 11, color: "#64748b" }}>On time, every time</div>
              </div>
            </div>
            <div className="floating-card" style={{ bottom: "10%", left: "0%", animationDelay: "2s" }}>
              <div style={{ width: 36, height: 36, borderRadius: 10, background: "#fef3c7", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18 }}>💰</div>
              <div>
                <div style={{ fontSize: 13, fontWeight: 600, color: "#0a1628" }}>₹2.4L Saved</div>
                <div style={{ fontSize: 11, color: "#64748b" }}>This quarter</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" style={{ padding: "100px 32px", background: "#f8fafc" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div className={`fade-up ${isVisible("services") ? "visible" : ""}`} style={{ textAlign: "center", marginBottom: 64 }}>
            <div style={{ display: "inline-block", background: "#dbeafe", color: "#1e40af", padding: "6px 18px", borderRadius: 100, fontSize: 13, fontWeight: 600, marginBottom: 16 }}>
              What We Do
            </div>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(32px, 4vw, 48px)", fontWeight: 700, color: "#0a1628", marginBottom: 16 }}>
              Comprehensive Financial Services
            </h2>
            <p style={{ fontSize: 17, color: "#64748b", maxWidth: 520, margin: "0 auto", lineHeight: 1.7 }}>
              Every service designed to protect your business, reduce your tax burden, and keep you compliant.
            </p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: 24 }}>
            {SERVICES.map((s, i) => (
              <div
                key={s.title}
                className={`service-card fade-up delay-${i + 1} ${isVisible("services") ? "visible" : ""}`}
                onClick={() => setActiveService(activeService === i ? null : i)}
              >
                <div style={{ fontSize: 36, marginBottom: 16 }}>{s.icon}</div>
                <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 20, fontWeight: 700, color: "#0a1628", marginBottom: 10 }}>{s.title}</h3>
                <p style={{ fontSize: 15, color: "#64748b", lineHeight: 1.7 }}>{s.desc}</p>
                {activeService === i && (
                  <div style={{ marginTop: 16, padding: "12px 16px", background: "#dbeafe", borderRadius: 10, fontSize: 13, color: "#1e40af", fontWeight: 500 }}>
                    {s.detail}
                  </div>
                )}
                <div style={{ marginTop: 16, fontSize: 13, color: "#2563eb", fontWeight: 600, display: "flex", alignItems: "center", gap: 6 }}>
                  {activeService === i ? "Show less ↑" : "Learn more ↓"}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* STATS */}
      <section id="about" style={{
        padding: "100px 32px",
        background: "linear-gradient(135deg, #0a1628, #1a3a6b)",
        position: "relative", overflow: "hidden",
      }}>
        <div style={{ position: "absolute", top: 0, left: 0, right: 0, bottom: 0, background: "radial-gradient(ellipse at center, rgba(37,99,235,0.15) 0%, transparent 70%)", pointerEvents: "none" }} />
        <div style={{ maxWidth: 1200, margin: "0 auto", position: "relative" }}>
          <div className={`fade-up ${isVisible("about") ? "visible" : ""}`} style={{ textAlign: "center", marginBottom: 64 }}>
            <div style={{ display: "inline-block", background: "rgba(255,255,255,0.1)", color: "rgba(255,255,255,0.8)", padding: "6px 18px", borderRadius: 100, fontSize: 13, fontWeight: 600, marginBottom: 16 }}>
              By The Numbers
            </div>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(32px, 4vw, 48px)", fontWeight: 700, color: "white", marginBottom: 16 }}>
              Results That Speak for Themselves
            </h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 24 }}>
            {STATS.map((stat, i) => (
              <div key={stat.label} className={`stat-card fade-up delay-${i + 1} ${isVisible("about") ? "visible" : ""}`}>
                <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 48, fontWeight: 700, color: "white", marginBottom: 8 }}>{stat.value}</div>
                <div style={{ fontSize: 15, color: "rgba(255,255,255,0.6)", fontWeight: 500 }}>{stat.label}</div>
              </div>
            ))}
          </div>
          <div className={`fade-up ${isVisible("about") ? "visible" : ""}`} style={{ marginTop: 80, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 60, alignItems: "center" }}>
            <div>
              <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 36, fontWeight: 700, color: "white", marginBottom: 20, lineHeight: 1.2 }}>
                About Our Firm
              </h3>
              <p style={{ fontSize: 16, color: "rgba(255,255,255,0.7)", lineHeight: 1.8, marginBottom: 20 }}>
                We are a growing accounting and financial advisory firm based in Faridabad, serving businesses across Delhi-NCR. Built on deep expertise and personal relationships, we treat every client's financial health as our own responsibility.
              </p>
              <p style={{ fontSize: 16, color: "rgba(255,255,255,0.7)", lineHeight: 1.8 }}>
                Our team brings hands-on experience from working with leading companies and CA firms — giving you enterprise-grade expertise at accessible rates.
              </p>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              {["Faridabad & Delhi-NCR based", "GST, Income Tax & Corporate Law experts", "Dedicated relationship manager for every client", "Digital-first, paperless workflow"].map((point) => (
                <div key={point} style={{ display: "flex", alignItems: "center", gap: 16 }}>
                  <div style={{ width: 28, height: 28, borderRadius: "50%", background: "rgba(37,99,235,0.4)", border: "1px solid rgba(37,99,235,0.6)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, fontSize: 13 }}>✓</div>
                  <span style={{ fontSize: 15, color: "rgba(255,255,255,0.8)", fontWeight: 500 }}>{point}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* WHY US */}
      <section id="why us" style={{ padding: "100px 32px", background: "white" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div className={`fade-up ${isVisible("why us") ? "visible" : ""}`} style={{ textAlign: "center", marginBottom: 64 }}>
            <div style={{ display: "inline-block", background: "#dbeafe", color: "#1e40af", padding: "6px 18px", borderRadius: 100, fontSize: 13, fontWeight: 600, marginBottom: 16 }}>
              Why Choose Us
            </div>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(32px, 4vw, 48px)", fontWeight: 700, color: "#0a1628" }}>
              The Finaxis Difference
            </h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 24 }}>
            {WHY_US.map((item, i) => (
              <div key={item.title} className={`why-card fade-up delay-${i + 1} ${isVisible("why us") ? "visible" : ""}`}>
                <div style={{ width: 52, height: 52, borderRadius: 14, background: "#dbeafe", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24, flexShrink: 0 }}>
                  {item.icon}
                </div>
                <div>
                  <h4 style={{ fontSize: 17, fontWeight: 700, color: "#0a1628", marginBottom: 8 }}>{item.title}</h4>
                  <p style={{ fontSize: 14, color: "#64748b", lineHeight: 1.65 }}>{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section style={{ padding: "100px 32px", background: "#f8fafc" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 64 }}>
            <div style={{ display: "inline-block", background: "#dbeafe", color: "#1e40af", padding: "6px 18px", borderRadius: 100, fontSize: 13, fontWeight: 600, marginBottom: 16 }}>
              Client Stories
            </div>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(32px, 4vw, 48px)", fontWeight: 700, color: "#0a1628" }}>
              What Our Clients Say
            </h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 28 }}>
            {TESTIMONIALS.map((t) => (
              <div key={t.name} className="testimonial-card">
                <p style={{ fontSize: 15, color: "#475569", lineHeight: 1.8, marginBottom: 28, marginTop: 24, fontStyle: "italic" }}>{t.text}</p>
                <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                  <div style={{ width: 46, height: 46, borderRadius: "50%", background: "linear-gradient(135deg, #1a3a6b, #2563eb)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, fontWeight: 700, color: "white" }}>
                    {t.avatar}
                  </div>
                  <div>
                    <div style={{ fontSize: 15, fontWeight: 700, color: "#0a1628" }}>{t.name}</div>
                    <div style={{ fontSize: 13, color: "#64748b" }}>{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" style={{ padding: "100px 32px", background: "white" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80, alignItems: "start" }}>
            <div className={`fade-up ${isVisible("contact") ? "visible" : ""}`}>
              <div style={{ display: "inline-block", background: "#dbeafe", color: "#1e40af", padding: "6px 18px", borderRadius: 100, fontSize: 13, fontWeight: 600, marginBottom: 20 }}>
                Get In Touch
              </div>
              <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(28px, 4vw, 42px)", fontWeight: 700, color: "#0a1628", marginBottom: 20, lineHeight: 1.2 }}>
                Start With a Free Consultation
              </h2>
              <p style={{ fontSize: 16, color: "#64748b", lineHeight: 1.75, marginBottom: 40 }}>
                Tell us about your business and we'll show you exactly how we can help. No obligation, no pressure — just honest financial advice.
              </p>
              <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
                {[
                  ["📍", "Location", "Faridabad, Haryana, India"],
                  ["📞", "Phone", "+91 98XXX XXXXX"],
                  ["✉️", "Email", "hello@finaxis.in"],
                  ["⏰", "Hours", "Mon–Sat: 9am – 7pm"],
                ].map(([icon, label, val]) => (
                  <div key={label} style={{ display: "flex", alignItems: "center", gap: 16 }}>
                    <div style={{ width: 44, height: 44, borderRadius: 12, background: "#dbeafe", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, flexShrink: 0 }}>{icon}</div>
                    <div>
                      <div style={{ fontSize: 12, color: "#94a3b8", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.5px" }}>{label}</div>
                      <div style={{ fontSize: 15, fontWeight: 600, color: "#0a1628" }}>{val}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className={`fade-up delay-2 ${isVisible("contact") ? "visible" : ""}`}>
              <div style={{ background: "#f8fafc", borderRadius: 24, padding: 40, border: "1.5px solid #e2e8f0" }}>
                {submitted ? (
                  <div style={{ textAlign: "center", padding: "40px 0" }}>
                    <div style={{ fontSize: 60, marginBottom: 20 }}>🎉</div>
                    <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 24, fontWeight: 700, color: "#0a1628", marginBottom: 12 }}>
                      Thank You!
                    </h3>
                    <p style={{ color: "#64748b", fontSize: 15, lineHeight: 1.7 }}>
                      We've received your message. Our team will reach out to you within 24 hours.
                    </p>
                  </div>
                ) : (
                  <>
                    <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 22, fontWeight: 700, color: "#0a1628", marginBottom: 28 }}>
                      Send Us a Message
                    </h3>
                    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                        <input className="input-field" placeholder="Your Name" value={contactForm.name} onChange={e => setContactForm({ ...contactForm, name: e.target.value })} />
                        <input className="input-field" placeholder="Phone Number" value={contactForm.phone} onChange={e => setContactForm({ ...contactForm, phone: e.target.value })} />
                      </div>
                      <input className="input-field" placeholder="Email Address" type="email" value={contactForm.email} onChange={e => setContactForm({ ...contactForm, email: e.target.value })} />
                      <select className="input-field" style={{ appearance: "none" }}>
                        <option value="">Select Service Required</option>
                        {SERVICES.map(s => <option key={s.title}>{s.title}</option>)}
                      </select>
                      <textarea className="input-field" placeholder="Tell us about your business..." rows={4} style={{ resize: "vertical" }} value={contactForm.message} onChange={e => setContactForm({ ...contactForm, message: e.target.value })} />
                      <button className="btn-primary" style={{ width: "100%", padding: 16, fontSize: 16 }} onClick={handleSubmit}>
                        Book Free Consultation →
                      </button>
                      <p style={{ fontSize: 12, color: "#94a3b8", textAlign: "center" }}>
                        We respond within 24 hours. No spam, ever.
                      </p>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ background: "#0a1628", padding: "60px 32px 32px", color: "rgba(255,255,255,0.6)" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr", gap: 60, marginBottom: 48 }}>
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 20 }}>
                <div style={{ width: 36, height: 36, borderRadius: 9, background: "linear-gradient(135deg, #2563eb, #c9a84c)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16, fontWeight: 700, color: "white" }}>F</div>
                <span style={{ fontFamily: "'Playfair Display', serif", fontSize: 20, fontWeight: 700, color: "white" }}>Finaxis Advisory</span>
              </div>
              <p style={{ fontSize: 14, lineHeight: 1.8, maxWidth: 300 }}>
                Professional accounting and financial advisory services for businesses across Faridabad and Delhi-NCR.
              </p>
            </div>
            <div>
              <h4 style={{ color: "white", fontWeight: 600, marginBottom: 20, fontSize: 15 }}>Services</h4>
              {SERVICES.map(s => <div key={s.title} style={{ fontSize: 14, marginBottom: 10, cursor: "pointer", transition: "color 0.2s" }}>{s.title}</div>)}
            </div>
            <div>
              <h4 style={{ color: "white", fontWeight: 600, marginBottom: 20, fontSize: 15 }}>Quick Links</h4>
              {NAV_LINKS.map(l => <div key={l} onClick={() => scrollTo(l)} style={{ fontSize: 14, marginBottom: 10, cursor: "pointer" }}>{l}</div>)}
            </div>
          </div>
          <div style={{ borderTop: "1px solid rgba(255,255,255,0.08)", paddingTop: 28, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ fontSize: 13 }}>© 2025 Finaxis Advisory. All rights reserved.</span>
            <span style={{ fontSize: 13 }}>Faridabad, Haryana, India</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
