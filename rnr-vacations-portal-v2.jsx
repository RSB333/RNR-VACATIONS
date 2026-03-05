import { useState, useEffect, useRef } from "react";

/*
  RNR VACATIONS — Editorial Luxury Resort Aesthetic
  Warm sand + deep navy + burnished gold
  Typography: DM Serif Display (headlines) + DM Sans (body)
  Glassmorphism cards, staggered reveals, parallax hero
*/

// ─── PALETTE ────────────────────────────────────────
const C = {
  sand: "#F6F1EB",
  sandDark: "#E8DFD3",
  cream: "#FDFAF6",
  navy: "#0C1B2A",
  navyLight: "#162B42",
  gold: "#C9A96E",
  goldLight: "#E2D1A8",
  goldDark: "#A8863C",
  white: "#FFFFFF",
  textDark: "#1A1A1A",
  textMid: "#5A5A5A",
  textLight: "#8A8A7E",
  accent: "#D4663A",
};

// ─── GOOGLE FONTS ───────────────────────────────────
const FontLoader = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700;1,9..40,400&family=Playfair+Display:ital,wght@0,400;0,700;0,900;1,400&display=swap');

    * { margin: 0; padding: 0; box-sizing: border-box; }
    html { scroll-behavior: smooth; }
    body { overflow-x: hidden; }

    @keyframes fadeUp {
      from { opacity: 0; transform: translateY(40px); }
      to { opacity: 1; transform: translateY(0); }
    }
    @keyframes fadeIn {
      from { opacity: 0; }
      to { opacity: 1; }
    }
    @keyframes slideRight {
      from { opacity: 0; transform: translateX(-30px); }
      to { opacity: 1; transform: translateX(0); }
    }
    @keyframes shimmer {
      0% { background-position: -200% center; }
      100% { background-position: 200% center; }
    }
    @keyframes float {
      0%, 100% { transform: translateY(0px); }
      50% { transform: translateY(-8px); }
    }
    @keyframes pulse2 {
      0%, 100% { opacity: 1; }
      50% { opacity: 0.4; }
    }
    @keyframes scaleIn {
      from { opacity: 0; transform: scale(0.95); }
      to { opacity: 1; transform: scale(1); }
    }

    .anim-fade-up { animation: fadeUp 0.8s ease-out both; }
    .anim-fade-in { animation: fadeIn 0.6s ease-out both; }
    .anim-slide-r { animation: slideRight 0.7s ease-out both; }
    .anim-scale { animation: scaleIn 0.6s ease-out both; }
    .delay-1 { animation-delay: 0.1s; }
    .delay-2 { animation-delay: 0.2s; }
    .delay-3 { animation-delay: 0.3s; }
    .delay-4 { animation-delay: 0.4s; }
    .delay-5 { animation-delay: 0.5s; }
    .delay-6 { animation-delay: 0.6s; }
    .delay-7 { animation-delay: 0.7s; }
    .delay-8 { animation-delay: 0.8s; }

    .gold-shimmer {
      background: linear-gradient(90deg, ${C.gold}, ${C.goldLight}, ${C.gold}, ${C.goldLight}, ${C.gold});
      background-size: 200% auto;
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      animation: shimmer 4s linear infinite;
    }

    .glass {
      background: rgba(255,255,255,0.06);
      backdrop-filter: blur(24px);
      -webkit-backdrop-filter: blur(24px);
      border: 1px solid rgba(255,255,255,0.1);
    }
    .glass-dark {
      background: rgba(12,27,42,0.4);
      backdrop-filter: blur(30px);
      -webkit-backdrop-filter: blur(30px);
      border: 1px solid rgba(255,255,255,0.08);
    }
    .glass-light {
      background: rgba(255,255,255,0.7);
      backdrop-filter: blur(20px);
      -webkit-backdrop-filter: blur(20px);
      border: 1px solid rgba(0,0,0,0.06);
    }

    .card-hover {
      transition: all 0.5s cubic-bezier(0.23, 1, 0.32, 1);
    }
    .card-hover:hover {
      transform: translateY(-6px);
      box-shadow: 0 24px 60px rgba(0,0,0,0.12);
    }

    .img-zoom img {
      transition: transform 0.9s cubic-bezier(0.23, 1, 0.32, 1);
    }
    .img-zoom:hover img {
      transform: scale(1.08);
    }

    ::selection {
      background: ${C.gold};
      color: ${C.navy};
    }
  `}</style>
);

// ─── USE INTERSECTION OBSERVER ──────────────────────
function useReveal(threshold = 0.15) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setVisible(true); obs.unobserve(el); } }, { threshold });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return [ref, visible];
}

// ─── REUSABLE COMPONENTS ────────────────────────────
const SectionLabel = ({ children }) => (
  <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 12 }}>
    <div style={{ width: 32, height: 1, background: C.gold }} />
    <span style={{ fontFamily: "'DM Sans'", fontSize: 11, fontWeight: 600, letterSpacing: 4, textTransform: "uppercase", color: C.gold }}>{children}</span>
  </div>
);

const Stars = ({ count = 5, size = 14 }) => (
  <span style={{ display: "inline-flex", gap: 2 }}>
    {[...Array(5)].map((_, i) => (
      <svg key={i} width={size} height={size} viewBox="0 0 20 20" fill={i < count ? C.gold : "#D1D1C7"}>
        <path d="M10 1l2.39 4.84 5.34.78-3.87 3.77.91 5.33L10 13.27l-4.77 2.51.91-5.33L2.27 6.68l5.34-.78L10 1z" />
      </svg>
    ))}
  </span>
);

// ─── DATA ───────────────────────────────────────────
const PROPERTIES = [
  { id: 1, name: "Grand Velas Riviera Nayarit", location: "Nuevo Vallarta", price: 289, img: "https://images.unsplash.com/photo-1582719508461-905c673771fd?w=800&h=600&fit=crop&q=80", beds: 2, guests: 6, rating: 4.9, reviews: 342, tier: "Elite", amenities: ["Beachfront", "All-Inclusive", "Spa"] },
  { id: 2, name: "Vidanta Grand Luxxe", location: "Nuevo Vallarta", price: 345, img: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800&h=600&fit=crop&q=80", beds: 3, guests: 8, rating: 4.8, reviews: 518, tier: "Elite", amenities: ["Golf", "Waterpark", "Fine Dining"] },
  { id: 3, name: "Marriott CasaMagna", location: "Puerto Vallarta", price: 199, img: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800&h=600&fit=crop&q=80", beds: 2, guests: 4, rating: 4.7, reviews: 267, tier: "Premium+", amenities: ["Ocean View", "Pool", "Restaurant"] },
  { id: 4, name: "Westin Resort & Spa", location: "Puerto Vallarta", price: 179, img: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&h=600&fit=crop&q=80", beds: 1, guests: 4, rating: 4.6, reviews: 189, tier: "Premium+", amenities: ["Beachfront", "Spa", "Kids Club"] },
  { id: 5, name: "Sunset Plaza Beach", location: "Puerto Vallarta", price: 215, img: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=800&h=600&fit=crop&q=80", beds: 2, guests: 5, rating: 4.7, reviews: 203, tier: "Premium+", amenities: ["All-Inclusive", "Beachfront", "Bar"] },
  { id: 6, name: "Playa Royale Residences", location: "Nuevo Vallarta", price: 149, img: "https://images.unsplash.com/photo-1584132967334-10e028bd69f7?w=800&h=600&fit=crop&q=80", beds: 2, guests: 6, rating: 4.4, reviews: 156, tier: "Premium", amenities: ["Pool", "Kitchen", "Wi-Fi"] },
];

const DESTINATIONS = [
  { name: "Puerto Vallarta", sub: "Mexico \u00b7 247 resorts", img: "https://images.unsplash.com/photo-1512813195386-6cf811ad3542?w=600&h=800&fit=crop&q=80" },
  { name: "Canc\u00fan", sub: "Mexico \u00b7 312 resorts", img: "https://images.unsplash.com/photo-1510097467424-192d713fd8b2?w=600&h=800&fit=crop&q=80" },
  { name: "Hawai\u02bbi", sub: "USA \u00b7 156 resorts", img: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600&h=800&fit=crop&q=80" },
  { name: "Los Cabos", sub: "Mexico \u00b7 134 resorts", img: "https://images.unsplash.com/photo-1519046904884-53103b34b206?w=600&h=800&fit=crop&q=80" },
];

const SCORING = [
  { dim: "Location", w: 25, icon: "\u{1F4CD}" }, { dim: "Amenities", w: 20, icon: "\u{1F3CA}" },
  { dim: "Reputation", w: 15, icon: "\u2B50" }, { dim: "Service", w: 15, icon: "\u{1F6CE}\uFE0F" },
  { dim: "Condition", w: 10, icon: "\u{1F3D7}\uFE0F" }, { dim: "Value", w: 10, icon: "\u{1F4B0}" },
  { dim: "Green", w: 5, icon: "\u{1F33F}" },
];

const TIERS_OWNER = [
  { name: "Silver", price: "Free", icon: "\u25CB", features: ["Basic listing", "Standard placement", "15% commission", "Email support"], highlight: false },
  { name: "Gold", price: "$99/mo", icon: "\u25C9", features: ["Priority placement", "12% commission", "Pro photography", "Analytics dashboard", "RCI/II sync"], highlight: true },
  { name: "Platinum", price: "$199/mo", icon: "\u25C8", features: ["Top 5% placement", "10% commission", "Video tours", "Dedicated manager", "Zero on repeats", "Revenue consulting"], highlight: false },
];

const TIERS_GUEST = [
  { name: "Explorer", price: "$99/yr", icon: "\u25CB", features: ["5% off bookings", "Early access deals", "Basic concierge", "Insurance discount"], highlight: false },
  { name: "Voyager", price: "$199/yr", icon: "\u25C9", features: ["10% off bookings", "Priority booking", "Full concierge", "Free cancellation", "Lounge access"], highlight: true },
  { name: "VIP", price: "$399/yr", icon: "\u25C8", features: ["15% off bookings", "Guaranteed upgrades", "24/7 personal agent", "Airport transfers", "RCI Points boost"], highlight: false },
];

// ─── TIER BADGE ─────────────────────────────────────
const TierBadge = ({ tier }) => {
  const map = {
    Elite: { bg: "rgba(201,169,110,0.15)", color: C.gold, border: "rgba(201,169,110,0.4)" },
    "Premium+": { bg: "rgba(12,27,42,0.08)", color: C.navy, border: "rgba(12,27,42,0.2)" },
    Premium: { bg: "rgba(90,90,90,0.08)", color: C.textMid, border: "rgba(90,90,90,0.2)" },
  };
  const s = map[tier] || map.Premium;
  return (
    <span style={{ fontFamily: "'DM Sans'", fontSize: 10, fontWeight: 700, letterSpacing: 2, textTransform: "uppercase", padding: "5px 12px", borderRadius: 6, background: s.bg, color: s.color, border: `1px solid ${s.border}` }}>
      {tier}
    </span>
  );
};

// ═══════════════════════════════════════════════════
// NAVIGATION
// ═══════════════════════════════════════════════════
const Nav = ({ scrolled }) => (
  <nav style={{
    position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
    transition: "all 0.5s cubic-bezier(0.23,1,0.32,1)",
    background: scrolled ? "rgba(253,250,246,0.92)" : "transparent",
    backdropFilter: scrolled ? "blur(20px)" : "none",
    borderBottom: scrolled ? "1px solid rgba(0,0,0,0.06)" : "1px solid transparent",
  }}>
    <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 32px", display: "flex", alignItems: "center", justifyContent: "space-between", height: 76 }}>
      <div style={{ display: "flex", alignItems: "baseline", gap: 4, cursor: "pointer" }}>
        <span style={{ fontFamily: "'DM Serif Display'", fontSize: 28, fontWeight: 400, color: scrolled ? C.navy : C.white, transition: "color 0.4s", letterSpacing: -0.5 }}>RNR</span>
        <span style={{ fontFamily: "'DM Sans'", fontSize: 9, fontWeight: 600, letterSpacing: 4, textTransform: "uppercase", color: scrolled ? C.gold : C.goldLight, transition: "color 0.4s", marginLeft: 2 }}>vacations</span>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 32 }}>
        {["Destinations", "Properties", "Memberships", "List Property"].map(t => (
          <span key={t} style={{ fontFamily: "'DM Sans'", fontSize: 13, fontWeight: 500, color: scrolled ? C.textMid : "rgba(255,255,255,0.75)", cursor: "pointer", transition: "color 0.3s", letterSpacing: 0.3 }}>{t}</span>
        ))}
        <button style={{
          fontFamily: "'DM Sans'", fontSize: 12, fontWeight: 600, letterSpacing: 1.5, textTransform: "uppercase",
          padding: "10px 24px", borderRadius: 100, border: "none", cursor: "pointer",
          background: scrolled ? C.navy : "rgba(255,255,255,0.15)",
          color: scrolled ? C.white : C.white,
          backdropFilter: scrolled ? "none" : "blur(10px)",
          transition: "all 0.3s",
        }}>Get Started</button>
      </div>
    </div>
  </nav>
);

// ═══════════════════════════════════════════════════
// HERO
// ═══════════════════════════════════════════════════
const Hero = () => (
  <section style={{ position: "relative", minHeight: "100vh", display: "flex", alignItems: "center", overflow: "hidden" }}>
    {/* Background Image */}
    <div style={{ position: "absolute", inset: 0 }}>
      <img src="https://images.unsplash.com/photo-1582719508461-905c673771fd?w=1920&h=1080&fit=crop&q=85" alt="" style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center 40%" }} />
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(135deg, rgba(12,27,42,0.85) 0%, rgba(12,27,42,0.5) 40%, rgba(12,27,42,0.3) 70%, rgba(12,27,42,0.6) 100%)" }} />
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to bottom, rgba(12,27,42,0.4) 0%, transparent 30%, transparent 70%, rgba(12,27,42,0.9) 100%)" }} />
    </div>

    {/* Decorative Elements */}
    <div style={{ position: "absolute", top: "15%", right: "8%", width: 200, height: 200, border: `1px solid rgba(201,169,110,0.15)`, borderRadius: "50%", animation: "float 6s ease-in-out infinite" }} />
    <div style={{ position: "absolute", bottom: "20%", left: "5%", width: 120, height: 120, border: `1px solid rgba(201,169,110,0.1)`, borderRadius: "50%", animation: "float 8s ease-in-out infinite 1s" }} />

    <div style={{ position: "relative", zIndex: 10, maxWidth: 1280, margin: "0 auto", padding: "140px 32px 80px", width: "100%" }}>
      <div style={{ maxWidth: 720 }}>
        {/* Badge */}
        <div className="anim-fade-up" style={{ display: "inline-flex", alignItems: "center", gap: 10, padding: "8px 20px", borderRadius: 100, background: "rgba(201,169,110,0.12)", border: "1px solid rgba(201,169,110,0.25)", marginBottom: 36 }}>
          <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#5BCC6C", animation: "pulse2 2s infinite" }} />
          <span style={{ fontFamily: "'DM Sans'", fontSize: 12, fontWeight: 600, color: C.goldLight, letterSpacing: 1 }}>NOW LIVE IN PUERTO VALLARTA</span>
        </div>

        {/* Headline */}
        <h1 className="anim-fade-up delay-1" style={{ fontFamily: "'Playfair Display'", fontSize: "clamp(48px, 7vw, 88px)", fontWeight: 400, lineHeight: 1.05, color: C.white, marginBottom: 28, letterSpacing: -1 }}>
          The Art of<br />
          <span style={{ fontStyle: "italic" }} className="gold-shimmer">Timeshare</span>
          {" "}Travel
        </h1>

        {/* Subtext */}
        <p className="anim-fade-up delay-2" style={{ fontFamily: "'DM Sans'", fontSize: 18, lineHeight: 1.75, color: "rgba(255,255,255,0.7)", maxWidth: 520, marginBottom: 48, fontWeight: 300 }}>
          Discover AI-verified luxury stays at 4,000+ resorts across 110 countries. Integrated with RCI & Interval International.
        </p>

        {/* Search Bar */}
        <div className="anim-fade-up delay-3 glass-dark" style={{ borderRadius: 20, padding: 6, maxWidth: 640 }}>
          <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center" }}>
            {[
              { label: "DESTINATION", val: "Puerto Vallarta" },
              { label: "CHECK IN", val: "Select dates" },
              { label: "GUESTS", val: "2 Adults" },
            ].map((f, i) => (
              <div key={i} style={{ flex: 1, minWidth: 130, padding: "14px 20px" }}>
                <div style={{ fontFamily: "'DM Sans'", fontSize: 9, fontWeight: 700, letterSpacing: 2.5, color: "rgba(255,255,255,0.4)", marginBottom: 4 }}>{f.label}</div>
                <div style={{ fontFamily: "'DM Sans'", fontSize: 14, color: C.white, fontWeight: 400 }}>{f.val}</div>
              </div>
            ))}
            <button style={{
              margin: 4, padding: "14px 28px", borderRadius: 14, border: "none", cursor: "pointer",
              fontFamily: "'DM Sans'", fontSize: 13, fontWeight: 700, letterSpacing: 1,
              background: `linear-gradient(135deg, ${C.gold}, ${C.goldDark})`, color: C.navy,
              transition: "transform 0.3s, box-shadow 0.3s",
            }}>Search</button>
          </div>
        </div>
      </div>

      {/* Bottom Stats */}
      <div className="anim-fade-up delay-5" style={{ display: "flex", gap: 48, marginTop: 80, paddingTop: 32, borderTop: "1px solid rgba(255,255,255,0.08)" }}>
        {[{ v: "4,000+", l: "Resorts" }, { v: "110", l: "Countries" }, { v: "15%", l: "Service Fee" }, { v: "$2.3M", l: "Projected ARR" }].map((s, i) => (
          <div key={i}>
            <div style={{ fontFamily: "'DM Serif Display'", fontSize: 28, color: C.white }}>{s.v}</div>
            <div style={{ fontFamily: "'DM Sans'", fontSize: 11, fontWeight: 500, letterSpacing: 2, color: "rgba(255,255,255,0.4)", textTransform: "uppercase", marginTop: 4 }}>{s.l}</div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

// ═══════════════════════════════════════════════════
// FEATURED PROPERTIES
// ═══════════════════════════════════════════════════
const Properties = () => {
  const [ref, vis] = useReveal();
  return (
    <section ref={ref} style={{ padding: "120px 0", background: C.cream }}>
      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 32px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 56 }}>
          <div className={vis ? "anim-slide-r" : ""} style={{ opacity: vis ? 1 : 0 }}>
            <SectionLabel>Featured Stays</SectionLabel>
            <h2 style={{ fontFamily: "'Playfair Display'", fontSize: 44, fontWeight: 400, color: C.navy, lineHeight: 1.15, letterSpacing: -0.5 }}>
              AI-Classified<br /><span style={{ fontStyle: "italic", color: C.gold }}>Luxury</span> Properties
            </h2>
          </div>
          <span style={{ fontFamily: "'DM Sans'", fontSize: 13, fontWeight: 600, color: C.gold, cursor: "pointer", letterSpacing: 0.5 }}>View all properties &rarr;</span>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 24 }}>
          {PROPERTIES.map((p, i) => (
            <div key={p.id}
              className={`card-hover img-zoom ${vis ? "anim-scale delay-" + (i + 1) : ""}`}
              style={{ opacity: vis ? 1 : 0, borderRadius: 20, overflow: "hidden", background: C.white, boxShadow: "0 2px 20px rgba(0,0,0,0.04)" }}
            >
              <div style={{ position: "relative", height: 240, overflow: "hidden" }}>
                <img src={p.img} alt={p.name} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(0,0,0,0.3), transparent 50%)" }} />
                <div style={{ position: "absolute", top: 16, left: 16 }}><TierBadge tier={p.tier} /></div>
                <div style={{ position: "absolute", bottom: 16, right: 16, display: "flex", alignItems: "center", gap: 6 }} className="glass-dark" >
                  <div style={{ padding: "6px 12px", borderRadius: 8, display: "flex", alignItems: "center", gap: 4 }}>
                    <span style={{ color: C.gold, fontSize: 13 }}>{"\u2605"}</span>
                    <span style={{ fontFamily: "'DM Sans'", fontSize: 13, fontWeight: 700, color: C.white }}>{p.rating}</span>
                    <span style={{ fontFamily: "'DM Sans'", fontSize: 11, color: "rgba(255,255,255,0.5)" }}>({p.reviews})</span>
                  </div>
                </div>
              </div>
              <div style={{ padding: "24px 24px 28px" }}>
                <h3 style={{ fontFamily: "'DM Serif Display'", fontSize: 20, color: C.navy, marginBottom: 4, fontWeight: 400 }}>{p.name}</h3>
                <p style={{ fontFamily: "'DM Sans'", fontSize: 13, color: C.textLight, marginBottom: 16 }}>{p.location}, Mexico</p>
                <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 20 }}>
                  {p.amenities.map((a, j) => (
                    <span key={j} style={{ fontFamily: "'DM Sans'", fontSize: 11, fontWeight: 500, padding: "4px 10px", borderRadius: 100, background: C.sand, color: C.textMid, letterSpacing: 0.3 }}>{a}</span>
                  ))}
                </div>
                <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", paddingTop: 16, borderTop: `1px solid ${C.sandDark}` }}>
                  <div>
                    <span style={{ fontFamily: "'DM Serif Display'", fontSize: 28, color: C.navy }}>${p.price}</span>
                    <span style={{ fontFamily: "'DM Sans'", fontSize: 13, color: C.textLight }}> /night</span>
                  </div>
                  <span style={{ fontFamily: "'DM Sans'", fontSize: 12, color: C.textLight }}>{p.beds} BR &middot; {p.guests} guests</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// ═══════════════════════════════════════════════════
// CLASSIFICATION SYSTEM
// ═══════════════════════════════════════════════════
const Classification = () => {
  const [ref, vis] = useReveal();
  return (
    <section ref={ref} style={{ padding: "120px 0", background: C.navy, position: "relative", overflow: "hidden" }}>
      {/* Decorative bg */}
      <div style={{ position: "absolute", top: -100, right: -100, width: 400, height: 400, borderRadius: "50%", background: `radial-gradient(circle, rgba(201,169,110,0.06), transparent 70%)` }} />

      <div style={{ maxWidth: 1000, margin: "0 auto", padding: "0 32px", position: "relative" }}>
        <div className={vis ? "anim-fade-up" : ""} style={{ opacity: vis ? 1 : 0, textAlign: "center", marginBottom: 72 }}>
          <SectionLabel>Proprietary Technology</SectionLabel>
          <h2 style={{ fontFamily: "'Playfair Display'", fontSize: 44, fontWeight: 400, color: C.white, lineHeight: 1.15, letterSpacing: -0.5 }}>
            7-Dimension <span style={{ fontStyle: "italic", color: C.gold }}>AI</span> Classification
          </h2>
          <p style={{ fontFamily: "'DM Sans'", fontSize: 16, color: "rgba(255,255,255,0.5)", maxWidth: 500, margin: "20px auto 0", lineHeight: 1.7, fontWeight: 300 }}>
            Every property scored across seven critical dimensions for transparent quality you can trust.
          </p>
        </div>

        {/* Scoring Bars */}
        <div style={{ marginBottom: 64 }}>
          {SCORING.map((s, i) => (
            <div key={i}
              className={vis ? `anim-slide-r delay-${i + 1}` : ""}
              style={{ opacity: vis ? 1 : 0, display: "flex", alignItems: "center", gap: 20, marginBottom: 20 }}
            >
              <span style={{ fontSize: 22, width: 36, textAlign: "center" }}>{s.icon}</span>
              <span style={{ fontFamily: "'DM Sans'", fontSize: 14, fontWeight: 600, color: C.white, width: 90, letterSpacing: 0.3 }}>{s.dim}</span>
              <div style={{ flex: 1, height: 6, borderRadius: 100, background: "rgba(255,255,255,0.06)", overflow: "hidden" }}>
                <div style={{
                  height: "100%", borderRadius: 100, width: vis ? `${s.w * 4}%` : "0%",
                  background: `linear-gradient(90deg, ${C.gold}, ${C.goldLight})`,
                  transition: `width 1.2s cubic-bezier(0.23,1,0.32,1) ${i * 0.1}s`,
                }} />
              </div>
              <span style={{ fontFamily: "'DM Sans'", fontSize: 13, fontWeight: 700, color: C.gold, width: 36, textAlign: "right" }}>{s.w}%</span>
            </div>
          ))}
        </div>

        {/* Tier Cards */}
        <div style={{ display: "flex", justifyContent: "center", gap: 16, flexWrap: "wrap" }}>
          {[
            { label: "Elite", range: "90\u2013100", pct: "Top 5%", stars: 5, glow: C.gold },
            { label: "Premium+", range: "80\u201389", pct: "Top 15%", stars: 4, glow: "rgba(255,255,255,0.2)" },
            { label: "Premium", range: "70\u201379", pct: "Top 30%", stars: 4, glow: "rgba(255,255,255,0.1)" },
            { label: "Superior", range: "60\u201369", pct: "Top 50%", stars: 3, glow: "rgba(255,255,255,0.05)" },
            { label: "Standard", range: "50\u201359", pct: "Remaining", stars: 2, glow: "rgba(255,255,255,0.03)" },
          ].map((t, i) => (
            <div key={i} className={vis ? `anim-scale delay-${i + 3}` : ""} style={{
              opacity: vis ? 1 : 0, padding: "20px 24px", borderRadius: 16, textAlign: "center", minWidth: 120,
              background: `rgba(255,255,255,0.03)`, border: `1px solid rgba(255,255,255,0.08)`,
              boxShadow: i === 0 ? `0 0 40px rgba(201,169,110,0.1)` : "none",
            }}>
              <Stars count={t.stars} size={12} />
              <div style={{ fontFamily: "'DM Sans'", fontWeight: 700, fontSize: 13, color: C.white, marginTop: 8 }}>{t.label}</div>
              <div style={{ fontFamily: "'DM Sans'", fontSize: 11, color: "rgba(255,255,255,0.4)" }}>{t.range} pts</div>
              <div style={{ fontFamily: "'DM Sans'", fontSize: 11, fontWeight: 700, color: C.gold, marginTop: 6 }}>{t.pct}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// ═══════════════════════════════════════════════════
// DESTINATIONS
// ═══════════════════════════════════════════════════
const Destinations = () => {
  const [ref, vis] = useReveal();
  return (
    <section ref={ref} style={{ padding: "120px 0", background: C.sand }}>
      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 32px" }}>
        <div className={vis ? "anim-slide-r" : ""} style={{ opacity: vis ? 1 : 0, marginBottom: 56 }}>
          <SectionLabel>Explore</SectionLabel>
          <h2 style={{ fontFamily: "'Playfair Display'", fontSize: 44, fontWeight: 400, color: C.navy, letterSpacing: -0.5 }}>
            Where Will You <span style={{ fontStyle: "italic", color: C.gold }}>Escape?</span>
          </h2>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr", gap: 20 }}>
          {DESTINATIONS.map((d, i) => (
            <div key={i}
              className={`card-hover img-zoom ${vis ? `anim-scale delay-${i + 2}` : ""}`}
              style={{ opacity: vis ? 1 : 0, position: "relative", borderRadius: 24, overflow: "hidden", aspectRatio: "3/4", cursor: "pointer" }}
            >
              <img src={d.img} alt={d.name} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
              <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(12,27,42,0.85) 0%, rgba(12,27,42,0.1) 50%, transparent)" }} />
              <div style={{ position: "absolute", bottom: 28, left: 28 }}>
                <h3 style={{ fontFamily: "'DM Serif Display'", fontSize: 24, color: C.white, marginBottom: 4 }}>{d.name}</h3>
                <p style={{ fontFamily: "'DM Sans'", fontSize: 12, color: "rgba(255,255,255,0.6)", letterSpacing: 0.5 }}>{d.sub}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// ═══════════════════════════════════════════════════
// MEMBERSHIPS
// ═══════════════════════════════════════════════════
const Memberships = () => {
  const [tab, setTab] = useState("owners");
  const [ref, vis] = useReveal();
  const tiers = tab === "owners" ? TIERS_OWNER : TIERS_GUEST;

  return (
    <section ref={ref} style={{ padding: "120px 0", background: C.cream }}>
      <div style={{ maxWidth: 1000, margin: "0 auto", padding: "0 32px" }}>
        <div className={vis ? "anim-fade-up" : ""} style={{ opacity: vis ? 1 : 0, textAlign: "center", marginBottom: 56 }}>
          <SectionLabel>Membership</SectionLabel>
          <h2 style={{ fontFamily: "'Playfair Display'", fontSize: 44, fontWeight: 400, color: C.navy, letterSpacing: -0.5, marginBottom: 24 }}>
            Choose Your <span style={{ fontStyle: "italic", color: C.gold }}>Tier</span>
          </h2>
          <div style={{ display: "inline-flex", borderRadius: 100, padding: 4, background: C.white, boxShadow: "0 2px 12px rgba(0,0,0,0.04)" }}>
            {["owners", "guests"].map(t => (
              <button key={t} onClick={() => setTab(t)} style={{
                fontFamily: "'DM Sans'", fontSize: 13, fontWeight: 600, padding: "10px 28px", borderRadius: 100, border: "none", cursor: "pointer",
                background: tab === t ? C.navy : "transparent", color: tab === t ? C.white : C.textMid,
                transition: "all 0.3s", letterSpacing: 0.5,
              }}>{t === "owners" ? "Property Owners" : "Travelers"}</button>
            ))}
          </div>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20 }}>
          {tiers.map((t, i) => (
            <div key={i}
              className={`card-hover ${vis ? `anim-scale delay-${i + 2}` : ""}`}
              style={{
                opacity: vis ? 1 : 0, padding: 36, borderRadius: 24, display: "flex", flexDirection: "column",
                background: t.highlight ? C.navy : C.white,
                border: t.highlight ? "none" : `1px solid ${C.sandDark}`,
                boxShadow: t.highlight ? "0 20px 60px rgba(12,27,42,0.2)" : "0 2px 16px rgba(0,0,0,0.03)",
                position: "relative",
              }}
            >
              {t.highlight && (
                <div style={{ position: "absolute", top: -12, left: "50%", transform: "translateX(-50%)", fontFamily: "'DM Sans'", fontSize: 10, fontWeight: 700, letterSpacing: 2, textTransform: "uppercase", padding: "5px 16px", borderRadius: 100, background: `linear-gradient(135deg, ${C.gold}, ${C.goldDark})`, color: C.navy }}>
                  MOST POPULAR
                </div>
              )}
              <div style={{ marginBottom: 24, marginTop: t.highlight ? 8 : 0 }}>
                <div style={{ fontFamily: "'DM Serif Display'", fontSize: 28, color: t.highlight ? C.white : C.navy, marginBottom: 4 }}>{t.name}</div>
                <div style={{ fontFamily: "'DM Sans'", fontSize: 15, fontWeight: 700, color: C.gold }}>{t.price}</div>
              </div>
              <ul style={{ listStyle: "none", padding: 0, flex: 1 }}>
                {t.features.map((f, j) => (
                  <li key={j} style={{ display: "flex", gap: 10, marginBottom: 14, fontFamily: "'DM Sans'", fontSize: 14, color: t.highlight ? "rgba(255,255,255,0.75)" : C.textMid, lineHeight: 1.5 }}>
                    <span style={{ color: C.gold, fontSize: 14, marginTop: 1 }}>{"\u2713"}</span>{f}
                  </li>
                ))}
              </ul>
              <button style={{
                marginTop: 24, width: "100%", padding: "14px 0", borderRadius: 100, border: "none", cursor: "pointer",
                fontFamily: "'DM Sans'", fontSize: 13, fontWeight: 700, letterSpacing: 1,
                background: t.highlight ? `linear-gradient(135deg, ${C.gold}, ${C.goldDark})` : C.sand,
                color: t.highlight ? C.navy : C.navy,
                transition: "all 0.3s",
              }}>Get Started</button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// ═══════════════════════════════════════════════════
// OWNER CTA
// ═══════════════════════════════════════════════════
const OwnerCTA = () => {
  const [ref, vis] = useReveal();
  return (
    <section ref={ref} style={{ padding: "120px 0", background: C.navy, position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: 0, opacity: 0.06, backgroundImage: "url('https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=1600&q=60')", backgroundSize: "cover", backgroundPosition: "center" }} />
      <div style={{ position: "absolute", inset: 0, background: `linear-gradient(135deg, ${C.navy}F5, ${C.navyLight}E0)` }} />
      <div style={{ maxWidth: 1000, margin: "0 auto", padding: "0 32px", position: "relative" }}>
        <div className={vis ? "anim-fade-up" : ""} style={{ opacity: vis ? 1 : 0, borderRadius: 32, padding: 64, background: "rgba(255,255,255,0.03)", border: "1px solid rgba(201,169,110,0.12)" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1.2fr 1fr", gap: 56, alignItems: "center" }}>
            <div>
              <SectionLabel>For Property Owners</SectionLabel>
              <h2 style={{ fontFamily: "'Playfair Display'", fontSize: 40, fontWeight: 400, color: C.white, lineHeight: 1.15, marginBottom: 20, letterSpacing: -0.5 }}>
                List Your <span style={{ fontStyle: "italic", color: C.gold }}>Timeshare</span>
              </h2>
              <p style={{ fontFamily: "'DM Sans'", fontSize: 15, color: "rgba(255,255,255,0.55)", lineHeight: 1.8, marginBottom: 32, fontWeight: 300 }}>
                Join 4,000+ resorts on the RNR network. AI-powered pricing, professional photography, and verified global travelers. RCI & Interval International integrated.
              </p>
              {["15% service fee \u2014 lowest in industry", "AI classification boosts visibility", "RCI & Interval International sync", "Dedicated manager for Platinum+"].map((f, i) => (
                <div key={i} style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 12 }}>
                  <span style={{ color: C.gold, fontSize: 12 }}>{"\u2713"}</span>
                  <span style={{ fontFamily: "'DM Sans'", fontSize: 14, color: "rgba(255,255,255,0.65)" }}>{f}</span>
                </div>
              ))}
              <button style={{
                marginTop: 28, padding: "14px 36px", borderRadius: 100, border: "none", cursor: "pointer",
                fontFamily: "'DM Sans'", fontSize: 13, fontWeight: 700, letterSpacing: 1,
                background: `linear-gradient(135deg, ${C.gold}, ${C.goldDark})`, color: C.navy,
              }}>List Your Property &rarr;</button>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
              {[{ v: "$2,500", l: "Avg Booking" }, { v: "85%", l: "Retention" }, { v: "4.8\u2605", l: "Avg Rating" }, { v: "30%", l: "Repeat" }].map((s, i) => (
                <div key={i} style={{ padding: 24, borderRadius: 20, textAlign: "center", background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)" }}>
                  <div style={{ fontFamily: "'DM Serif Display'", fontSize: 28, color: C.gold }}>{s.v}</div>
                  <div style={{ fontFamily: "'DM Sans'", fontSize: 11, fontWeight: 600, letterSpacing: 2, color: "rgba(255,255,255,0.35)", textTransform: "uppercase", marginTop: 6 }}>{s.l}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// ═══════════════════════════════════════════════════
// HOW IT WORKS
// ═══════════════════════════════════════════════════
const HowItWorks = () => {
  const [ref, vis] = useReveal();
  return (
    <section ref={ref} style={{ padding: "120px 0", background: C.sand }}>
      <div style={{ maxWidth: 1000, margin: "0 auto", padding: "0 32px", textAlign: "center" }}>
        <div className={vis ? "anim-fade-up" : ""} style={{ opacity: vis ? 1 : 0, marginBottom: 64 }}>
          <SectionLabel>How It Works</SectionLabel>
          <h2 style={{ fontFamily: "'Playfair Display'", fontSize: 44, fontWeight: 400, color: C.navy, letterSpacing: -0.5 }}>
            Three Steps to <span style={{ fontStyle: "italic", color: C.gold }}>Paradise</span>
          </h2>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 32 }}>
          {[
            { n: "01", title: "Discover", desc: "Browse AI-classified properties. Filter by destination, tier, amenities, and exchange network compatibility.", icon: "\u{1F50D}" },
            { n: "02", title: "Book & Verify", desc: "Secure your stay with guaranteed booking. We verify every property and coordinate with RCI/Interval International.", icon: "\u{1F4CB}" },
            { n: "03", title: "Experience", desc: "Enjoy luxury stays at a fraction of hotel costs. Rate your experience to improve our classification system.", icon: "\u{1F334}" },
          ].map((s, i) => (
            <div key={i}
              className={`card-hover ${vis ? `anim-scale delay-${i + 2}` : ""}`}
              style={{ opacity: vis ? 1 : 0, padding: 40, borderRadius: 24, background: C.white, boxShadow: "0 2px 20px rgba(0,0,0,0.03)", textAlign: "center", position: "relative" }}
            >
              <div style={{ position: "absolute", top: -16, left: "50%", transform: "translateX(-50%)", width: 32, height: 32, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'DM Sans'", fontSize: 11, fontWeight: 800, background: C.navy, color: C.gold, letterSpacing: 0.5 }}>{s.n}</div>
              <div style={{ fontSize: 40, marginBottom: 16, marginTop: 12 }}>{s.icon}</div>
              <h3 style={{ fontFamily: "'DM Serif Display'", fontSize: 22, color: C.navy, marginBottom: 12, fontWeight: 400 }}>{s.title}</h3>
              <p style={{ fontFamily: "'DM Sans'", fontSize: 14, color: C.textLight, lineHeight: 1.75 }}>{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// ═══════════════════════════════════════════════════
// REVENUE TRANSPARENCY
// ═══════════════════════════════════════════════════
const Revenue = () => {
  const [ref, vis] = useReveal();
  return (
    <section ref={ref} style={{ padding: "120px 0", background: C.cream }}>
      <div style={{ maxWidth: 1000, margin: "0 auto", padding: "0 32px", textAlign: "center" }}>
        <div className={vis ? "anim-fade-up" : ""} style={{ opacity: vis ? 1 : 0, marginBottom: 56 }}>
          <SectionLabel>Transparency</SectionLabel>
          <h2 style={{ fontFamily: "'Playfair Display'", fontSize: 44, fontWeight: 400, color: C.navy, letterSpacing: -0.5 }}>
            How Money <span style={{ fontStyle: "italic", color: C.gold }}>Flows</span>
          </h2>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 24 }}>
          {[
            { icon: "\u{1F4B3}", title: "Transaction Fee", pct: "15%", desc: "Per booking commission covering verification, insurance, processing, and support." },
            { icon: "\u{1F3E0}", title: "Owner Memberships", pct: "$0\u2013199/mo", desc: "Premium placement, reduced commissions, professional media, and management." },
            { icon: "\u2708\uFE0F", title: "Guest Memberships", pct: "$99\u2013399/yr", desc: "Booking discounts, priority access, concierge, upgrades, and perks." },
          ].map((r, i) => (
            <div key={i}
              className={`card-hover ${vis ? `anim-scale delay-${i + 2}` : ""}`}
              style={{ opacity: vis ? 1 : 0, padding: 40, borderRadius: 24, background: C.white, boxShadow: "0 2px 20px rgba(0,0,0,0.03)" }}
            >
              <div style={{ fontSize: 36, marginBottom: 16 }}>{r.icon}</div>
              <h3 style={{ fontFamily: "'DM Serif Display'", fontSize: 20, color: C.navy, marginBottom: 8, fontWeight: 400 }}>{r.title}</h3>
              <div style={{ fontFamily: "'DM Serif Display'", fontSize: 32, color: C.gold, marginBottom: 16 }}>{r.pct}</div>
              <p style={{ fontFamily: "'DM Sans'", fontSize: 14, color: C.textLight, lineHeight: 1.7 }}>{r.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// ═══════════════════════════════════════════════════
// FOOTER
// ═══════════════════════════════════════════════════
const FooterSection = () => (
  <footer style={{ padding: "80px 0 48px", background: C.navy }}>
    <div style={{ maxWidth: 1000, margin: "0 auto", padding: "0 32px" }}>
      <div style={{ display: "grid", gridTemplateColumns: "1.8fr 1fr 1fr 1fr", gap: 48, marginBottom: 56 }}>
        <div>
          <div style={{ display: "flex", alignItems: "baseline", gap: 4, marginBottom: 16 }}>
            <span style={{ fontFamily: "'DM Serif Display'", fontSize: 24, color: C.white }}>RNR</span>
            <span style={{ fontFamily: "'DM Sans'", fontSize: 8, fontWeight: 700, letterSpacing: 4, color: C.gold, textTransform: "uppercase" }}>vacations</span>
          </div>
          <p style={{ fontFamily: "'DM Sans'", fontSize: 13, color: "rgba(255,255,255,0.35)", lineHeight: 1.8, maxWidth: 260 }}>
            The world's premier timeshare vacation marketplace. AI-powered, exchange-integrated, globally connected.
          </p>
          <p style={{ fontFamily: "'DM Sans'", fontSize: 11, color: "rgba(255,255,255,0.2)", marginTop: 16 }}>HQ: Puerto Vallarta, Jalisco, MX</p>
        </div>
        {[
          { t: "Platform", l: ["Browse Properties", "List Property", "Memberships", "Classification"] },
          { t: "Integrations", l: ["RCI Exchange", "Interval International", "Resort Partners", "API Access"] },
          { t: "Company", l: ["About RNR", "Careers", "Press", "Contact"] },
        ].map((col, i) => (
          <div key={i}>
            <h4 style={{ fontFamily: "'DM Sans'", fontSize: 11, fontWeight: 700, letterSpacing: 2, color: "rgba(255,255,255,0.3)", textTransform: "uppercase", marginBottom: 20 }}>{col.t}</h4>
            {col.l.map((l, j) => (
              <div key={j} style={{ fontFamily: "'DM Sans'", fontSize: 13, color: "rgba(255,255,255,0.5)", marginBottom: 12, cursor: "pointer" }}>{l}</div>
            ))}
          </div>
        ))}
      </div>
      <div style={{ borderTop: "1px solid rgba(255,255,255,0.06)", paddingTop: 24, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ fontFamily: "'DM Sans'", fontSize: 11, color: "rgba(255,255,255,0.2)" }}>&copy; 2026 RNR Vacations. All rights reserved.</span>
        <div style={{ display: "flex", gap: 24 }}>
          {["Privacy", "Terms", "Cookies"].map((l, i) => (
            <span key={i} style={{ fontFamily: "'DM Sans'", fontSize: 11, color: "rgba(255,255,255,0.25)", cursor: "pointer" }}>{l}</span>
          ))}
        </div>
      </div>
    </div>
  </footer>
);

// ═══════════════════════════════════════════════════
// APP
// ═══════════════════════════════════════════════════
export default function RNRVacations() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", h);
    return () => window.removeEventListener("scroll", h);
  }, []);

  return (
    <>
      <FontLoader />
      <div style={{ background: C.cream, minHeight: "100vh" }}>
        <Nav scrolled={scrolled} />
        <Hero />
        <Properties />
        <Classification />
        <Destinations />
        <Memberships />
        <HowItWorks />
        <OwnerCTA />
        <Revenue />
        <FooterSection />
      </div>
    </>
  );
}
