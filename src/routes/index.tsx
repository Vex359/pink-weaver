import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef } from "react";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Pink Webs — We Weave Your Ideas" },
      { name: "description", content: "Pink Webs is a bold website design & development agency weaving sleek, edgy, high-performing websites." },
      { property: "og:title", content: "Pink Webs — We Weave Your Ideas" },
      { property: "og:description", content: "Sleek, edgy websites that bite. Web design, development, e-commerce, branding & SEO." },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Barlow:wght@300;400;500;600;700&display=swap" },
    ],
  }),
});

const CSS = `
:root{--bg:#0A0A0A;--pink:#FF2D78;--pink-soft:#ff2d7822;--white:#fff;--muted:#b8b8b8;--card:#111;}
*{box-sizing:border-box;margin:0;padding:0}
html{scroll-behavior:smooth}
body{background:var(--bg);color:var(--white);font-family:'Barlow',sans-serif;font-weight:300;overflow-x:hidden;line-height:1.6}
h1,h2,h3,h4,.bebas{font-family:'Bebas Neue',sans-serif;font-weight:400;letter-spacing:.04em;line-height:.95}
.pw-canvas{position:fixed;inset:0;z-index:0;pointer-events:none;opacity:.18}
.pw-wrap{position:relative;z-index:1}
.container{max-width:1280px;margin:0 auto;padding:0 2rem}
.section-label{font-family:'Barlow';font-size:.75rem;font-weight:600;letter-spacing:.35em;text-transform:uppercase;color:var(--pink);margin-bottom:1rem;display:inline-block}

/* NAV */
.nav{position:fixed;top:0;left:0;right:0;z-index:50;padding:1.25rem 0;transition:.3s}
.nav.scrolled{background:rgba(10,10,10,.75);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);border-bottom:1px solid #ffffff10}
.nav-inner{display:flex;align-items:center;justify-content:space-between}
.logo{font-family:'Bebas Neue';font-size:1.9rem;letter-spacing:.08em}
.logo .p{color:var(--pink)}
.nav-links{display:flex;gap:2.5rem;list-style:none}
.nav-links a{color:var(--white);text-decoration:none;font-size:.85rem;letter-spacing:.18em;text-transform:uppercase;font-weight:500;transition:.2s}
.nav-links a:hover{color:var(--pink)}
.btn{display:inline-block;padding:.85rem 1.75rem;font-family:'Bebas Neue';letter-spacing:.18em;font-size:1rem;text-decoration:none;cursor:pointer;border:none;transition:.25s;text-transform:uppercase}
.btn-primary{background:var(--pink);color:#0a0a0a;box-shadow:0 0 30px #ff2d7855}
.btn-primary:hover{transform:translateY(-2px);box-shadow:0 0 50px #ff2d7888}
.btn-outline{background:transparent;color:var(--pink);border:1.5px solid var(--pink)}
.btn-outline:hover{background:var(--pink);color:#0a0a0a}

/* HERO */
.hero{min-height:100vh;display:flex;align-items:center;position:relative;overflow:hidden;padding:8rem 0 4rem}
.hero-glow{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);width:900px;height:900px;background:radial-gradient(circle,#ff2d7855 0%,#ff2d7800 60%);pointer-events:none;z-index:0}
.hero-inner{position:relative;z-index:2;text-align:center;width:100%}
.hero h1{font-size:clamp(4rem,12vw,9rem);margin-bottom:1.5rem}
.hero h1 span{display:inline-block;opacity:0;transform:translateY(40px);animation:fadeUp .9s forwards}
.hero h1 .pink{color:var(--pink)}
.hero p.lead{font-size:1.25rem;color:var(--muted);margin-bottom:2.5rem;letter-spacing:.05em;opacity:0;animation:fadeUp 1s .8s forwards}
.hero-cta{display:flex;gap:1rem;justify-content:center;flex-wrap:wrap;opacity:0;animation:fadeUp 1s 1s forwards}
.scroll-hint{position:absolute;bottom:2rem;left:50%;transform:translateX(-50%);color:var(--pink);font-size:.7rem;letter-spacing:.4em;text-transform:uppercase;animation:bob 2s infinite}
.scroll-hint::after{content:"";display:block;width:1px;height:40px;background:var(--pink);margin:.75rem auto 0}
@keyframes fadeUp{to{opacity:1;transform:translateY(0)}}
@keyframes bob{0%,100%{transform:translate(-50%,0)}50%{transform:translate(-50%,8px)}}

/* MARQUEE */
.marquee{background:linear-gradient(90deg,#ff2d7811,#ff2d7822,#ff2d7811);border-top:1px solid #ff2d7833;border-bottom:1px solid #ff2d7833;overflow:hidden;padding:1.5rem 0}
.marquee-track{display:flex;gap:3rem;white-space:nowrap;animation:scroll 28s linear infinite;font-family:'Bebas Neue';font-size:1.5rem;letter-spacing:.2em}
.marquee-track span{color:var(--white)}
.marquee-track .dot{color:var(--pink)}
@keyframes scroll{to{transform:translateX(-50%)}}

/* SERVICES */
section.block{padding:7rem 0;position:relative}
.section-head{text-align:center;margin-bottom:4rem}
.section-head h2{font-size:clamp(2.5rem,5vw,4.5rem)}
.grid-3{display:grid;grid-template-columns:repeat(3,1fr);gap:1.5rem}
.card{background:var(--card);border:1px solid #ffffff10;padding:2.5rem 2rem;transition:.3s;cursor:pointer;position:relative}
.card:hover{border-color:var(--pink);box-shadow:0 0 40px #ff2d7844;transform:translateY(-4px)}
.card .icon{font-size:2rem;margin-bottom:1.25rem;display:inline-block;color:var(--pink)}
.card h3{font-size:1.75rem;margin-bottom:.75rem;text-transform:uppercase}
.card p{color:var(--muted);font-size:.95rem;margin-bottom:1.5rem}
.arrow-tag{color:var(--pink);font-size:.8rem;letter-spacing:.25em;text-transform:uppercase;font-weight:600}

/* STATS */
.stats{border-top:1px solid #ffffff10;border-bottom:1px solid #ffffff10;padding:4rem 0}
.stats-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:2rem;text-align:center}
.stat-num{font-family:'Bebas Neue';font-size:clamp(3rem,6vw,5rem);color:var(--pink);line-height:1}
.stat-label{font-size:.75rem;letter-spacing:.3em;text-transform:uppercase;color:#888;margin-top:.5rem}

/* PROCESS */
.process{background:#070707;border-top:1px solid #ffffff08;border-bottom:1px solid #ffffff08}
.process-row{display:grid;grid-template-columns:repeat(5,1fr);gap:1rem;align-items:start}
.step{position:relative;padding:1rem}
.step-num{font-family:'Bebas Neue';font-size:5rem;color:#ff2d7833;line-height:1;margin-bottom:.5rem}
.step h4{font-size:1.4rem;text-transform:uppercase;margin-bottom:.5rem}
.step p{font-size:.9rem;color:var(--muted)}
.step:not(:last-child)::after{content:"→";position:absolute;right:-1rem;top:1.5rem;color:var(--pink);font-size:1.5rem}

/* WHY */
.why-grid{display:grid;grid-template-columns:1fr 1fr;gap:5rem;align-items:center}
.rings{position:relative;width:380px;height:380px;margin:0 auto;display:flex;align-items:center;justify-content:center}
.ring{position:absolute;border:1px solid var(--pink);border-radius:50%;animation:spin linear infinite}
.ring.r1{inset:0;animation-duration:30s}
.ring.r2{inset:40px;border-color:#ff2d7888;animation-duration:22s;animation-direction:reverse}
.ring.r3{inset:80px;border-color:#ff2d7855;animation-duration:18s}
.ring.r4{inset:120px;border-style:dashed;border-color:#ff2d7866;animation-duration:14s;animation-direction:reverse}
.spider{font-size:5rem;z-index:2;filter:drop-shadow(0 0 20px var(--pink))}
@keyframes spin{to{transform:rotate(360deg)}}
.why h2{font-size:clamp(2.5rem,5vw,4rem);margin-bottom:1.5rem}
.why ul{list-style:none;margin-top:2rem}
.why li{display:flex;align-items:flex-start;gap:1rem;padding:1rem 0;border-bottom:1px solid #ffffff08;font-size:1.1rem}
.check{color:var(--pink);font-weight:700;font-size:1.2rem;flex-shrink:0}

/* PORTFOLIO */
.portfolio-grid{display:grid;grid-template-columns:repeat(3,1fr);grid-template-rows:repeat(2,260px);gap:1rem}
.proj{position:relative;overflow:hidden;background:#1a1a1a;cursor:pointer;border:1px solid #ffffff08}
.proj.big{grid-row:span 2}
.proj-bg{position:absolute;inset:0;background:linear-gradient(135deg,#222,#0a0a0a);display:flex;align-items:center;justify-content:center;font-family:'Bebas Neue';font-size:3rem;color:#222;letter-spacing:.1em}
.proj-overlay{position:absolute;inset:0;background:linear-gradient(180deg,#ff2d78ee,#cc1a5dee);display:flex;flex-direction:column;justify-content:flex-end;padding:2rem;opacity:0;transition:.35s;transform:translateY(10px)}
.proj:hover .proj-overlay{opacity:1;transform:translateY(0)}
.proj-overlay h4{font-size:2rem;color:#0a0a0a;text-transform:uppercase}
.proj-overlay span{color:#0a0a0a;font-size:.75rem;letter-spacing:.3em;text-transform:uppercase;font-weight:600;margin-bottom:.5rem}

/* CTA */
.cta-section{text-align:center;position:relative;padding:10rem 0}
.cta-glow{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);width:800px;height:600px;background:radial-gradient(ellipse,#ff2d7866,#ff2d7800 60%);pointer-events:none}
.cta-section h2{position:relative;font-size:clamp(3rem,8vw,7rem);margin-bottom:1.5rem}
.cta-section p{position:relative;color:var(--muted);font-size:1.2rem;margin-bottom:2.5rem}
.cta-section .hero-cta{position:relative}

/* FOOTER */
footer{border-top:1px solid #ffffff10;padding:3rem 0;background:#050505}
.foot{display:grid;grid-template-columns:1fr 1fr 1fr;align-items:center;gap:2rem}
.foot-nav{display:flex;gap:2rem;justify-content:center;list-style:none}
.foot-nav a{color:var(--muted);text-decoration:none;font-size:.8rem;letter-spacing:.2em;text-transform:uppercase}
.foot-nav a:hover{color:var(--pink)}
.foot-tag{text-align:right;font-family:'Bebas Neue';font-size:1.3rem;letter-spacing:.1em}
.foot-tag .pink{color:var(--pink)}

@media(max-width:900px){
  .nav-links{display:none}
  .grid-3{grid-template-columns:1fr}
  .stats-grid{grid-template-columns:repeat(2,1fr);gap:2.5rem}
  .process-row{grid-template-columns:1fr;gap:2.5rem}
  .step:not(:last-child)::after{content:"↓";right:auto;left:1rem;top:auto;bottom:-2rem}
  .why-grid{grid-template-columns:1fr;gap:3rem}
  .rings{width:280px;height:280px}
  .portfolio-grid{grid-template-columns:1fr;grid-template-rows:none}
  .proj{height:240px}
  .proj.big{grid-row:auto}
  .foot{grid-template-columns:1fr;text-align:center}
  .foot-tag{text-align:center}
  .container{padding:0 1.25rem}
}
`;

function Index() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    // Navbar scroll
    const nav = document.getElementById("pw-nav");
    const onScroll = () => {
      if (!nav) return;
      if (window.scrollY > 30) nav.classList.add("scrolled");
      else nav.classList.remove("scrolled");
    };
    window.addEventListener("scroll", onScroll);

    // Web canvas
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);

    const drawWeb = (cx: number, cy: number, radius: number, rings: number, spokes: number) => {
      ctx.strokeStyle = "#FF2D78";
      ctx.lineWidth = 0.6;
      for (let s = 0; s < spokes; s++) {
        const a = (s / spokes) * Math.PI * 2;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + Math.cos(a) * radius, cy + Math.sin(a) * radius);
        ctx.stroke();
      }
      for (let r = 1; r <= rings; r++) {
        const rr = (radius / rings) * r;
        ctx.beginPath();
        for (let s = 0; s <= spokes; s++) {
          const a = (s / spokes) * Math.PI * 2;
          const x = cx + Math.cos(a) * rr;
          const y = cy + Math.sin(a) * rr;
          if (s === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
    };

    const render = () => {
      ctx.clearRect(0, 0, w, h);
      drawWeb(-50, -50, 380, 8, 14);
      drawWeb(w + 60, h * 0.35, 320, 7, 12);
      drawWeb(w * 0.2, h + 80, 360, 8, 14);
      drawWeb(w * 0.85, h + 40, 280, 6, 12);
    };
    render();
    const onResize = () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
      render();
    };
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <canvas ref={canvasRef} className="pw-canvas" />
      <div className="pw-wrap">
        <nav className="nav" id="pw-nav">
          <div className="container nav-inner">
            <a href="#top" className="logo"><span className="p">PINK</span> WEBS</a>
            <ul className="nav-links">
              <li><a href="#services">Services</a></li>
              <li><a href="#process">Process</a></li>
              <li><a href="#work">Work</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
            <a href="#contact" className="btn btn-primary">Get a Quote</a>
          </div>
        </nav>

        <header className="hero" id="top">
          <div className="hero-glow" />
          <div className="container hero-inner">
            <h1>
              <span style={{ animationDelay: ".05s" }}>WE </span>
              <span className="pink" style={{ animationDelay: ".2s" }}>BUILD </span>
              <span style={{ animationDelay: ".35s" }}>WEBSITES </span>
              <span className="pink" style={{ animationDelay: ".5s" }}>THAT </span>
              <span style={{ animationDelay: ".65s" }}>BITE</span>
            </h1>
            <p className="lead">We Weave Your Ideas — sleek, edgy websites engineered to convert.</p>
            <div className="hero-cta">
              <a href="#contact" className="btn btn-primary">Start a Project</a>
              <a href="#work" className="btn btn-outline">See Our Work</a>
            </div>
          </div>
          <div className="scroll-hint">Scroll</div>
        </header>

        <div className="marquee">
          <div className="marquee-track">
            {[0, 1].map((i) => (
              <div key={i} style={{ display: "flex", gap: "3rem", paddingRight: "3rem" }}>
                {["Web Design", "UI/UX", "E-Commerce", "Branding", "SEO", "Custom Dev"].map((t) => (
                  <span key={t} style={{ display: "flex", alignItems: "center", gap: "3rem" }}>
                    {t}<span className="dot">◆</span>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>

        <section className="block" id="services">
          <div className="container">
            <div className="section-head">
              <span className="section-label">What We Do</span>
              <h2>Services That Sting</h2>
            </div>
            <div className="grid-3">
              {[
                { i: "◐", t: "Web Design", d: "Beautiful, modern interfaces crafted to capture attention and convert visitors." },
                { i: "▣", t: "Web Development", d: "Hand-coded, blazing-fast websites built with the latest tech and best practices." },
                { i: "◈", t: "E-Commerce", d: "Online stores that sell — optimized checkouts, conversion-first product pages." },
                { i: "◉", t: "SEO & Performance", d: "Climb rankings with technical SEO, Core Web Vitals tuning, and content strategy." },
                { i: "✦", t: "Brand Identity", d: "Logos, palettes, and brand systems that make your business unmistakable." },
                { i: "▤", t: "Mobile-First UI", d: "Responsive, touch-friendly experiences that look pixel-perfect on every screen." },
              ].map((s) => (
                <div className="card" key={s.t}>
                  <div className="icon">{s.i}</div>
                  <h3>{s.t}</h3>
                  <p>{s.d}</p>
                  <div className="arrow-tag">Explore →</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="stats">
          <div className="container">
            <div className="stats-grid">
              {[
                { n: "150+", l: "Projects Delivered" },
                { n: "98%", l: "Client Satisfaction" },
                { n: "3x", l: "Avg Traffic Increase" },
                { n: "5★", l: "Average Rating" },
              ].map((s) => (
                <div key={s.l}>
                  <div className="stat-num">{s.n}</div>
                  <div className="stat-label">{s.l}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="block process" id="process">
          <div className="container">
            <div className="section-head">
              <span className="section-label">How We Work</span>
              <h2>Our Process</h2>
            </div>
            <div className="process-row">
              {[
                { n: "01", t: "Discovery", d: "We dig deep into your goals, audience, and brand." },
                { n: "02", t: "Strategy", d: "Roadmaps, sitemaps, and a clear plan of attack." },
                { n: "03", t: "Design", d: "Pixel-precise mockups crafted to your brand voice." },
                { n: "04", t: "Development", d: "Clean, performant code that scales with you." },
                { n: "05", t: "Launch & Support", d: "We ship, monitor, and keep iterating after launch." },
              ].map((s) => (
                <div className="step" key={s.n}>
                  <div className="step-num">{s.n}</div>
                  <h4>{s.t}</h4>
                  <p>{s.d}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="block why">
          <div className="container why-grid">
            <div className="rings">
              <div className="ring r1" />
              <div className="ring r2" />
              <div className="ring r3" />
              <div className="ring r4" />
              <div className="spider">🕷️</div>
            </div>
            <div>
              <span className="section-label">Why Pink Webs</span>
              <h2>We Don't Do Average.</h2>
              <p style={{ color: "var(--muted)", fontSize: "1.05rem" }}>
                Every site we ship is custom-built, performance-obsessed, and designed to bite back at boring.
              </p>
              <ul>
                {["Speed Without Compromise", "Zero Cookie-Cutter Templates", "Transparent Pricing", "Deadline Obsessed"].map((f) => (
                  <li key={f}><span className="check">✓</span>{f}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="block" id="work">
          <div className="container">
            <div className="section-head">
              <span className="section-label">Selected Work</span>
              <h2>Recent Projects</h2>
            </div>
            <div className="portfolio-grid">
              {[
                { n: "Velour", t: "Fashion Brand", big: true },
                { n: "Nocturne", t: "Restaurant" },
                { n: "Atlas Corp", t: "Corporate" },
                { n: "Pulse", t: "Fitness App" },
                { n: "Sonic Lab", t: "Music Studio" },
              ].map((p) => (
                <div className={`proj${p.big ? " big" : ""}`} key={p.n}>
                  <div className="proj-bg">{p.n.toUpperCase()}</div>
                  <div className="proj-overlay">
                    <span>{p.t}</span>
                    <h4>{p.n}</h4>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="cta-section" id="contact">
          <div className="cta-glow" />
          <div className="container">
            <span className="section-label" style={{ position: "relative" }}>Let's Talk</span>
            <h2>Ready To Spin Your Web?</h2>
            <p>Tell us about your project. We'll send a tailored quote within 24 hours.</p>
            <div className="hero-cta">
              <a href="mailto:hello@pinkwebs.com" className="btn btn-primary">Get a Quote</a>
              <a href="#work" className="btn btn-outline">View Portfolio</a>
            </div>
          </div>
        </section>

        <footer>
          <div className="container foot">
            <div className="logo"><span className="p">PINK</span> WEBS</div>
            <ul className="foot-nav">
              <li><a href="#services">Services</a></li>
              <li><a href="#process">Process</a></li>
              <li><a href="#work">Work</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
            <div className="foot-tag">Weaving <span className="pink">Your Ideas</span></div>
          </div>
        </footer>
      </div>
    </>
  );
}
