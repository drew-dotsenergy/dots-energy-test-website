import { useEffect, useRef, useState } from "react";

const NODE_COUNT = 42;
const CONNECTION_DISTANCE = 180;
const BRAND = {
  hub:     { fill: "#E8872E", glow: "#C2713A" },
  storage: { fill: "#2C2C2C", glow: "#64748B" },
  asset:   { fill: "#C2713A", glow: "#C2713A" },
};

function randomBetween(a, b) { return a + Math.random() * (b - a); }

function initNodes(w, h) {
  return Array.from({ length: NODE_COUNT }, (_, i) => ({
    id: i,
    x: randomBetween(60, w - 60),
    y: randomBetween(60, h - 60),
    vx: randomBetween(-0.4, 0.4),
    vy: randomBetween(-0.4, 0.4),
    r: i < 5 ? randomBetween(9, 13) : randomBetween(3, 8),
    type: i < 5 ? "hub" : i < 18 ? "storage" : "asset",
    pulse: Math.random() * Math.PI * 2,
    pulseSpeed: randomBetween(0.02, 0.05),
  }));
}

function HeroSection() {
  const canvasRef = useRef(null);
  const nodesRef = useRef([]);
  const animRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const W = canvas.width;
    const H = canvas.height;
    nodesRef.current = initNodes(W, H);

    function draw() {
      ctx.clearRect(0, 0, W, H);
      ctx.fillStyle = "#F8FAFC";
      ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = "rgba(203,213,225,0.4)";
      for (let gx = 20; gx < W; gx += 32) {
        for (let gy = 20; gy < H; gy += 32) {
          ctx.beginPath();
          ctx.arc(gx, gy, 1, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      const nodes = nodesRef.current;
      nodes.forEach(n => {
        n.x += n.vx; n.y += n.vy;
        if (n.x < 40 || n.x > W - 40) n.vx *= -1;
        if (n.y < 40 || n.y > H - 40) n.vy *= -1;
        n.pulse += n.pulseSpeed;
      });
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const a = nodes[i], b = nodes[j];
          const dx = a.x - b.x, dy = a.y - b.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < CONNECTION_DISTANCE) {
            const alpha = (1 - dist / CONNECTION_DISTANCE) * 0.7;
            const isHub = a.type === "hub" || b.type === "hub";
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = isHub
              ? "rgba(194,113,58," + (alpha * 0.85) + ")"
              : "rgba(100,116,139," + (alpha * 0.25) + ")";
            ctx.lineWidth = isHub ? 1.5 : 0.7;
            ctx.stroke();
            if (isHub && Math.random() < 0.012) {
              const t = (Date.now() % 2000) / 2000;
              ctx.beginPath();
              ctx.arc(a.x + (b.x - a.x) * t, a.y + (b.y - a.y) * t, 2.5, 0, Math.PI * 2);
              ctx.fillStyle = "rgba(232,135,46,0.95)";
              ctx.fill();
            }
          }
        }
      }
      nodes.forEach(n => {
        const col = BRAND[n.type];
        const isHub = n.type === "hub";
        const pulseR = n.r + Math.sin(n.pulse) * (isHub ? 5 : 2);
        const grd = ctx.createRadialGradient(n.x, n.y, 0, n.x, n.y, pulseR * 4);
        grd.addColorStop(0, col.fill + (isHub ? "44" : "22"));
        grd.addColorStop(1, col.fill + "00");
        ctx.beginPath();
        ctx.arc(n.x, n.y, pulseR * 4, 0, Math.PI * 2);
        ctx.fillStyle = grd;
        ctx.fill();
        ctx.beginPath();
        ctx.arc(n.x, n.y, pulseR, 0, Math.PI * 2);
        ctx.fillStyle = col.fill;
        ctx.shadowColor = col.glow;
        ctx.shadowBlur = isHub ? 22 : 8;
        ctx.fill();
        ctx.shadowBlur = 0;
        if (isHub) {
          ctx.beginPath();
          ctx.arc(n.x, n.y, pulseR + 7, 0, Math.PI * 2);
          ctx.strokeStyle = col.fill + "55";
          ctx.lineWidth = 1.5;
          ctx.stroke();
          ctx.beginPath();
          ctx.arc(n.x, n.y, pulseR + 14, 0, Math.PI * 2);
          ctx.strokeStyle = col.fill + "22";
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      });
      animRef.current = requestAnimationFrame(draw);
    }
    draw();
    return () => cancelAnimationFrame(animRef.current);
  }, []);

  const pillars = [
    { color: "#E8872E", label: "Dots OS™", sub: ["AI-Native Project Delivery", "& Grid Intelligence"], subColor: "#C2713A" },
    { color: "#2C2C2C", label: "BESS", sub: ["Ultra-Safe Battery Storage", "Lower Lifecycle Cost"], subColor: "#64748B", border: true },
    { color: "#C2713A", label: "EPC & O&M", sub: ["Field Execution", "Human Capital"], subColor: "#A85E2F", border: true },
  ];

  return (
    <div style={{ background: "#F8FAFC", display: "flex", flexDirection: "column", alignItems: "center", padding: "32px 16px 0" }}>
      <div style={{ textAlign: "center", marginBottom: 28 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, justifyContent: "center", marginBottom: 14 }}>
          {["#E8D4BF", "#2C2C2C", "#E8872E"].map((c, i) => (
            <div key={i} style={{ width: 14, height: 14, borderRadius: "50%", background: c, border: i === 0 ? "1.5px solid #CBD5E1" : "none", boxShadow: i === 2 ? "0 0 10px #E8872E88" : "none" }} />
          ))}
        </div>
        <p style={{ fontFamily: "Inter, sans-serif", fontWeight: 600, color: "#0F172A", fontSize: 18, letterSpacing: "-0.02em", margin: "0 0 6px" }}>
          AI-Native Infrastructure Systems Company
        </p>
        <p style={{ fontFamily: "JetBrains Mono, monospace", color: "#C2713A", fontSize: 11, letterSpacing: "0.06em", textTransform: "uppercase", margin: 0 }}>
          Smarter Projects · Safer Storage · Resilient by Design
        </p>
      </div>
      <div style={{ position: "relative", width: "100%", maxWidth: 960, overflow: "hidden", boxShadow: "0 4px 40px rgba(194,113,58,0.08)" }}>
        <canvas ref={canvasRef} width={960} height={440} style={{ display: "block", width: "100%" }} />
        <div style={{ position: "absolute", bottom: 24, left: 0, right: 0, textAlign: "center" }}>
          <div style={{ fontFamily: "Inter, sans-serif", fontWeight: 600, color: "rgba(194,113,58,1)", fontSize: 17, letterSpacing: "-0.03em", textShadow: "0 2px 24px rgba(194,113,58,0.25)" }}>
            Turning static infrastructure into living energy networks.
          </div>
        </div>
      </div>
      <div style={{ display: "flex", gap: 0, marginTop: 28, alignItems: "flex-start", width: 720 }}>
        {pillars.map((p, i) => (
          <div key={i} style={{ textAlign: "center", flex: 1, padding: "0 16px", borderLeft: p.border ? "1px solid #E2E8F0" : "none" }}>
            <div style={{ fontFamily: "Inter, sans-serif", fontWeight: 600, color: p.color, fontSize: 15, letterSpacing: "-0.02em" }}>{p.label}</div>
            <div style={{ fontFamily: "JetBrains Mono, monospace", color: p.subColor, fontSize: 10, letterSpacing: "0.04em", textTransform: "uppercase", marginTop: 4, lineHeight: 1.6 }}>
              {p.sub[0]}<br />{p.sub[1]}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

const DESIGN_TABS = [
  {
    id: "battery", label: "Battery-First",
    tagline: "Storage is the foundation, not an afterthought.",
    quote: "We don't add storage to projects. We build projects around storage — because that's how you turn infrastructure into an intelligent, revenue-generating energy network.",
    features: [
      { icon: "⚡", title: "Storage as a Design Input", body: "Battery storage is integrated at the core of every project design — shaping layout, load flow, grid interconnection, and operational strategy from the ground up." },
      { icon: "🔋", title: "Sodium-Ion Advantage", body: "We specify sodium-ion chemistry for its superior safety profile, thermal stability, and lower lifecycle cost. No Fire, No Explosions. A fundamentally safer and more sustainable storage foundation." },
      { icon: "🧠", title: "Optimized by Dots OS™", body: "Every battery system is monitored and optimized in real time by Dots OS™. From charge-dispatch scheduling to predictive degradation management, every asset performs at its peak across its full lifecycle." },
      { icon: "🔗", title: "Grid-Ready by Default", body: "Battery-first design means every project we deliver is inherently grid-interactive — pre-configured for demand response, frequency regulation, and VPP aggregation through our PowerIT platform." },
    ],
  },
  {
    id: "resilient", label: "Resilient-First",
    tagline: "Built to withstand. Designed to recover.",
    quote: "Resilience isn't a feature we add at the end — it's a constraint we design around from day one. Every system we build is engineered to keep operating when everything else fails.",
    features: [
      { icon: "🏗️", title: "Hardened by Design", body: "Every project is engineered from the outset to withstand physical, operational, and grid-level disruptions — incorporating redundancy, fault tolerance, and hardened materials as baseline requirements, not optional upgrades." },
      { icon: "🔄", title: "Rapid Recovery Architecture", body: "Our systems are designed for fast restoration. Island-mode capability, automated switchover, and modular replacement strategies mean downtime is measured in minutes, not days." },
      { icon: "🌐", title: "Grid Independence Ready", body: "Battery-first and resilient-first work hand in hand. Onsite storage enables our projects to operate independently of the grid during outages — critical for infrastructure serving essential services." },
      { icon: "📊", title: "Continuous Risk Monitoring", body: "Dots OS™ monitors every asset in real time for early signs of failure, environmental stress, or performance degradation — triggering preventive action before disruption occurs." },
    ],
  },
  {
    id: "replication", label: "Replication-First",
    tagline: "Proven once. Deployable everywhere.",
    quote: "We don't reinvent the wheel on every project. We build proven, repeatable systems that scale — so every deployment gets faster, smarter, and more cost-effective than the last.",
    features: [
      { icon: "📐", title: "Standardized System Architecture", body: "Our projects are built on standardized, modular design templates refined across every deployment. This reduces engineering time, eliminates rework, and ensures consistent quality at scale." },
      { icon: "🏭", title: "Prefabrication & Modular Build", body: "Where possible, we shift construction from the field to controlled factory environments — reducing site risk, compressing schedules, and driving down cost through repeatable manufacturing processes." },
      { icon: "📈", title: "Institutional Learning via Dots OS™", body: "Every project feeds performance data back into Dots OS™ — continuously refining our design templates, procurement decisions, and O&M protocols. Each deployment makes the next one better." },
      { icon: "🌍", title: "Scalable Across Geographies", body: "Replication-first design means our systems can be deployed rapidly across different markets and regulatory environments — giving clients a consistent, high-quality outcome regardless of location." },
    ],
  },
];

const OPERATING_TABS = [
  {
    id: "safety", label: "Safety-First",
    tagline: "Safety is not a compliance checkbox. It is our operating foundation.",
    quote: "Every decision we make in the field, in the design room, and in the control room is filtered through one question: is this the safest way to do it? If the answer is no, we find another way.",
    features: [
      { icon: "🔋", title: "Ultra-Safe Battery Chemistry", body: "NO FIRE, NO EXPLOSION! Sodium-ion battery systems eliminate the thermal runaway risk inherent in lithium-ion chemistry. Safety-first begins at the chemistry level — before a single cable is run or a panel is installed." },
      { icon: "🦺", title: "Field-First Safety Culture", body: "Our field teams are trained, empowered, and expected to stop work the moment safety is in question — without exception. Human Capital is our most valuable asset, and we protect it accordingly." },
      { icon: "🧠", title: "AI-Powered Risk Monitoring", body: "Dots OS™ continuously monitors every asset, connection, and environmental variable for emerging risk — flagging anomalies and triggering protective actions before incidents occur." },
      { icon: "📋", title: "Rigorous Permit-to-Work Systems", body: "Every field operation is governed by a structured, AI-assisted permit-to-work process — ensuring the right controls are in place before work begins and that no step is skipped under schedule pressure." },
    ],
  },
  {
    id: "performance", label: "Performance",
    tagline: "Every asset we build is engineered to perform at its peak — from commissioning to end of life.",
    quote: "Performance isn't a target we set at project handover. It's a continuous commitment — monitored, optimized, and reported in real time across every asset we operate.",
    features: [
      { icon: "⚡", title: "Real-Time Optimization via Dots OS™", body: "Dots OS™ continuously optimizes charge-dispatch cycles, load balancing, and grid interactions across every asset — maximizing energy yield, revenue, and efficiency without manual intervention." },
      { icon: "📊", title: "Transparent Performance Reporting", body: "Clients receive real-time dashboards and regular performance reports — giving full visibility into uptime, yield, efficiency metrics, and grid service delivery across their entire asset portfolio." },
      { icon: "🔧", title: "Predictive Maintenance", body: "By analyzing sensor data, performance trends, and failure mode libraries, Dots OS™ predicts and prevents equipment failures before they impact operations — keeping assets performing at design capacity." },
      { icon: "💰", title: "Revenue Maximization", body: "Through PowerIT VPP aggregation, demand response participation, and grid services optimization, we actively maximize the revenue each asset generates across its operational life." },
    ],
  },
  {
    id: "longevity", label: "Longevity",
    tagline: "We build for decades, not just for delivery day.",
    quote: "The true measure of infrastructure isn't how fast you can build it — it's how well it performs twenty years from now. Longevity is how we earn the right to be a long-term partner.",
    features: [
      { icon: "🏗️", title: "Lifecycle-Driven Engineering", body: "Every design decision is evaluated through a lifecycle lens — specifying materials, components, and systems that minimize long-term degradation and maximize operational lifespan well beyond industry standard." },
      { icon: "🔋", title: "Lower Lifecycle Cost by Design", body: "Sodium-ion chemistry, modular architecture, and standardized components combine to dramatically reduce the total cost of ownership over the life of each asset — delivering better returns to clients and investors." },
      { icon: "📚", title: "Institutional Knowledge Retention", body: "Dots OS™ captures every maintenance action, anomaly, repair, and performance shift across the asset lifecycle — building a living knowledge base that improves O&M decisions with every passing year." },
      { icon: "🤝", title: "Long-Term Partnership Model", body: "We don't walk away at project handover. Our O&M teams and Dots OS™ platform are designed to support assets for their full operational life — evolving capabilities as technology and grid requirements change." },
    ],
  },
];

function PhilosophySection({ label, headline, tabs, bg }) {
  const [active, setActive] = useState(tabs[0].id);
  const tab = tabs.find(t => t.id === active);
  const cardBg = bg === "#FFFFFF" ? "#F8FAFC" : "#FFFFFF";
  return (
    <div style={{ background: bg, padding: "56px 0", display: "flex", flexDirection: "column", alignItems: "center" }}>
      <div style={{ width: 720 }}>
        <div style={{ fontFamily: "JetBrains Mono, monospace", color: "#C2713A", fontSize: 10, letterSpacing: "0.06em", textTransform: "uppercase", marginBottom: 12 }}>{label}</div>
        <h2 style={{ fontFamily: "Inter, sans-serif", fontWeight: 700, fontSize: 28, color: "#0F172A", letterSpacing: "-0.03em", margin: "0 0 32px" }}>{headline}</h2>
        <div style={{ display: "flex", borderBottom: "2px solid #E2E8F0", marginBottom: 36 }}>
          {tabs.map(t => (
            <button key={t.id} onClick={() => setActive(t.id)} style={{
              fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: 14,
              color: active === t.id ? "#E8872E" : "#94A3B8",
              background: "none", border: "none", cursor: "pointer",
              padding: "10px 28px 12px",
              borderBottom: active === t.id ? "2px solid #E8872E" : "2px solid transparent",
              marginBottom: -2, letterSpacing: "-0.01em", transition: "color 0.2s",
            }}>{t.label}</button>
          ))}
        </div>
        <p style={{ fontFamily: "Inter, sans-serif", fontWeight: 400, fontSize: 15, color: "#475569", lineHeight: 1.75, margin: "0 0 32px", maxWidth: 560 }}>{tab.tagline}</p>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
          {tab.features.map((f, i) => (
            <div key={i} style={{ background: cardBg, border: "1px solid #E2E8F0", borderRadius: 12, padding: "24px 28px" }}>
              <div style={{ fontSize: 22, marginBottom: 12 }}>{f.icon}</div>
              <div style={{ fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: 14, color: "#0F172A", letterSpacing: "-0.02em", marginBottom: 8 }}>{f.title}</div>
              <div style={{ fontFamily: "Inter, sans-serif", fontWeight: 400, fontSize: 13, color: "#64748B", lineHeight: 1.7 }}>{f.body}</div>
            </div>
          ))}
        </div>
        <div style={{ marginTop: 32, padding: "20px 28px", background: "#FDF6F0", border: "1px solid #F4E8DE", borderRadius: 12, display: "flex", alignItems: "center", gap: 16 }}>
          <div style={{ width: 3, minHeight: 48, background: "#E8872E", borderRadius: 2, flexShrink: 0 }} />
          <p style={{ fontFamily: "Inter, sans-serif", fontWeight: 500, fontSize: 13, color: "#334155", lineHeight: 1.7, margin: 0 }}>{tab.quote}</p>
        </div>
      </div>
    </div>
  );
}

const MARKETS = [
  { icon: "🏘️", title: "Community Resilience", body: "Powering critical neighborhood facilities, community centers, and urban infrastructure — ensuring continuity for the people who need it most." },
  { icon: "⚡", title: "Utility-Scale BESS", body: "Large-scale storage operations integrated with Dots OS™ intelligence and experienced field teams — built for grid operators who demand performance." },
  { icon: "🏭", title: "Commercial & Industrial", body: "Optimizing uptime, reducing energy costs, and strengthening operational resilience for industrial and commercial asset owners." },
  { icon: "🏛️", title: "Public Sector & Institutions", body: "Supporting government buildings, schools, hospitals, and civic infrastructure with reliable, long-duration energy systems built to public-sector standards." },
  { icon: "🚨", title: "Mobile & Emergency Response", body: "Rapidly deployable battery systems for emergency power, disaster response, and temporary critical infrastructure — ready when it matters most." },
];

function MarketCard({ m }) {
  return (
    <div style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 12, padding: "24px 22px", display: "flex", flexDirection: "column", gap: 12 }}>
      <span style={{ fontSize: 24 }}>{m.icon}</span>
      <div style={{ fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: 14, color: "#F8FAFC", letterSpacing: "-0.02em" }}>{m.title}</div>
      <div style={{ fontFamily: "Inter, sans-serif", fontWeight: 400, fontSize: 12, color: "#64748B", lineHeight: 1.7 }}>{m.body}</div>
    </div>
  );
}

function MarketsSection() {
  return (
    <div style={{ background: "#0F172A", padding: "56px 0", display: "flex", flexDirection: "column", alignItems: "center" }}>
      <div style={{ width: 720 }}>
        <div style={{ fontFamily: "JetBrains Mono, monospace", color: "#E8872E", fontSize: 10, letterSpacing: "0.06em", textTransform: "uppercase", marginBottom: 12 }}>Core Markets</div>
        <div style={{ marginBottom: 48 }}>
          <h2 style={{ fontFamily: "Inter, sans-serif", fontWeight: 700, fontSize: 28, color: "#F8FAFC", letterSpacing: "-0.03em", margin: "0 0 10px" }}>Where Reliability Is Non-Negotiable.</h2>
          <p style={{ fontFamily: "Inter, sans-serif", fontWeight: 400, fontSize: 14, color: "#64748B", margin: 0, lineHeight: 1.6 }}>
            From community-based microgrids to utility-scale operations — trusted, proven, and operational across the markets that cannot afford to fail.
          </p>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 16, marginBottom: 16 }}>
          {MARKETS.slice(0, 3).map((m, i) => <MarketCard key={i} m={m} />)}
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, maxWidth: 480, margin: "0 auto" }}>
          {MARKETS.slice(3).map((m, i) => <MarketCard key={i} m={m} />)}
        </div>
        <div style={{ marginTop: 40, padding: "18px 28px", background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 12, display: "flex", alignItems: "center", gap: 16 }}>
          <div style={{ width: 3, minHeight: 36, background: "#E8872E", borderRadius: 2, flexShrink: 0 }} />
          <p style={{ fontFamily: "Inter, sans-serif", fontWeight: 500, fontSize: 13, color: "#94A3B8", lineHeight: 1.7, margin: 0 }}>
            Trusted partner to world-leading battery cell suppliers — and the communities, utilities, and institutions that depend on them.
          </p>
        </div>
      </div>
    </div>
  );
}

const PARTNERS = [
  "Battery Cell Supplier A", "Grid Solutions Co.", "StorageTech Inc.",
  "Energy Systems Ltd.", "PowerGrid Alliance", "NaIon Technologies",
  "Infrastructure Group", "CleanGrid Partners", "Resilient Energy Co.",
];

function PartnersSection() {
  const trackRef = useRef(null);
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    let x = 0;
    const speed = 0.5;
    const totalW = track.scrollWidth / 2;
    let raf;
    function animate() {
      x -= speed;
      if (Math.abs(x) >= totalW) x = 0;
      track.style.transform = "translateX(" + x + "px)";
      raf = requestAnimationFrame(animate);
    }
    animate();
    return () => cancelAnimationFrame(raf);
  }, []);
  const logos = [...PARTNERS, ...PARTNERS];
  return (
    <div style={{ background: "#FFFFFF", padding: "56px 0", overflow: "hidden" }}>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", marginBottom: 40 }}>
        <div style={{ fontFamily: "JetBrains Mono, monospace", color: "#C2713A", fontSize: 10, letterSpacing: "0.06em", textTransform: "uppercase", marginBottom: 12 }}>Partners & Manufacturers</div>
        <h2 style={{ fontFamily: "Inter, sans-serif", fontWeight: 700, fontSize: 28, color: "#0F172A", letterSpacing: "-0.03em", margin: "0 0 10px", textAlign: "center" }}>Built on World-Class Partnerships.</h2>
        <p style={{ fontFamily: "Inter, sans-serif", fontWeight: 400, fontSize: 14, color: "#64748B", margin: 0, lineHeight: 1.6, textAlign: "center", maxWidth: 560 }}>
          We partner with leading battery cell suppliers, technology providers, utilities, municipalities, and infrastructure specialists to deliver energy systems that perform at the highest level.
        </p>
      </div>
      <div style={{ position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: 80, background: "linear-gradient(to right, #FFFFFF, transparent)", zIndex: 2 }} />
        <div style={{ position: "absolute", right: 0, top: 0, bottom: 0, width: 80, background: "linear-gradient(to left, #FFFFFF, transparent)", zIndex: 2 }} />
        <div ref={trackRef} style={{ display: "flex", gap: 24, width: "max-content" }}>
          {logos.map((name, i) => (
            <div key={i} style={{ flexShrink: 0, width: 160, height: 64, background: "#F8FAFC", border: "1px solid #E2E8F0", borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", padding: "0 16px" }}>
              <span style={{ fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: 11, color: "#94A3B8", textAlign: "center", letterSpacing: "-0.01em" }}>{name}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function CTASection() {
  return (
    <div style={{ background: "#F8FAFC", padding: "72px 0 56px", display: "flex", flexDirection: "column", alignItems: "center" }}>
      <div style={{ width: 720 }}>
        <div style={{ fontFamily: "JetBrains Mono, monospace", color: "#C2713A", fontSize: 10, letterSpacing: "0.06em", textTransform: "uppercase", marginBottom: 16, textAlign: "center" }}>Connect With Us</div>
        <h2 style={{ fontFamily: "Inter, sans-serif", fontWeight: 700, fontSize: 32, color: "#0F172A", letterSpacing: "-0.035em", margin: "0 0 16px", textAlign: "center", lineHeight: 1.2 }}>
          Let's Build a Resilient Energy<br />Network Together.
        </h2>
        <p style={{ fontFamily: "Inter, sans-serif", fontWeight: 400, fontSize: 15, color: "#475569", lineHeight: 1.75, textAlign: "center", maxWidth: 540, margin: "0 auto 48px" }}>
          Whether you're deploying utility-scale storage or strengthening critical community infrastructure, Dots Energy delivers battery-based energy systems built to perform under real-world conditions.
        </p>
        <div style={{ textAlign: "center" }}>
          <button
            style={{ fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: 14, color: "#FFFFFF", background: "#E8872E", border: "none", borderRadius: 10, padding: "14px 36px", cursor: "pointer", letterSpacing: "-0.01em", boxShadow: "0 4px 16px rgba(232,135,46,0.3)" }}
            onMouseEnter={e => e.currentTarget.style.background = "#A85E2F"}
            onMouseLeave={e => e.currentTarget.style.background = "#E8872E"}
          >
            Connect with Us
          </button>
        </div>
      </div>
    </div>
  );
}

function Footer() {
  return (
    <div style={{ background: "#0F172A", padding: "32px 0", display: "flex", flexDirection: "column", alignItems: "center" }}>
      <div style={{ width: 720, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
            {["#E8D4BF", "#2C2C2C", "#E8872E"].map((c, i) => (
              <div key={i} style={{ width: 8, height: 8, borderRadius: "50%", background: c }} />
            ))}
          </div>
          <span style={{ fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: 14, color: "#F8FAFC", letterSpacing: "-0.02em" }}>Dots Energy</span>
        </div>
        <p style={{ fontFamily: "JetBrains Mono, monospace", fontSize: 10, color: "#334155", letterSpacing: "0.04em", textTransform: "uppercase", margin: 0 }}>
          Turning static infrastructure into living energy networks.
        </p>
        <p style={{ fontFamily: "JetBrains Mono, monospace", fontSize: 10, color: "#334155", letterSpacing: "0.04em", margin: 0 }}>
          © 2026 Dots Energy Inc.
        </p>
      </div>
    </div>
  );
}

function NavBar() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const el = document.querySelector("#dots-page");
    if (!el) return;
    const onScroll = () => setScrolled(el.scrollTop > 10);
    el.addEventListener("scroll", onScroll);
    return () => el.removeEventListener("scroll", onScroll);
  }, []);
  const links = ["Platform", "Projects", "Global Footprint"];
  return (
    <div style={{
      position: "sticky", top: 0, zIndex: 100,
      background: scrolled ? "rgba(248,250,252,0.92)" : "#F8FAFC",
      backdropFilter: scrolled ? "blur(12px)" : "none",
      borderBottom: scrolled ? "1px solid #E2E8F0" : "1px solid transparent",
      transition: "all 0.25s ease",
      padding: "0 32px",
      display: "flex", alignItems: "center", justifyContent: "space-between",
      height: 56,
    }}>
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
          {["#E8D4BF", "#2C2C2C", "#E8872E"].map((c, i) => (
            <div key={i} style={{ width: 8, height: 8, borderRadius: "50%", background: c, border: i === 0 ? "1px solid #CBD5E1" : "none", boxShadow: i === 2 ? "0 0 6px #E8872E88" : "none" }} />
          ))}
        </div>
        <span style={{ fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: 15, color: "#0F172A", letterSpacing: "-0.02em" }}>Dots Energy</span>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
        {links.map(l => (
          <button key={l} style={{
            fontFamily: "Inter, sans-serif", fontWeight: 500, fontSize: 13,
            color: "#64748B", background: "none", border: "none", cursor: "pointer",
            padding: "6px 14px", borderRadius: 6, letterSpacing: "-0.01em",
            transition: "color 0.15s, background 0.15s",
          }}
            onMouseEnter={e => { e.currentTarget.style.color = "#0F172A"; e.currentTarget.style.background = "#F1F5F9"; }}
            onMouseLeave={e => { e.currentTarget.style.color = "#64748B"; e.currentTarget.style.background = "none"; }}
          >{l}</button>
        ))}
      </div>
      <button style={{
        fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: 12,
        color: "#FFFFFF", background: "#E8872E", border: "none",
        borderRadius: 8, padding: "8px 18px", cursor: "pointer",
        letterSpacing: "-0.01em", boxShadow: "0 2px 8px rgba(232,135,46,0.25)",
        transition: "background 0.15s",
      }}
        onMouseEnter={e => e.currentTarget.style.background = "#A85E2F"}
        onMouseLeave={e => e.currentTarget.style.background = "#E8872E"}
      >
        Connect with Us
      </button>
    </div>
  );
}

export default function DotsEnergyPage() {
  return (
    <div id="dots-page" style={{ fontFamily: "Inter, sans-serif", background: "#F8FAFC", height: "100vh", overflowY: "auto" }}>
      <NavBar />
      <HeroSection />
      <div style={{ height: 48 }} />
      <PhilosophySection label="Design Philosophy" headline="Built Different. By Design." tabs={DESIGN_TABS} bg="#FFFFFF" />
      <div style={{ height: 2, background: "#E2E8F0" }} />
      <PhilosophySection label="Operating Philosophy" headline="How We Run What We Build." tabs={OPERATING_TABS} bg="#F8FAFC" />
      <MarketsSection />
      <PartnersSection />
      <CTASection />
      <Footer />
    </div>
  );
}
