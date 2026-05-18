// ─────────────────────────────────────────────────────────────────────────────
// StringLab — Unified App
// Screens: Landing → Quiz → ROI Calculator → String Log
// Routing: hash-based (#/, #/quiz, #/calculator, #/log)
// ─────────────────────────────────────────────────────────────────────────────

import { useState, useEffect, useRef, useCallback } from "react";

// ─── DESIGN TOKENS ────────────────────────────────────────────────────────────
const C = {
  bg: "#0b0b0b", card: "#131313", cardHover: "#161616",
  border: "#1e1e1e", borderHover: "#2e2e2e",
  amber: "#e8a020", amberDim: "#e8a02011", amberBorder: "#e8a02044",
  text: "#e2e2e2", sub: "#666", muted: "#333",
  green: "#4ade80", greenDim: "#4ade8011",
  cyan: "#22d3ee", violet: "#a78bfa",
  rose: "#fb7185", redDim: "#f8717122",
};

// ─── ROUTING ──────────────────────────────────────────────────────────────────
function useRoute() {
  const [route, setRoute] = useState(() => window.location.hash.replace("#", "") || "/");
  useEffect(() => {
    const onHash = () => setRoute(window.location.hash.replace("#", "") || "/");
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);
  const navigate = useCallback((path) => {
    window.location.hash = path;
    window.scrollTo(0, 0);
  }, []);
  return [route, navigate];
}


// ─── MOBILE DETECTION ─────────────────────────────────────────────────────────
function useIsMobile() {
  const [isMobile, setIsMobile] = useState(() => window.innerWidth < 640);
  useEffect(() => {
    const handler = () => setIsMobile(window.innerWidth < 640);
    window.addEventListener('resize', handler);
    return () => window.removeEventListener('resize', handler);
  }, []);
  return isMobile;
}

// ─── SHARED COMPONENTS ────────────────────────────────────────────────────────
function Tag({ children, color = C.amber }) {
  return (
    <span style={{ fontSize: 9, letterSpacing: 2, color, border: `1px solid ${color}33`, background: `${color}11`, padding: "3px 8px", whiteSpace: "nowrap", display: "inline-block" }}>
      {children}
    </span>
  );
}

function StatBar({ val, color = C.amber }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
      <div style={{ flex: 1, height: 3, background: "#1a1a1a", borderRadius: 2, overflow: "hidden" }}>
        <div style={{ width: `${val}%`, height: "100%", background: color, borderRadius: 2, transition: "width 1s cubic-bezier(.16,1,.3,1)" }} />
      </div>
      <span style={{ fontFamily: "monospace", fontSize: 11, color: C.sub, minWidth: 24, textAlign: "right" }}>{val}</span>
    </div>
  );
}

function SectionLabel({ children }) {
  return (
    <div style={{ fontSize: 10, letterSpacing: 3, color: C.amber, marginBottom: 20, paddingBottom: 10, borderBottom: `1px solid ${C.border}` }}>
      // {children}
    </div>
  );
}

// ─── NAV ──────────────────────────────────────────────────────────────────────
const NAV_ITEMS = [
  { path: "/", label: "Home" },
  { path: "/quiz", label: "String Finder" },
  { path: "/calculator", label: "ROI Calculator" },
  { path: "/log", label: "My Log" },
];

function NavInner({ route, navigate }) {
  const isMobile = useIsMobile();
  return (
    <div style={{ maxWidth: 900, margin: "0 auto", padding: "14px 24px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
      <button onClick={() => navigate("/")} style={{ background: "none", border: "none", cursor: "pointer", display: "flex", alignItems: "center", gap: 10, padding: 0 }}>
        <div style={{ width: 24, height: 24, border: `1.5px solid ${C.amber}`, display: "flex", alignItems: "center", justifyContent: "center", transform: "rotate(45deg)", flexShrink: 0 }}>
          <span style={{ transform: "rotate(-45deg)", fontSize: 9, color: C.amber }}>✦</span>
        </div>
        <span style={{ fontSize: 11, letterSpacing: 4, color: C.text, fontFamily: "monospace", fontWeight: 600 }}>StringLab</span>
        <span style={{ fontSize: 9, letterSpacing: 2, color: C.amber, border: `1px solid ${C.amberBorder}`, background: C.amberDim, padding: "2px 6px" }}>BETA</span>
      </button>
      {isMobile ? (
        <button onClick={() => navigate("/quiz")} style={{ background: C.amber, color: "#000", border: "none", padding: "8px 14px", fontFamily: "monospace", fontSize: 9, letterSpacing: 1, fontWeight: 600, cursor: "pointer" }}>
          FIND MY STRING →
        </button>
      ) : (
        <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
          {NAV_ITEMS.slice(1, -1).map(item => (
            <button key={item.path} onClick={() => navigate(item.path)}
              style={{ background: "none", border: "none", cursor: "pointer", padding: "6px 12px", fontFamily: "monospace", fontSize: 10, letterSpacing: 1, color: route === item.path ? C.amber : C.sub, borderBottom: `2px solid ${route === item.path ? C.amber : "transparent"}`, transition: "all .12s" }}
              onMouseEnter={e => { if (route !== item.path) e.currentTarget.style.color = C.text; }}
              onMouseLeave={e => { if (route !== item.path) e.currentTarget.style.color = C.sub; }}>
              {item.label}
            </button>
          ))}
          <button onClick={() => navigate("/log")} style={{ background: route === "/log" ? C.amberDim : "transparent", border: `1px solid ${route === "/log" ? C.amberBorder : C.border}`, cursor: "pointer", padding: "6px 14px", fontFamily: "monospace", fontSize: 10, letterSpacing: 1, color: route === "/log" ? C.amber : C.sub, transition: "all .12s", marginLeft: 8 }}
            onMouseEnter={e => { if (route !== "/log") { e.currentTarget.style.borderColor = C.borderHover; e.currentTarget.style.color = C.text; }}}
            onMouseLeave={e => { if (route !== "/log") { e.currentTarget.style.borderColor = C.border; e.currentTarget.style.color = C.sub; }}}>
            MY LOG
          </button>
          <button onClick={() => navigate("/quiz")} style={{ background: C.amber, color: "#000", border: "none", padding: "8px 16px", fontFamily: "monospace", fontSize: 10, letterSpacing: 2, fontWeight: 600, cursor: "pointer", marginLeft: 8 }}
            onMouseEnter={e => e.currentTarget.style.opacity = ".85"} onMouseLeave={e => e.currentTarget.style.opacity = "1"}>
            FIND MY STRING →
          </button>
        </div>
      )}
    </div>
  );
}

function Nav({ route, navigate }) {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <nav style={{
      borderBottom: `1px solid ${C.border}`, position: "fixed", top: 0, left: 0, right: 0,
      background: `${C.bg}f0`, backdropFilter: "blur(12px)", zIndex: 200,
    }}>
      <NavInner route={route} navigate={navigate} />
    </nav>
  );
}

// ─── STRING DATABASE (16 curated + swap in full DB) ───────────────────────────
const STRINGS = [
  { id:"luxilon-alu-125-16l", name:"Luxilon ALU Power 125/16L", brand:"Luxilon", type:"Polyester", priceSet:20, tier:"mid", ert:56, power:86, control:65, comfort:45, spin:82, durability:88, armSafe:false, underdog:false, levels:["intermediate","advanced"], styles:["control","all-round"], spin_styles:["flat","moderate","heavy"], blurb:"The benchmark poly. More pro frames strung with this than anything else. Crisp, surgical, demanding. A premium option backed by Luxilon's tour-level pedigree." },
  { id:"solinco-hyper-g-16", name:"Solinco Hyper-G 16", brand:"Solinco", type:"Polyester", priceSet:11, tier:"budget", ert:52, power:60, control:73, comfort:46, spin:98, durability:88, armSafe:false, underdog:false, levels:["intermediate","advanced"], styles:["control","all-round"], spin_styles:["moderate","heavy"], blurb:"Shaped for serious spin potential. Excels on brushing strokes and heavy topspin. Solid mid-range option at $11/set." },
  { id:"babolat-rpm-blast-16", name:"Babolat RPM Blast 16", brand:"Babolat", type:"Polyester", priceSet:14, tier:"mid", ert:66, power:66, control:85, comfort:37, spin:64, durability:88, armSafe:false, underdog:false, levels:["advanced"], styles:["control","all-round"], spin_styles:["heavy"], blurb:"Nadal's weapon. Firm co-poly from Babolat built for big hitters who need maximum control. A premium option." },
  { id:"yonex-poly-tour-pro-16", name:"Yonex Poly Tour Pro 16", brand:"Yonex", type:"Polyester", priceSet:13, tier:"mid", ert:42, power:68, control:54, comfort:58, spin:80, durability:88, armSafe:false, underdog:false, levels:["intermediate","advanced"], styles:["control","all-round","power"], spin_styles:["flat","moderate","heavy"], blurb:"One of the softer polys in the market. Mid-stiffness with strong spin and decent feel. A good all-rounder at $13/set." },
  { id:"kirschbaum-max-power-17", name:"Kirschbaum Max Power 17 (1.25)", brand:"Kirschbaum", type:"Polyester", priceSet:9, tier:"budget", ert:48, power:72, control:77, comfort:28, spin:77, durability:88, armSafe:false, underdog:true, levels:["intermediate","advanced"], styles:["power","all-round"], spin_styles:["flat","moderate"], blurb:"German engineering at a fraction of the cost. Mid-stiffness poly with solid spin and reliable control. At $9 a set it's one of the best value polys available." },
  { id:"volkl-cyclone-17", name:"Volkl Cyclone 17", brand:"Volkl", type:"Polyester", priceSet:10, tier:"budget", ert:52, power:58, control:58, comfort:26, spin:82, durability:88, armSafe:false, underdog:true, levels:["intermediate","advanced"], styles:["all-round","control"], spin_styles:["moderate","heavy"], blurb:"Mid-stiffness polyester from Volkl with strong spin and moderate control. Solid mid-range option at $10/set." },
  { id:"solinco-tour-bite-16l", name:"Solinco Tour Bite 16L (1.25)", brand:"Solinco", type:"Polyester", priceSet:11, tier:"budget", ert:54, power:60, control:81, comfort:25, spin:84, durability:88, armSafe:false, underdog:false, levels:["intermediate","advanced"], styles:["control","all-round"], spin_styles:["heavy","moderate"], blurb:"Shaped for serious spin potential. Firm and precise. Excels on brushing strokes and heavy topspin. Solid value at $11/set." },
  { id:"gosen-og-sheep-micro-17", name:"Gosen OG Sheep Micro 17", brand:"Gosen", type:"Synthetic Gut", priceSet:6, tier:"budget", ert:42, power:94, control:40, comfort:71, spin:45, durability:58, armSafe:true, underdog:true, levels:["beginner","intermediate"], styles:["all-round","power"], spin_styles:["flat","moderate"], blurb:"One of the most affordable strings on the market from Gosen. Arm-friendly feel with enough power to suit all levels. At $6/set, exceptional value especially for beginners." },
  { id:"gosen-polylon-ice-spray-17", name:"Gosen Polylon Ice Spray 17", brand:"Gosen", type:"Polyester", priceSet:8, tier:"budget", ert:44, power:72, control:59, comfort:42, spin:72, durability:88, armSafe:false, underdog:true, levels:["intermediate","advanced"], styles:["all-round","power"], spin_styles:["flat","moderate"], blurb:"Almost nobody outside Japan knows this exists. Mid-stiffness poly with solid spin. Budget-friendly at $8/set without sacrificing performance." },
  { id:"msv-focus-hex-17", name:"MSV Focus Hex 17L (1.18)", brand:"MSV", type:"Polyester", priceSet:10, tier:"budget", ert:50, power:70, control:70, comfort:30, spin:92, durability:88, armSafe:false, underdog:true, levels:["intermediate","advanced"], styles:["control","all-round"], spin_styles:["moderate","heavy"], blurb:"Mid-stiffness polyester from MSV shaped for serious spin potential. Excels on brushing strokes. Solid value at $10/set." },
  { id:"tecnifibre-nrg2-16", name:"Tecnifibre NRG2 16", brand:"Tecnifibre", type:"Multifilament", priceSet:9, tier:"budget", ert:42, power:92, control:40, comfort:71, spin:45, durability:58, armSafe:true, underdog:false, levels:["beginner","intermediate","advanced"], styles:["all-round","power"], spin_styles:["flat","moderate"], blurb:"Arm-friendly multifilament from Tecnifibre — soft, powerful, and easy on the elbow. Above-average power return with good comfort. Strong value at $9/set." },
  { id:"tecnifibre-x-one-biphase-16", name:"Tecnifibre X-One Biphase 16", brand:"Tecnifibre", type:"Multifilament", priceSet:18, tier:"mid", ert:36, power:94, control:30, comfort:79, spin:57, durability:58, armSafe:true, underdog:false, levels:["beginner","intermediate","advanced"], styles:["all-round","power"], spin_styles:["flat","moderate"], blurb:"Arm-friendly multifilament from Tecnifibre — the gold standard for comfort. Above-average power with outstanding feel. A reliable choice for players prioritizing feel." },
  { id:"wilson-nxt-16", name:"Wilson NXT 16", brand:"Wilson", type:"Multifilament", priceSet:8, tier:"budget", ert:45, power:94, control:46, comfort:70, spin:55, durability:58, armSafe:true, underdog:false, levels:["beginner","intermediate"], styles:["all-round","power"], spin_styles:["flat"], blurb:"All-around multifilament from Wilson — arm-friendly feel with enough power to suit all levels. Good tension maintenance. A solid choice for players avoiding poly." },
  { id:"luxilon-element-16l", name:"Luxilon Element 16L", brand:"Luxilon", type:"Polyester", priceSet:18, tier:"mid", ert:44, power:68, control:58, comfort:48, spin:78, durability:88, armSafe:false, underdog:false, levels:["intermediate","advanced"], styles:["all-round","power","control"], spin_styles:["flat","moderate","heavy"], blurb:"One of the softer polys in the market, Luxilon's take on arm-friendly control. Mid-stiffness with good spin. A premium option backed by Luxilon's tour pedigree." },
  { id:"babolat-vs-natural-gut-16", name:"Babolat VS Touch Natural Gut 16", brand:"Babolat", type:"Natural Gut", priceSet:52, tier:"premium", ert:28, power:97, control:24, comfort:98, spin:0, durability:42, armSafe:true, underdog:false, levels:["intermediate","advanced"], styles:["all-round","power","control"], spin_styles:["flat","moderate","heavy"], blurb:"Natural gut from Babolat — the gold standard for feel, power, and tension maintenance. Nothing synthetic replicates this. Best suited to players who prioritize feel above all else." },
  { id:"wilson-natural-gut-16", name:"Wilson Natural Gut 16", brand:"Wilson", type:"Natural Gut", priceSet:48, tier:"premium", ert:30, power:97, control:28, comfort:98, spin:0, durability:42, armSafe:true, underdog:false, levels:["intermediate","advanced"], styles:["all-round","power","control"], spin_styles:["flat","moderate","heavy"], blurb:"Natural gut from Wilson — the gold standard for feel, power, and tension maintenance. Outstanding comfort with exceptional tension hold. Worth every dollar at $48/set." },
,
  { id:"head-hawk-touch-17", name:"Head Hawk Touch 17", brand:"Head", type:"Polyester", priceSet:14, tier:"mid", ert:42, power:72, control:82, comfort:62, spin:80, durability:84, armSafe:false, underdog:false, levels:["intermediate","advanced"], styles:["control","all-round"], spin_styles:["moderate","heavy"], blurb:"Softer feel-oriented poly from Head. Hawk Touch prioritizes comfort and touch over raw spin — one of the most arm-friendly shaped polys available. Used by Musetti in his mains. Mid-stiffness with good control." },
  { id:"head-lynx-tour-17", name:"Head Lynx Tour 17", brand:"Head", type:"Polyester", priceSet:12, tier:"budget", ert:48, power:66, control:84, comfort:54, spin:82, durability:88, armSafe:false, underdog:false, levels:["intermediate","advanced"], styles:["control","all-round"], spin_styles:["moderate","heavy"], blurb:"Six-sided shaped poly from Head. Lynx Tour delivers bite and spin without notching aggressively into mains — making it an ideal poly/poly cross string. Used by Musetti in crosses. Budget-friendly at $12/set." },
  { id:"isospeed-cream-17", name:"IsoSpeed Cream 17", brand:"IsoSpeed", type:"Polyester", priceSet:12, tier:"budget", ert:38, power:78, control:62, comfort:68, spin:68, durability:82, armSafe:false, underdog:true, levels:["beginner","intermediate","advanced"], styles:["all-round","power"], spin_styles:["flat","moderate"], blurb:"Round rubber-infused soft poly from IsoSpeed. The most-recommended cross string on TT forums — buttery smooth, excellent tension maintenance, significantly softer than most polys. Outstanding underdog value at $12/set." },
];

// ─── HYBRID PAIRINGS ──────────────────────────────────────────────────────────
const HYBRIDS = [
  // ── PRO / PREMIUM ──────────────────────────────────────────────────────────
  {
    id:"gut-alu", main:"babolat-vs-natural-gut-16", cross:"luxilon-alu-125-16l",
    name:"Gut mains / ALU Power crosses",
    blurb:"The ATP benchmark. Gut handles ~70% of response — power, feel, comfort. ALU crosses add control and durability without killing the bed. Federer, Djokovic and most of the top 10 run a variation of this. Tension: gut mains 3–4 lbs above crosses.",
    price:36, tags:["advanced","premium","control","feel","power"],
    arm:true, swing:["medium","fast"], style:["control","all-round","power"]
  },
  {
    id:"gut-hyper-g", main:"wilson-natural-gut-16", cross:"solinco-hyper-g-16",
    name:"Gut mains / Hyper-G crosses",
    blurb:"Natural gut power with serious spin bite from the crosses. Hyper-G's square profile grabs the ball before snapping back. Gut lasts longer because the round Hyper-G doesn't saw into it as aggressively as sharper polys.",
    price:29, tags:["advanced","spin","feel","power"],
    arm:true, swing:["fast"], style:["control","all-round"]
  },
  {
    id:"gut-max-power", main:"wilson-natural-gut-16", cross:"kirschbaum-max-power-17",
    name:"Gut mains / Kirschbaum Max Power crosses",
    blurb:"Endorsed by multiple TT stringers as the best-value gut cross. Round, slick, excellent tension maintenance — preserves gut's snap-back better than shaped polys. 'Best cross with natural gut I've tried.' Underdog pick for gut hybrid builds.",
    price:24, tags:["advanced","intermediate","feel","power","underdog"],
    arm:true, swing:["medium","fast"], style:["all-round","power","control"]
  },
  // ── POLY / POLY ─────────────────────────────────────────────────────────────
  {
    id:"hyper-g-alu-element", main:"solinco-hyper-g-16", cross:"luxilon-element-16l",
    name:"Hyper-G mains / Luxilon Element crosses",
    blurb:"Spin-first poly/poly. Hyper-G bites the ball, Element softens the crosses enough to let the mains snap back freely. Community favourite for intermediate-advanced players who want shaped-poly spin without a stiff full-bed feel.",
    price:14, tags:["intermediate","advanced","spin","control"],
    arm:false, swing:["medium","fast"], style:["control","all-round"]
  },
  {
    id:"confidential-ptp", main:"solinco-confidential-1-25", cross:"yonex-poly-tour-pro-16",
    name:"Solinco Confidential / Poly Tour Pro crosses",
    blurb:"'By far the best combo I've tried.' Confidential's soft, spin-friendly character in the mains, Poly Tour Pro's round slick profile in the crosses for maximum snap-back. Community-validated on TennisNerd and TT forums. Budget-friendly poly/poly.",
    price:12, tags:["intermediate","advanced","spin","control","budget"],
    arm:false, swing:["medium","fast"], style:["control","all-round"]
  },
  {
    id:"alu-rough-element", main:"luxilon-alu-125-16l", cross:"luxilon-element-16l",
    name:"ALU Power Rough mains / Element crosses",
    blurb:"The all-Luxilon setup. ALU Rough's textured surface bites the ball; Element in the crosses softens the bed and improves arm feel vs full ALU. Used by pros switching off full ALU due to arm sensitivity.",
    price:18, tags:["advanced","control","feel"],
    arm:false, swing:["fast"], style:["control","all-round"]
  },
  {
    id:"tour-bite-nxt", main:"solinco-tour-bite-16l", cross:"wilson-nxt-16",
    name:"Tour Bite mains / Wilson NXT crosses",
    blurb:"Sharp poly spin with multi softness. Tour Bite bites hard on the mains; NXT crosses reduce the stiffness penalty significantly. A classic intermediate hybrid for players transitioning from full multi to their first poly setup.",
    price:15, tags:["intermediate","spin","arm-friendly","control"],
    arm:true, swing:["medium","fast"], style:["control","all-round"]
  },
  {
    id:"pp-hexaspin-intense", main:"gosen-polylon-ice-spray-17", cross:"kirschbaum-max-power-17",
    name:"Hexaspin Twist mains / Intense Heat crosses (Underdog)",
    blurb:"The $7 poly/poly hybrid. Two budget-tier polys that together outperform anything at their price point. Shaped mains for spin, round softer cross for snap-back. Recommended by a TT stringer who strings for 350+ clients. Tension: 44/42 lbs.",
    price:7, tags:["beginner","intermediate","budget","spin","underdog"],
    arm:false, swing:["medium","fast"], style:["all-round","control"]
  },
  // ── MULTI / POLY ────────────────────────────────────────────────────────────
  {
    id:"nrg2-kirsch", main:"tecnifibre-nrg2-16", cross:"kirschbaum-max-power-17",
    name:"NRG2 mains / Kirschbaum Max Power crosses (Underdog)",
    blurb:"The $13 hybrid nobody talks about. Multi comfort in the mains, budget poly control in the crosses. More pop than full poly, less arm load than full poly. The go-to recommendation when budget is the constraint and arm health matters.",
    price:13, tags:["beginner","intermediate","budget","arm-friendly","underdog"],
    arm:true, swing:["slow","medium"], style:["all-round","power"]
  },
  {
    id:"nxt-alu", main:"wilson-nxt-16", cross:"luxilon-alu-125-16l",
    name:"Wilson NXT mains / ALU Power crosses",
    blurb:"Wilson's classic hybrid. The multi mains give comfort and power; ALU crosses add control and keep the bed from trampolining. Better arm feel than full ALU, better control than full NXT. Tested and validated widely at club level.",
    price:18, tags:["intermediate","advanced","all-round","arm-friendly"],
    arm:true, swing:["medium","fast"], style:["control","all-round"]
  },
  {
    id:"velocity-ghostwire", main:"wilson-nxt-16", cross:"luxilon-element-16l",
    name:"Head Velocity mains / Ghostwire crosses",
    blurb:"The most-recommended mid-range multi/poly hybrid on TT forums. Velocity's elastomer core stays slick and delivers clean snapback. Ghostwire's tension maintenance means the hybrid plays consistently for 15+ hours. 'My favorite multi/poly by far.' — experienced club stringer with 350+ clients.",
    price:14, tags:["beginner","intermediate","arm-friendly","all-round","feel"],
    arm:true, swing:["slow","medium"], style:["all-round","power"]
  },
  {
    id:"x1-cyclone", main:"tecnifibre-x-one-biphase-16", cross:"volkl-cyclone-17",
    name:"X-One Biphase mains / Volkl Cyclone crosses",
    blurb:"Arm-friendly multi with spin-oriented poly crosses. Cyclone's shaped profile bites the ball before snapping back freely against the X-One mains. Durability is notably better than full X-One. Strong value at ~$14.",
    price:14, tags:["intermediate","arm-friendly","spin"],
    arm:true, swing:["medium"], style:["all-round","control"]
  },
  {
    id:"x1-gosen-flex", main:"tecnifibre-x-one-biphase-16", cross:"gosen-og-sheep-micro-17",
    name:"X-One Biphase mains / Gosen Flexilon crosses",
    blurb:"Durability-focused multi hybrid. Flexilon is smooth and slippery enough that it doesn't lock up the X-One mains — they slide freely until they break. 'X-One wears out first every time.' Great for players who hate string movement.",
    price:16, tags:["intermediate","arm-friendly","durability"],
    arm:true, swing:["slow","medium"], style:["all-round","power"]
  },
  // ── SYN GUT / POLY ──────────────────────────────────────────────────────────
  {
    id:"iso-baseline-ogsm", main:"kirschbaum-max-power-17", cross:"gosen-og-sheep-micro-17",
    name:"Isospeed Baseline mains / Gosen OGSM crosses (Underdog)",
    blurb:"The beginner/intermediate hybrid that coaches actually recommend. Baseline 1.20mm is as soft as many syn guts but with more control. OGSM crosses are stiff enough to resist locking up. Feels 'like a snug bed of syn gut with a more predictable response.' ~$5 all-in.",
    price:5, tags:["beginner","intermediate","budget","arm-friendly","underdog"],
    arm:true, swing:["slow","medium"], style:["all-round","power"]
  },
  {
    id:"cyberflash-ogsm", main:"yonex-poly-tour-pro-16", cross:"gosen-og-sheep-micro-17",
    name:"Cyberflash mains / Gosen OG Micro crosses (Underdog)",
    blurb:"The classic forum underdog budget hybrid. Cyberflash's low ERT (soft poly) in the mains, OGSM in the crosses for feel and pop. Delivers poly control at a fraction of premium poly price. Recommended by stringers who string for club teams. ~$6–8.",
    price:7, tags:["beginner","intermediate","budget","spin","underdog"],
    arm:false, swing:["medium"], style:["all-round","control"]
  },
  {
    id:"og-gosen-polylon", main:"gosen-og-sheep-micro-17", cross:"gosen-polylon-ice-spray-17",
    name:"Full Gosen (Underdog)",
    blurb:"The $11 all-Gosen budget hybrid. OG Sheep mains for comfort and feel, Polylon Ice Spray crosses for control. An absurdly good value setup almost no one outside the forum knows about. Multiple TT users validated this over years of play.",
    price:11, tags:["beginner","intermediate","budget","arm-friendly","underdog"],
    arm:true, swing:["slow","medium"], style:["all-round","power"]
  },
  // ── FIRST-HYBRID / ENTRY LEVEL ───────────────────────────────────────────────
  {
    id:"sg-red-devil", main:"gosen-og-sheep-micro-17", cross:"kirschbaum-max-power-17",
    name:"Syn gut mains / budget poly crosses (Entry)",
    blurb:"The first hybrid most coaches recommend for players moving off full syn gut. Familiar feel from the mains, just enough poly control in the crosses. Costs almost nothing per string job. TT coaches use this to introduce the poly world safely.",
    price:6, tags:["beginner","budget","arm-friendly","all-round"],
    arm:true, swing:["slow","medium"], style:["all-round","power"]
  },
  // ── SPECIALTY ───────────────────────────────────────────────────────────────
  {
    id:"tourb-restring-sync", main:"solinco-tour-bite-16l", cross:"yonex-poly-tour-pro-16",
    name:"Tour Bite mains / Restring Sync crosses",
    blurb:"The snapback-maximised poly/poly hybrid. Restring Sync's crosslink-ester coating is permanently slick — doesn't wear off like silicone coatings. Result: snap-back stays consistent for hours longer than typical poly crosses. 'Goldilocks for control and predictability.' — TT community, 2025.",
    price:13, tags:["intermediate","advanced","control","spin","durability"],
    arm:false, swing:["medium","fast"], style:["control","all-round"]
  },
  {
    id:"gut-velocity-reverse", main:"luxilon-alu-125-16l", cross:"wilson-nxt-16",
    name:"Poly mains / gut crosses (Reverse — Murray setup)",
    blurb:"Andy Murray's setup. Poly in the mains for spin and durability; natural gut in the crosses softens the bed, adds power on compact swings and at net. More spin-friendly than gut mains because poly generates more snap-back.",
    price:28, tags:["advanced","spin","control","power"],
    arm:true, swing:["medium","fast"], style:["control","all-round"]
  },
  {
    id:"velocity-cream", main:"wilson-nxt-16", cross:"tecnifibre-x-one-biphase-16",
    name:"Head Velocity mains / IsoSpeed Cream crosses",
    blurb:"The arm-first hybrid for players with elbow/wrist history. IsoSpeed Cream is rubber-infused — softer than any poly. Velocity mains provide enough control that the setup isn't a trampoline. 'The only poly I can play with.' — TT user with chronic tennis elbow.",
    price:14, tags:["beginner","intermediate","arm-friendly","all-round"],
    arm:true, swing:["slow","medium"], style:["all-round","power"]
  },

  // ── GENERATED FROM TENNISNERD + RESTRING + PRO TOUR SOURCES ─────────────
  {
    id:"musetti-hawk-lynx", main:"head-hawk-touch-17", cross:"head-lynx-tour-17",
    name:"Hawk Touch mains / Lynx Tour crosses (Musetti)",
    blurb:"Lorenzo Musetti's actual tour setup. Hawk Touch mains deliver feel and controlled spin; Lynx Tour crosses add extra bite and durability without locking up. A rare poly/poly where both strings are genuinely different characters. Tension: ~53 lbs both.",
    price:13, tags:["advanced","intermediate","control","spin","feel"],
    arm:false, swing:["medium","fast"], style:["control","all-round"]
  },
  {
    id:"ruud-ptp-spin-pro", main:"yonex-poly-tour-pro-16", cross:"solinco-hyper-g-16",
    name:"Poly Tour Spin mains / Poly Tour Pro crosses (Ruud)",
    blurb:"Based on Casper Ruud's tour setup. Shaped main grabs the ball for heavy topspin; round PTP cross lets it snap back cleanly. TennisNerd: 'Too jarring full bed, but really opened up mixed with PTP. Stiff yet forgiving.' Outlasts full PTP significantly.",
    price:13, tags:["intermediate","advanced","spin","control"],
    arm:false, swing:["medium","fast"], style:["control","all-round"]
  },
  {
    id:"lynx-tour-cream", main:"head-lynx-tour-17", cross:"isospeed-cream-17",
    name:"Lynx Tour mains / IsoSpeed Cream crosses",
    blurb:"A TennisNerd forum favourite. Lynx Tour bite in the mains; Cream's rubber softness in the crosses. 'Feels absolutely amazing. Nice spin and control but pretty comfortable.' One of the best-value poly/poly setups going.",
    price:12, tags:["intermediate","advanced","spin","control","budget","underdog"],
    arm:false, swing:["medium","fast"], style:["control","all-round"]
  },
  {
    id:"hyper-g-ptp-cross", main:"solinco-hyper-g-16", cross:"yonex-poly-tour-pro-16",
    name:"Hyper-G mains / Poly Tour Pro crosses",
    blurb:"TennisNerd top-5 poly hybrid. Hyper-G's square profile for heavy topspin; PTP's round slick surface lets the mains snap back freely. Reliable and stable for baseliners who live on brushing forehands.",
    price:13, tags:["intermediate","advanced","spin","control"],
    arm:false, swing:["medium","fast"], style:["control","all-round"]
  },
  {
    id:"rpm-nxt", main:"babolat-rpm-blast-16", cross:"wilson-nxt-16",
    name:"RPM Blast mains / Wilson NXT crosses",
    blurb:"Babolat's Champion's Choice variant. RPM's octagonal profile for elite spin; NXT multi crosses dramatically reduce arm load vs full RPM. Most popular gateway hybrid for players who want Nadal's string without the full harshness.",
    price:16, tags:["intermediate","advanced","spin","arm-friendly"],
    arm:true, swing:["medium","fast"], style:["control","all-round"]
  },
  {
    id:"element-cream", main:"luxilon-element-16l", cross:"isospeed-cream-17",
    name:"Luxilon Element mains / IsoSpeed Cream crosses",
    blurb:"Comfort-maximised Luxilon hybrid. Element's soft round poly in the mains; Cream crosses add another layer of softness. Ideal for players with arm sensitivity who still want Luxilon's controlled tour-like response. Several steps up in feel vs full ALU.",
    price:15, tags:["intermediate","advanced","arm-friendly","all-round","feel"],
    arm:true, swing:["medium","fast"], style:["all-round","control"]
  },
  {
    id:"nrg2-ptp-hybrid", main:"tecnifibre-nrg2-16", cross:"yonex-poly-tour-pro-16",
    name:"NRG2 mains / Poly Tour Pro crosses (Budget Gut Alternative)",
    blurb:"ReString-recommended affordable gut/poly alternative. NRG2 multi mains deliver gut-like power and arm friendliness; PTP crosses add spin and control. The 70/30 rule gives you mostly NRG2 comfort with PTP tightening the response. ~$11 budget gut hybrid.",
    price:11, tags:["beginner","intermediate","budget","arm-friendly","power","underdog"],
    arm:true, swing:["slow","medium"], style:["all-round","power"]
  },
];

// ─── QUIZ ─────────────────────────────────────────────────────────────────────
const Q = {
  budget: { id:"budget", label:"BUDGET", q:"What's your string budget per set?", hint:"This filters out of range picks immediately.", options:[
    { v:"budget", l:"Under $12", sub:"Max value — great strings here" },
    { v:"mid", l:"$12–$22", sub:"Mid-range performance" },
    { v:"premium", l:"$22+", sub:"No compromise" },
  ]},
  arm: { id:"arm", label:"ARM HEALTH", q:"Any arm, elbow or shoulder issues?", hint:"Stiff poly strings are a common hidden cause of tennis elbow.", options:[
    { v:"yes", l:"Yes / history of issues", sub:"Need arm-friendly strings" },
    { v:"no", l:"No issues", sub:"Full range of options" },
  ]},
  style: { id:"style", label:"PLAY STYLE", q:"How do you play?", hint:null, options:[
    { v:"control", l:"Control / Baseliner", sub:"Big groundstrokes, placement matters" },
    { v:"power", l:"Power / Aggressive", sub:"Big serves, flat drives, pace first" },
    { v:"all-round", l:"All-round", sub:"Mix it up, adapt to the rally" },
  ]},
  swing: { id:"swing", label:"SWING SPEED", q:"How fast is your swing speed?", hint:"Poly strings require swing speed to activate.", options:[
    { v:"slow", l:"Slow / compact", sub:"Controlled, abbreviated swings" },
    { v:"medium", l:"Medium", sub:"Consistent, moderate pace" },
    { v:"fast", l:"Fast / full swing", sub:"Whip-like, full extension" },
  ]},
  freq: { id:"freq", label:"PLAY FREQUENCY", q:"How often do you play?", hint:"Affects how much tension maintenance matters.", options:[
    { v:"rare", l:"Occasionally", sub:"Few times a month or less" },
    { v:"weekly", l:"Weekly", sub:"1–3 times per week" },
    { v:"often", l:"Frequently", sub:"4+ times a week" },
  ]},
  spinstyle: { id:"spinstyle", label:"SHOT STYLE", q:"How would you describe your shot style?", hint:null, optional:true, options:[
    { v:"flat", l:"Flat", sub:"Drive through the ball" },
    { v:"moderate", l:"Moderate spin", sub:"Mix of topspin and flat" },
    { v:"heavy", l:"Heavy topspin", sub:"Brushing up hard on most shots" },
    { v:"skip", l:"Not sure", sub:"Skip — show me everything" },
  ]},
  pattern: { id:"pattern", label:"STRING PATTERN", q:"What's your racquet's string pattern?", hint:"Check the throat of your racquet.", optional:true, options:[
    { v:"16x19", l:"16×19", sub:"Most common — good spin and control" },
    { v:"18x20", l:"18×20", sub:"Dense — maximum control, less spin" },
    { v:"16x18", l:"16×18 / open", sub:"Open — more spin and power" },
    { v:"skip", l:"Not sure", sub:"Skip this question" },
  ]},
};

function getFlow(level) {
  if (level === "beginner") return ["budget","arm"];
  if (level === "intermediate") return ["budget","arm","style","swing","freq"];
  return ["budget","arm","style","swing","freq","spinstyle","pattern"];
}

function scoreString(s, ans) {
  const { level, budget, arm, style, swing, freq, spinstyle, pattern } = ans;
  let score = 0;
  if (!s.levels.includes(level)) return -999;
  if (arm === "yes" && !s.armSafe) return -999;
  if (budget === "budget" && s.tier === "premium") return -999;
  if (budget === "budget" && s.tier === "mid" && s.priceSet > 16) score -= 10;
  if (s.tier === budget) score += 20;
  if (budget === "premium" && s.tier === "mid") score += 10;
  if (style && s.styles?.includes(style)) score += 25;
  if (swing === "fast" && s.type === "Polyester") score += 15;
  if (swing === "slow" && s.type === "Polyester") score -= 20;
  if (swing === "fast" && s.type === "Multifilament") score -= 10;
  if (freq === "often") score += s.durability * 0.15;
  else score += s.durability * 0.05;
  if (spinstyle && spinstyle !== "skip" && s.spin_styles?.includes(spinstyle)) score += 15;
  if (pattern === "18x20" && s.spin > 90) score -= 10;
  if (pattern === "16x18" && s.spin > 85) score += 10;
  score += s.control * 0.15;
  if (style === "power") score += s.power * 0.15;
  return Math.round(score);
}

function underdogScore(s, ans) {
  const { level, budget, arm, style, swing, spinstyle, pattern } = ans;
  if (!s.underdog) return -999;
  if (!s.levels.includes(level)) return -999;
  if (arm === "yes" && !s.armSafe) return -999;
  if (budget === "budget" && s.tier === "premium") return -999;
  if (budget === "budget" && s.tier === "mid" && s.priceSet > 16) return -999;
  if (swing === "slow" && s.type === "Polyester") return -999;
  if (swing === "fast" && s.type === "Multifilament" && level === "advanced") return -999;
  let fitScore = 0;
  if (style && s.styles?.includes(style)) fitScore += 30;
  if (spinstyle && spinstyle !== "skip" && s.spin_styles?.includes(spinstyle)) fitScore += 20;
  if (pattern === "18x20" && s.spin > 90) fitScore -= 15;
  if (budget === "budget" && s.tier === "budget") fitScore += 20;
  if (fitScore < 0) return -999;
  const perf = (s.control * 0.3 + s.comfort * 0.25 + s.durability * 0.25 + s.spin * 0.2);
  return Math.round((perf / s.priceSet) * 10 + fitScore);
}

function scoreHybrid(h, ans) {
  const { level, budget, arm, style, swing, spinstyle } = ans;
  if (budget === "budget" && h.price > 16) return -999;
  if (arm === "yes" && h.arm === false) return -999;
  let score = 0;
  if (h.tags.includes(level)) score += 40;
  else if (level === "advanced" && h.tags.includes("intermediate")) score += 20;
  else if (level === "beginner" && !h.tags.includes("beginner")) score -= 10;
  if (arm === "yes" && h.arm === true) score += 25;
  if (style && h.style && h.style.includes(style)) score += 20;
  if (swing && h.swing && h.swing.includes(swing)) score += 15;
  else if (swing === "slow" && h.swing && !h.swing.includes("slow")) score -= 10;
  if (spinstyle === "heavy" && h.tags.includes("spin")) score += 10;
  if (spinstyle === "flat" && h.tags.includes("control")) score += 8;
  if (budget === "budget" && h.tags.includes("budget")) score += 10;
  if (budget === "premium" && h.tags.includes("premium")) score += 10;
  return score > 0 ? score : 5;
}

// ─── QUIZ SCREEN ──────────────────────────────────────────────────────────────
function QuizScreen({ navigate }) {
  const [phase, setPhase] = useState("level");
  const [level, setLevel] = useState(null);
  const [qFlow, setQFlow] = useState([]);
  const [qIdx, setQIdx] = useState(0);
  const [answers, setAnswers] = useState({});
  const [results, setResults] = useState(null);
  const [expanded, setExpanded] = useState(null);
  const [tab, setTab] = useState("strings");
  const [animIn, setAnimIn] = useState(true);

  function transition(fn) { setAnimIn(false); setTimeout(() => { fn(); setAnimIn(true); }, 160); }

  function selectLevel(l) {
    const flow = getFlow(l);
    transition(() => { setLevel(l); setQFlow(flow); setAnswers({ level: l }); setQIdx(0); setPhase("quiz"); });
  }

  function answerQ(val) {
    const qKey = qFlow[qIdx];
    const newAns = { ...answers, [qKey]: val };
    setAnswers(newAns);
    if (qIdx + 1 >= qFlow.length) {
      transition(() => {
        const scored = STRINGS.map(s => ({ ...s, score: scoreString(s, newAns) })).filter(s => s.score > -900).sort((a, b) => b.score - a.score);
        const top5 = scored.slice(0, 5);
        const ud = STRINGS.map(s => ({ ...s, uscore: underdogScore(s, newAns) })).filter(s => s.uscore > -900 && !top5.find(t => t.id === s.id)).sort((a, b) => b.uscore - a.uscore)[0] || null;
        const hybs = HYBRIDS.map(h => ({ ...h, hscore: scoreHybrid(h, newAns) })).filter(h => h.hscore > -900).sort((a, b) => b.hscore - a.hscore);
        setResults({ strings: top5, underdog: ud, hybrids: hybs.slice(0, 6) });
        setPhase("results");
      });
    } else {
      transition(() => setQIdx(i => i + 1));
    }
  }

  function restart() { transition(() => { setPhase("level"); setLevel(null); setAnswers({}); setResults(null); setExpanded(null); setTab("strings"); }); }

  const levelColor = level === "beginner" ? C.green : level === "intermediate" ? C.cyan : C.violet;

  return (
    <div style={{ minHeight: "100vh", paddingTop: 72 }}>
      <div style={{ maxWidth: 720, margin: "0 auto", padding: "40px 20px 80px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 36 }}>
          <div>
            <div style={{ fontSize: 10, letterSpacing: 3, color: C.amber, marginBottom: 8 }}>// STRING RECOMMENDATION ENGINE</div>
            <h1 style={{ fontSize: "clamp(22px,4vw,30px)", fontWeight: 300, margin: 0, letterSpacing: "-0.5px" }}>Find your string.</h1>
          </div>
          {phase !== "level" && (
            <button onClick={restart} style={{ background: "none", border: "none", cursor: "pointer", fontSize: 10, letterSpacing: 2, color: C.sub, fontFamily: "monospace" }}>↺ RESTART</button>
          )}
        </div>

        <div style={{ opacity: animIn ? 1 : 0, transform: animIn ? "translateY(0)" : "translateY(6px)", transition: "opacity .18s ease, transform .18s ease" }}>
          {phase === "level" && <LevelSelect onSelect={selectLevel} />}
          {phase === "quiz" && <QuizStep q={Q[qFlow[qIdx]]} step={qIdx} total={qFlow.length} levelColor={levelColor} onAnswer={answerQ} />}
          {phase === "results" && results && <QuizResults results={results} answers={answers} tab={tab} setTab={setTab} expanded={expanded} setExpanded={setExpanded} navigate={navigate} />}
        </div>
      </div>
    </div>
  );
}

function LevelSelect({ onSelect }) {
  const opts = [
    { v:"beginner", l:"Beginner", sub:"Still learning — 4 questions", color:C.green },
    { v:"intermediate", l:"Intermediate", sub:"Playing regularly — 6 questions", color:C.cyan },
    { v:"advanced", l:"Advanced", sub:"Competitive player — up to 9 questions", color:C.violet },
  ];
  return (
    <div>
      <div style={{ fontSize: 10, letterSpacing: 3, color: C.amber, marginBottom: 10 }}>// STEP 1 — PLAYER PROFILE</div>
      <h2 style={{ fontSize: "clamp(20px,4vw,28px)", fontWeight: 400, margin: "0 0 6px" }}>What's your playing level?</h2>
      <p style={{ fontSize: 12, color: C.sub, marginBottom: 28 }}>This sets the quiz depth and the string pool we search.</p>
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        {opts.map((o, i) => (
          <button key={o.v} onClick={() => onSelect(o.v)}
            style={{ background: C.card, border: `1px solid ${C.border}`, padding: "18px 20px", textAlign: "left", cursor: "pointer", fontFamily: "monospace", color: C.text, display: "flex", justifyContent: "space-between", alignItems: "center", transition: "all .12s" }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = o.color; e.currentTarget.style.background = `${o.color}08`; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = C.border; e.currentTarget.style.background = C.card; }}>
            <div>
              <div style={{ fontSize: 14, fontWeight: 500, marginBottom: 3 }}><span style={{ color: o.color, marginRight: 10, fontSize: 10 }}>{String.fromCharCode(65 + i)}</span>{o.l}</div>
              <div style={{ fontSize: 11, color: C.sub }}>{o.sub}</div>
            </div>
            <span style={{ fontSize: 10, color: C.muted, border: `1px solid ${C.border}`, padding: "3px 8px" }}>{[4,6,9][i]}Q MAX</span>
          </button>
        ))}
      </div>
    </div>
  );
}

function QuizStep({ q, step, total, levelColor, onAnswer }) {
  if (!q) return null;
  return (
    <div>
      <div style={{ marginBottom: 32 }}>
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 7 }}>
          <span style={{ fontSize: 10, letterSpacing: 2, color: C.amber }}>{q.label}</span>
          <span style={{ fontSize: 10, color: C.muted, fontFamily: "monospace" }}>{step + 1}/{total}</span>
        </div>
        <div style={{ height: 2, background: "#1a1a1a" }}>
          <div style={{ width: `${(step / total) * 100}%`, height: "100%", background: C.amber, transition: "width .4s ease" }} />
        </div>
      </div>
      <h2 style={{ fontSize: "clamp(20px,4vw,28px)", fontWeight: 400, margin: "0 0 6px" }}>{q.q}</h2>
      {q.hint && <p style={{ fontSize: 12, color: C.sub, marginBottom: 24, fontFamily: "sans-serif" }}>{q.hint}</p>}
      {!q.hint && <div style={{ marginBottom: 24 }} />}
      {q.optional && <div style={{ fontSize: 10, letterSpacing: 1, color: C.sub, border: `1px solid ${C.border}`, display: "inline-block", padding: "3px 10px", marginBottom: 16 }}>OPTIONAL</div>}
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        {q.options.map((o, i) => (
          <button key={o.v} onClick={() => onAnswer(o.v)}
            style={{ background: C.card, border: `1px solid ${C.border}`, padding: "16px 18px", textAlign: "left", cursor: "pointer", fontFamily: "monospace", color: C.text, display: "flex", justifyContent: "space-between", alignItems: "center", transition: "all .12s" }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = levelColor; e.currentTarget.style.background = `${levelColor}07`; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = C.border; e.currentTarget.style.background = C.card; }}>
            <div>
              <div style={{ fontSize: 13, fontWeight: 500, marginBottom: 2 }}><span style={{ color: levelColor, marginRight: 10, fontSize: 10 }}>{String.fromCharCode(65 + i)}</span>{o.l}</div>
              <div style={{ fontSize: 11, color: C.sub, fontFamily: "sans-serif" }}>{o.sub}</div>
            </div>
            <span style={{ color: C.muted, fontSize: 16 }}>›</span>
          </button>
        ))}
      </div>
    </div>
  );
}

function QuizResults({ results, answers, tab, setTab, expanded, setExpanded, navigate }) {
  const { strings, underdog, hybrids } = results;
  const top = strings[0];
  return (
    <div>
      <div style={{ marginBottom: 32 }}>
        <div style={{ fontSize: 10, letterSpacing: 3, color: C.amber, marginBottom: 10 }}>// DIAGNOSTIC COMPLETE</div>
        <h2 style={{ fontSize: "clamp(18px,3vw,26px)", fontWeight: 300, margin: "0 0 4px" }}>Your string match</h2>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginTop: 8 }}>
          {Object.entries(answers).map(([k, v]) => v && v !== "skip" && (
            <span key={k} style={{ fontSize: 9, letterSpacing: 1, color: C.sub, background: "#1a1a1a", padding: "3px 8px", border: `1px solid ${C.border}` }}>
              {k.toUpperCase()}: <span style={{ color: C.text }}>{String(v).toUpperCase()}</span>
            </span>
          ))}
        </div>
      </div>

      {/* Top match */}
      <div style={{ border: `1px solid ${C.amberBorder}`, background: `${C.amber}06`, marginBottom: 24, position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 2, background: `linear-gradient(90deg, ${C.amber}, transparent)` }} />
        <div style={{ padding: "24px 22px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 12, flexWrap: "wrap", gap: 8 }}>
            <div>
              <div style={{ fontSize: 10, letterSpacing: 2, color: C.muted, marginBottom: 5 }}>#1 MATCH</div>
              <div style={{ fontSize: 22, fontWeight: 600, letterSpacing: "-0.5px" }}>{top.name}</div>
              <div style={{ fontSize: 11, color: C.sub, marginTop: 2 }}>{top.brand} · {top.type} · ERT {top.ert}</div>
            </div>
            <Tag color={C.amber}>${top.priceSet}/SET</Tag>
          </div>
          <p style={{ fontSize: 12, color: C.sub, lineHeight: 1.7, margin: "0 0 20px", fontFamily: "sans-serif" }}>{top.blurb}</p>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px 28px" }}>
            {[["POWER",top.power],["CONTROL",top.control],["SPIN",top.spin],["COMFORT",top.comfort],["DURABILITY",top.durability]].map(([l, v]) => (
              <div key={l}><div style={{ fontSize: 9, letterSpacing: 2, color: C.muted, marginBottom: 4 }}>{l}</div><StatBar val={v} /></div>
            ))}
          </div>
          {top.priceReel && (
            <div style={{ marginTop: 16, borderTop: `1px solid ${C.border}`, paddingTop: 12, fontSize: 11, color: C.sub }}>
              Reel: <span style={{ color: C.amber, fontFamily: "monospace" }}>${top.priceReel}</span> / 200m
              <span style={{ color: C.muted, margin: "0 8px" }}>·</span>
              ~<span style={{ color: C.green, fontFamily: "monospace" }}>${top.pricePerJobReel}</span>/job from reel
              <button onClick={() => navigate("/calculator")} style={{ marginLeft: 12, background: "none", border: "none", color: C.cyan, fontSize: 10, cursor: "pointer", fontFamily: "monospace", letterSpacing: 1 }}>
                RUN ROI CALC →
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Underdog */}
      {underdog && (
        <div style={{ border: `1px solid ${C.amber}44`, background: `${C.amber}07`, padding: "16px 20px", marginBottom: 24, display: "flex", gap: 14, alignItems: "flex-start" }}>
          <span style={{ fontSize: 16, color: C.amber, flexShrink: 0 }}>◆</span>
          <div>
            <div style={{ fontSize: 9, letterSpacing: 2, color: C.amber, marginBottom: 5 }}>UNDERDOG SPOTLIGHT — VALUE PICK</div>
            <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 3 }}>{underdog.name}</div>
            <div style={{ fontSize: 11, color: C.sub, fontFamily: "sans-serif", lineHeight: 1.6, marginBottom: 8 }}>{underdog.blurb}</div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 5 }}>
              {answers.arm === "yes" && underdog.armSafe && <Tag color={C.green}>ARM SAFE</Tag>}
              {answers.budget === "budget" && underdog.tier === "budget" && <Tag color={C.amber}>MATCHES BUDGET</Tag>}
              {answers.style && underdog.styles?.includes(answers.style) && <Tag color={C.cyan}>{answers.style.toUpperCase()} FIT</Tag>}
              <Tag color={C.sub}>${underdog.priceSet}/SET</Tag>
            </div>
          </div>
        </div>
      )}

      {/* Tabs */}
      <div style={{ display: "flex", marginBottom: 16, borderBottom: `1px solid ${C.border}` }}>
        {[["strings","TOP 5 STRINGS"],["hybrids","HYBRID SETUPS"]].map(([t, l]) => (
          <button key={t} onClick={() => setTab(t)}
            style={{ background: "none", border: "none", borderBottom: `2px solid ${tab === t ? C.amber : "transparent"}`, padding: "10px 18px", fontFamily: "monospace", fontSize: 10, letterSpacing: 2, color: tab === t ? C.amber : C.sub, cursor: "pointer", marginBottom: "-1px" }}>
            {l}
          </button>
        ))}
      </div>

      {tab === "strings" && (
        <div>
          {strings.map((s, i) => (
            <div key={s.id} style={{ border: `1px solid ${expanded === s.id ? C.amberBorder : C.border}`, background: expanded === s.id ? `${C.amber}06` : C.card, marginBottom: 2 }}>
              <button onClick={() => setExpanded(expanded === s.id ? null : s.id)}
                style={{ width: "100%", background: "none", border: "none", padding: "14px 18px", cursor: "pointer", display: "flex", alignItems: "center", gap: 12, textAlign: "left" }}>
                <span style={{ fontFamily: "monospace", fontSize: 11, color: C.muted, minWidth: 20 }}>#{i + 1}</span>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 14, fontWeight: 600, color: C.text, marginBottom: 2 }}>{s.name}</div>
                  <span style={{ fontSize: 10, color: C.sub }}>{s.brand} · {s.type}</span>
                  {s.underdog && <Tag color={C.amber} style={{ marginLeft: 8 }}>UNDERDOG</Tag>}
                </div>
                <span style={{ fontSize: 11, color: C.amber, fontFamily: "monospace" }}>${s.priceSet}</span>
                <span style={{ color: C.muted, transform: expanded === s.id ? "rotate(90deg)" : "none", transition: "transform .15s" }}>›</span>
              </button>
              {expanded === s.id && (
                <div style={{ padding: "0 18px 18px", borderTop: `1px solid ${C.border}` }}>
                  <p style={{ fontSize: 12, color: C.sub, lineHeight: 1.7, margin: "14px 0 16px", fontFamily: "sans-serif" }}>{s.blurb}</p>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px 24px", marginBottom: 12 }}>
                    {[["POWER",s.power],["CONTROL",s.control],["SPIN",s.spin],["COMFORT",s.comfort],["DURABILITY",s.durability]].map(([l, v]) => (
                      <div key={l}><div style={{ fontSize: 9, letterSpacing: 2, color: C.muted, marginBottom: 4 }}>{l}</div><StatBar val={v} color={s.underdog ? C.amber : C.cyan} /></div>
                    ))}
                  </div>
                  <div style={{ fontSize: 10, color: C.sub, fontFamily: "monospace", borderTop: `1px solid ${C.border}`, paddingTop: 10 }}>
                    ERT {s.ert} · ARM {s.armSafe ? "✓ SAFE" : "⚠ CAUTION"} · ${s.priceSet}/set
                    {s.priceReel && <span> · Reel ${s.priceReel} (~${s.pricePerJobReel}/job)</span>}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {tab === "hybrids" && (
        <div>
          <p style={{ fontSize: 11, color: C.sub, lineHeight: 1.7, marginBottom: 16, fontFamily: "sans-serif" }}>
            Hybrid setups use different strings in mains and crosses — best when you need a balance two single strings can't deliver alone.
          </p>
          {hybrids.map(h => {
            const isUD = h.tags.includes("underdog");
            return (
              <div key={h.id} style={{ border: `1px solid ${isUD ? C.amber + "44" : C.border}`, background: C.card, padding: "16px 18px", marginBottom: 2 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 8 }}>
                  <div>
                    <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 4 }}>{h.name} {isUD && <Tag color={C.amber}>UNDERDOG</Tag>}</div>
                    <p style={{ fontSize: 11, color: C.sub, fontFamily: "sans-serif", lineHeight: 1.6, margin: 0 }}>{h.blurb}</p>
                  </div>
                  <span style={{ fontSize: 11, color: C.amber, fontFamily: "monospace", flexShrink: 0, marginLeft: 12 }}>~${h.price}/set</span>
                </div>
              </div>
            );
          })}
        </div>
      )}

      <div style={{ marginTop: 24, display: "flex", gap: 10, flexWrap: "wrap" }}>
        <button onClick={() => navigate("/log")}
          style={{ background: "transparent", color: C.violet, border: `1px solid ${C.violet}44`, padding: "10px 18px", fontFamily: "monospace", fontSize: 10, letterSpacing: 1, cursor: "pointer" }}>
          + LOG THIS STRING
        </button>
        <button onClick={() => navigate("/calculator")}
          style={{ background: "transparent", color: C.cyan, border: `1px solid ${C.cyan}44`, padding: "10px 18px", fontFamily: "monospace", fontSize: 10, letterSpacing: 1, cursor: "pointer" }}>
          CALCULATE ROI →
        </button>
      </div>
    </div>
  );
}

// ─── ROI CALCULATOR ───────────────────────────────────────────────────────────
const MACHINES = [
  { id:"dropweight", label:"Drop-Weight", sub:"Entry level — manual tension", cost:120, life:10 },
  { id:"crank", label:"Crank / Lockout", sub:"Mid-range — consistent pull", cost:280, life:12 },
  { id:"electric1", label:"Electric (basic)", sub:"Electronic constant pull", cost:520, life:15 },
  { id:"electric2", label:"Electric (pro)", sub:"Full-featured, tournament grade", cost:900, life:20 },
  { id:"custom", label:"Custom", sub:"Enter your own machine cost", cost:null, life:12 },
];

function useAnimatedNumber(target, dur = 600) {
  const [val, setVal] = useState(target);
  const ref = useRef(target);
  useEffect(() => {
    const start = ref.current, diff = target - start;
    if (!diff) return;
    const t0 = performance.now();
    const tick = now => {
      const t = Math.min((now - t0) / dur, 1);
      setVal(Math.round(start + diff * (1 - Math.pow(1 - t, 3))));
      if (t < 1) requestAnimationFrame(tick); else ref.current = target;
    };
    requestAnimationFrame(tick);
  }, [target]);
  return val;
}

function SliderRow({ label, hint, value, min, max, step = 1, display, onChange }) {
  const pct = ((value - min) / (max - min)) * 100;
  return (
    <div style={{ marginBottom: 28 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 10 }}>
        <div>
          <span style={{ fontSize: 11, letterSpacing: 2, color: C.sub }}>{label}</span>
          {hint && <div style={{ fontSize: 10, color: C.muted, marginTop: 2 }}>{hint}</div>}
        </div>
        <span style={{ fontSize: 22, fontWeight: 600, color: C.amber, fontFamily: "monospace" }}>{display(value)}</span>
      </div>
      <div style={{ position: "relative", height: 20, display: "flex", alignItems: "center" }}>
        <div style={{ position: "absolute", left: 0, right: 0, height: 2, background: C.muted, borderRadius: 1 }} />
        <div style={{ position: "absolute", left: 0, width: `${pct}%`, height: 2, background: C.amber, borderRadius: 1 }} />
        <input type="range" min={min} max={max} step={step} value={value}
          onChange={e => onChange(Number(e.target.value))}
          style={{ position: "absolute", left: 0, right: 0, width: "100%", appearance: "none", WebkitAppearance: "none", background: "transparent", cursor: "pointer", height: 20, outline: "none" }} />
      </div>
      <style>{`input[type=range]::-webkit-slider-thumb{-webkit-appearance:none;width:16px;height:16px;background:${C.amber};border:2px solid ${C.bg};border-radius:50%;cursor:pointer}input[type=range]::-moz-range-thumb{width:16px;height:16px;background:${C.amber};border:2px solid ${C.bg};border-radius:50%;cursor:pointer;border:none}`}</style>
    </div>
  );
}

function ROIScreen() {
  const [restrings, setRestrings] = useState(12);
  const [shopCost, setShopCost] = useState(25);
  const [mode, setMode] = useState("sets");
  const [setCost, setSetCost] = useState(10);
  const [reelCost, setReelCost] = useState(40);
  const [reelLen, setReelLen] = useState(200);
  const [mPerJob, setMPerJob] = useState(13);
  const [machineId, setMachineId] = useState("crank");
  const [customCost, setCustomCost] = useState(300);
  const [years, setYears] = useState(5);

  const machine = MACHINES.find(m => m.id === machineId);
  const machineCost = machineId === "custom" ? customCost : machine.cost;
  const jobsPerReel = Math.floor(reelLen / mPerJob);
  const costPerJobReel = jobsPerReel > 0 ? reelCost / jobsPerReel : reelCost;
  const effStringCost = mode === "reel" ? costPerJobReel : setCost;
  const annualShop = restrings * shopCost;
  const annualDIY = restrings * effStringCost + machineCost / machine.life;
  const annualSavings = annualShop - annualDIY;
  const savingsPerRestring = shopCost - effStringCost;
  const breakEvenRestrings = savingsPerRestring > 0 ? Math.ceil(machineCost / savingsPerRestring) : Infinity;
  const breakEvenMonths = restrings > 0 ? (breakEvenRestrings / restrings) * 12 : Infinity;
  const breakEvenYear = Math.ceil(breakEvenMonths / 12);
  const shopData = Array.from({ length: years }, (_, i) => annualShop * (i + 1));
  const diyData = Array.from({ length: years }, (_, i) => machineCost + restrings * effStringCost * (i + 1));
  const totalSavings = shopData[years - 1] - diyData[years - 1];
  const animSavings = useAnimatedNumber(Math.round(annualSavings));
  const animTotal = useAnimatedNumber(Math.round(totalSavings));
  const worthIt = annualSavings > 0 && breakEvenMonths <= 36;
  const marginal = annualSavings > 0 && breakEvenMonths > 36;

  const W = 580, H = 180, PAD = { t: 16, r: 16, b: 32, l: 52 };
  const cW = W - PAD.l - PAD.r, cH = H - PAD.t - PAD.b;
  const maxV = Math.max(...shopData, ...diyData) * 1.05;
  const px = i => PAD.l + (i / (years - 1)) * cW;
  const py = v => PAD.t + cH - (v / maxV) * cH;
  const shopPath = shopData.map((v, i) => `${i === 0 ? "M" : "L"}${px(i)},${py(v)}`).join(" ");
  const diyPath = diyData.map((v, i) => `${i === 0 ? "M" : "L"}${px(i)},${py(v)}`).join(" ");

  return (
    <div style={{ minHeight: "100vh", paddingTop: 72 }}>
      <div style={{ maxWidth: 720, margin: "0 auto", padding: "40px 20px 80px" }}>
        <SectionLabel>STRINGER ROI CALCULATOR</SectionLabel>
        <h1 style={{ fontSize: "clamp(24px,5vw,38px)", fontWeight: 300, lineHeight: 1.1, margin: "0 0 14px" }}>
          Is buying a stringer<br /><span style={{ color: C.amber, fontWeight: 600 }}>worth it for you?</span>
        </h1>
        <p style={{ fontSize: 12, color: C.sub, lineHeight: 1.8, maxWidth: 480, fontFamily: "sans-serif", marginBottom: 44 }}>
          Adjust the inputs. Everything updates live — break-even point, annual savings, year-by-year cost comparison.
        </p>

        {/* Live summary */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 1, background: C.border, marginBottom: 44 }}>
          {[["ANNUAL SHOP COST", `$${Math.round(annualShop).toLocaleString()}`], ["ANNUAL DIY COST", `$${Math.round(annualDIY).toLocaleString()}`]].map(([l, v]) => (
            <div key={l} style={{ background: C.card, padding: "16px 18px" }}>
              <div style={{ fontSize: 9, letterSpacing: 2, color: C.sub, marginBottom: 6 }}>{l}</div>
              <div style={{ fontSize: 24, fontWeight: 600, color: C.text, fontFamily: "monospace" }}>{v}</div>
            </div>
          ))}
        </div>

        {/* Inputs */}
        <div style={{ marginBottom: 48, borderTop: `1px solid ${C.border}`, paddingTop: 32 }}>
          <SectionLabel>INPUTS</SectionLabel>
          <SliderRow label="RESTRINGS / YEAR" hint="All racquets combined." value={restrings} min={1} max={60} display={v => `${v} / yr`} onChange={setRestrings} />
          <SliderRow label="SHOP COST / RESTRING" hint="Labor + string. Typical: $18–$40." value={shopCost} min={10} max={60} display={v => `$${v}`} onChange={setShopCost} />

          {/* String mode toggle */}
          <div style={{ marginBottom: 28 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
              <div>
                <span style={{ fontSize: 11, letterSpacing: 2, color: C.sub }}>STRING COST MODE</span>
                <div style={{ fontSize: 10, color: C.muted, marginTop: 2 }}>Reels are cheaper per job.</div>
              </div>
              <div style={{ display: "flex", border: `1px solid ${C.border}` }}>
                {["sets","reel"].map(m => (
                  <button key={m} onClick={() => setMode(m)}
                    style={{ background: mode === m ? C.amber : C.card, color: mode === m ? "#000" : C.sub, border: "none", padding: "7px 16px", fontFamily: "monospace", fontSize: 10, letterSpacing: 2, cursor: "pointer", fontWeight: mode === m ? 600 : 400 }}>
                    {m.toUpperCase()}
                  </button>
                ))}
              </div>
            </div>
            {mode === "sets" && <SliderRow label="COST PER SET" hint="Budget poly: $5–12 · Mid: $12–20" value={setCost} min={3} max={55} display={v => `$${v}/set`} onChange={setSetCost} />}
            {mode === "reel" && (
              <div>
                <div style={{ background: `${C.amber}08`, border: `1px solid ${C.amberBorder}`, padding: "10px 14px", marginBottom: 16, display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 8 }}>
                  <span style={{ fontSize: 10, color: C.sub }}>EFFECTIVE COST / RESTRING</span>
                  <span style={{ fontSize: 22, fontWeight: 600, color: C.amber, fontFamily: "monospace" }}>${Math.round(costPerJobReel)}</span>
                  <span style={{ fontSize: 10, color: C.muted, width: "100%" }}>{jobsPerReel} jobs from {reelLen}m reel at ${reelCost}</span>
                </div>
                <SliderRow label="REEL COST" hint="200m poly reels: $30–65" value={reelCost} min={20} max={250} step={5} display={v => `$${v}`} onChange={setReelCost} />
                <SliderRow label="REEL LENGTH" hint="Standard: 200m" value={reelLen} min={100} max={300} step={10} display={v => `${v}m`} onChange={setReelLen} />
                <SliderRow label="STRING / JOB" hint="Full restring: ~12–13m" value={mPerJob} min={6} max={16} step={0.5} display={v => `${v}m`} onChange={setMPerJob} />
              </div>
            )}
          </div>

          {/* Machine selector */}
          <div style={{ marginBottom: 28 }}>
            <div style={{ fontSize: 11, letterSpacing: 2, color: C.sub, marginBottom: 12 }}>STRINGING MACHINE</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
              {MACHINES.map(m => (
                <button key={m.id} onClick={() => setMachineId(m.id)}
                  style={{ background: machineId === m.id ? `${C.amber}10` : C.card, border: `1px solid ${machineId === m.id ? C.amber + "66" : C.border}`, padding: "12px 16px", textAlign: "left", cursor: "pointer", fontFamily: "monospace", color: C.text, display: "flex", justifyContent: "space-between", alignItems: "center" }}
                  onMouseEnter={e => { if (machineId !== m.id) e.currentTarget.style.borderColor = C.borderHover; }}
                  onMouseLeave={e => { if (machineId !== m.id) e.currentTarget.style.borderColor = C.border; }}>
                  <div>
                    <div style={{ fontSize: 13, fontWeight: machineId === m.id ? 600 : 400, color: machineId === m.id ? C.amber : C.text, marginBottom: 2 }}>{m.label}</div>
                    <div style={{ fontSize: 10, color: C.sub, fontFamily: "sans-serif" }}>{m.sub}</div>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    {m.cost ? <span style={{ fontSize: 14, fontWeight: 600, color: C.amber, fontFamily: "monospace" }}>${m.cost}</span> : <span style={{ fontSize: 10, color: C.sub }}>custom</span>}
                    <div style={{ fontSize: 9, color: C.muted }}>{m.life}yr life</div>
                  </div>
                </button>
              ))}
            </div>
            {machineId === "custom" && <SliderRow label="CUSTOM MACHINE COST" hint="What you paid or plan to pay" value={customCost} min={50} max={2000} step={10} display={v => `$${v}`} onChange={setCustomCost} />}
          </div>
          <SliderRow label="PROJECTION PERIOD" value={years} min={2} max={10} display={v => `${v} yr`} onChange={setYears} />
        </div>

        {/* Verdict */}
        <div style={{ marginBottom: 48 }}>
          <SectionLabel>VERDICT</SectionLabel>
          <div style={{ border: `1px solid ${worthIt ? C.green + "55" : marginal ? C.amber + "55" : C.rose + "55"}`, background: worthIt ? C.greenDim : marginal ? C.amberDim : C.redDim, padding: "20px 22px", marginBottom: 24, position: "relative", overflow: "hidden" }}>
            <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 2, background: worthIt ? C.green : marginal ? C.amber : C.rose }} />
            <div style={{ fontSize: 10, letterSpacing: 3, color: worthIt ? C.green : marginal ? C.amber : C.rose, marginBottom: 8 }}>
              {worthIt ? "// RECOMMENDATION: BUY THE MACHINE" : marginal ? "// RECOMMENDATION: MARGINAL" : "// RECOMMENDATION: KEEP USING A SHOP"}
            </div>
            <div style={{ fontSize: 14, color: C.text, lineHeight: 1.7, fontFamily: "sans-serif" }}>
              {worthIt && `At ${restrings} restrings/year you break even in ${breakEvenMonths < 12 ? `${Math.ceil(breakEvenMonths)} months` : `${breakEvenYear} year${breakEvenYear > 1 ? "s" : ""}`} and save $${Math.round(annualSavings).toLocaleString()}/year after that.`}
              {marginal && `You'd break even in ${breakEvenYear} years. Worth it if you plan to string long-term or increase frequency.`}
              {!worthIt && !marginal && `At current inputs, DIY doesn't save money. String more often, use cheaper strings, or find a cheaper machine.`}
            </div>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(2,1fr)", gap: 1, background: C.border, marginBottom: 1 }}>
            {[
              ["ANNUAL SAVINGS", annualSavings > 0 ? `+$${animSavings.toLocaleString()}` : `-$${Math.abs(animSavings).toLocaleString()}`, annualSavings > 0 ? C.green : C.rose, "After machine depreciation"],
              [`${years}-YEAR SAVINGS`, totalSavings > 0 ? `+$${animTotal.toLocaleString()}` : `-$${Math.abs(animTotal).toLocaleString()}`, totalSavings > 0 ? C.green : C.rose, `Shop vs DIY over ${years} years`],
              ["BREAK-EVEN", breakEvenRestrings === Infinity ? "N/A" : `${breakEvenRestrings} restrings`, C.cyan, breakEvenMonths === Infinity ? "Not achievable" : breakEvenMonths < 12 ? `${Math.ceil(breakEvenMonths)} months` : `~${breakEvenYear} yr${breakEvenYear > 1 ? "s" : ""}`],
              ["SAVINGS / RESTRING", savingsPerRestring > 0 ? `$${Math.round(savingsPerRestring)}` : "$0", C.amber, "Once machine is paid off"],
            ].map(([l, v, col, s]) => (
              <div key={l} style={{ background: C.card, padding: "16px 18px" }}>
                <div style={{ fontSize: 9, letterSpacing: 2, color: C.sub, marginBottom: 8 }}>{l}</div>
                <div style={{ fontSize: 22, fontWeight: 600, color: col, fontFamily: "monospace", lineHeight: 1 }}>{v}</div>
                <div style={{ fontSize: 10, color: C.muted, marginTop: 6, fontFamily: "sans-serif" }}>{s}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Chart */}
        <div style={{ marginBottom: 48 }}>
          <SectionLabel>CUMULATIVE COST COMPARISON</SectionLabel>
          <div style={{ border: `1px solid ${C.border}`, background: C.card, padding: "20px 16px" }}>
            <svg viewBox={`0 0 ${W} ${H}`} width="100%" style={{ display: "block" }}>
              {[0,.25,.5,.75,1].map(t => { const v = Math.round(maxV * t); return (
                <g key={v}>
                  <line x1={PAD.l} x2={W - PAD.r} y1={py(v)} y2={py(v)} stroke={C.border} strokeWidth="1" />
                  <text x={PAD.l - 6} y={py(v) + 4} textAnchor="end" fontSize="9" fill={C.muted} fontFamily="monospace">${v >= 1000 ? `${(v/1000).toFixed(1)}k` : v}</text>
                </g>
              ); })}
              {shopData.map((_, i) => <text key={i} x={px(i)} y={H - 6} textAnchor="middle" fontSize="9" fill={C.muted} fontFamily="monospace">Yr{i + 1}</text>)}
              {breakEvenYear > 0 && breakEvenYear <= years && (
                <g>
                  <line x1={px(breakEvenYear - 1)} x2={px(breakEvenYear - 1)} y1={PAD.t} y2={H - PAD.b} stroke={C.green} strokeWidth="1" strokeDasharray="3,3" />
                  <text x={px(breakEvenYear - 1) + 4} y={PAD.t + 10} fontSize="9" fill={C.green} fontFamily="monospace">BREAK-EVEN</text>
                </g>
              )}
              <path d={shopPath} fill="none" stroke={C.rose} strokeWidth="1.5" />
              {shopData.map((v, i) => <circle key={i} cx={px(i)} cy={py(v)} r="3" fill={C.rose} />)}
              <path d={diyPath} fill="none" stroke={C.green} strokeWidth="1.5" />
              {diyData.map((v, i) => <circle key={i} cx={px(i)} cy={py(v)} r="3" fill={C.green} />)}
              <circle cx={PAD.l} cy={PAD.t - 6} r="4" fill={C.rose} />
              <text x={PAD.l + 8} y={PAD.t - 2} fontSize="9" fill={C.sub} fontFamily="monospace">SHOP</text>
              <circle cx={PAD.l + 52} cy={PAD.t - 6} r="4" fill={C.green} />
              <text x={PAD.l + 60} y={PAD.t - 2} fontSize="9" fill={C.sub} fontFamily="monospace">DIY</text>
            </svg>
          </div>
          <div style={{ fontSize: 10, color: C.muted, marginTop: 8, textAlign: "right" }}>
            DIY includes ${machineCost} machine / {machine.life}yr · ${Math.round(effStringCost)}/restring ({mode})
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── STRING LOG ───────────────────────────────────────────────────────────────
const RATING_LABELS = { feel_day1:"Feel on day 1", feel_2wk:"Feel after 2 weeks", arm:"Arm comfort", spin:"Spin / bite", durability:"Durability" };
const EMPTY_ENTRY = { id:null, string:"", brand:"", tension:52, racquet:"", dateStrung:"", dateDead:"", broke:false, ratings:{feel_day1:0,feel_2wk:0,arm:0,spin:0,durability:0}, notes:"", wouldRestring:null, shareData:false };
const STRING_SUGGESTIONS = ["Luxilon ALU Power","Solinco Hyper-G","Babolat RPM Blast","Gosen OG Sheep Micro","Kirschbaum Max Power","Volkl Cyclone","Pacific X Force Pro","Tecnifibre NRG2","Wilson NXT","Wilson Natural Gut","Babolat VS Touch","Yonex Poly Tour Pro","Solinco Outlast","Solinco Confidential","Solinco Tour Bite","MSV Focus Hex","Weiss Cannon Ultra Cable","Signum Pro Poly Plasma","Topspin Cyber Flash","Gosen Polylon Ice Spray"];
const RACQUET_SUGGESTIONS = ["Wilson Pro Staff 97","Babolat Pure Drive","Head Prestige MP","Wilson Blade 98","Yonex VCORE 98","Head Radical MP","Tecnifibre TFight 305","Babolat Pure Strike","Prince Phantom 97P"];

function usePersistedLog() {
  const [entries, setEntries] = useState(() => { try { const s = localStorage.getItem("stringlab_log"); return s ? JSON.parse(s) : []; } catch { return []; } });
  useEffect(() => { try { localStorage.setItem("stringlab_log", JSON.stringify(entries)); } catch {} }, [entries]);
  return [entries, setEntries];
}

function Stars({ value, onChange, color = C.amber }) {
  const [hover, setHover] = useState(0);
  return (
    <div style={{ display: "flex", gap: 4 }}>
      {[1,2,3,4,5].map(n => (
        <button key={n} onClick={() => onChange(n === value ? 0 : n)} onMouseEnter={() => setHover(n)} onMouseLeave={() => setHover(0)}
          style={{ background: "none", border: "none", cursor: "pointer", padding: 0, fontSize: 18, color: n <= (hover || value) ? color : C.muted, lineHeight: 1 }}>★</button>
      ))}
    </div>
  );
}

function AC({ value, onChange, suggestions, placeholder }) {
  const [open, setOpen] = useState(false);
  const filtered = suggestions.filter(s => s.toLowerCase().includes(value.toLowerCase()) && s !== value).slice(0, 6);
  return (
    <div style={{ position: "relative" }}>
      <input value={value} placeholder={placeholder} onChange={e => { onChange(e.target.value); setOpen(true); }} onFocus={() => setOpen(true)} onBlur={() => setTimeout(() => setOpen(false), 150)}
        style={{ width: "100%", background: C.bg, border: `1px solid ${C.border}`, padding: "10px 12px", fontFamily: "monospace", fontSize: 12, color: C.text, outline: "none", boxSizing: "border-box" }} />
      {open && filtered.length > 0 && (
        <div style={{ position: "absolute", top: "100%", left: 0, right: 0, background: C.card, border: `1px solid ${C.borderHover}`, zIndex: 50 }}>
          {filtered.map(s => (
            <div key={s} onMouseDown={() => { onChange(s); setOpen(false); }}
              style={{ padding: "9px 12px", fontSize: 12, color: C.sub, cursor: "pointer", fontFamily: "monospace" }}
              onMouseEnter={e => e.currentTarget.style.background = C.muted}
              onMouseLeave={e => e.currentTarget.style.background = "transparent"}>{s}</div>
          ))}
        </div>
      )}
    </div>
  );
}

function LogScreen({ navigate }) {
  const [entries, setEntries] = usePersistedLog();
  const [mode, setMode] = useState("log");
  const [editEntry, setEditEntry] = useState(null);
  const [form, setForm] = useState(EMPTY_ENTRY);
  const [expanded, setExpanded] = useState(null);
  const setF = (k, v) => setForm(f => ({ ...f, [k]: v }));
  const setR = (k, v) => setForm(f => ({ ...f, ratings: { ...f.ratings, [k]: v } }));

  function startAdd() { setForm({ ...EMPTY_ENTRY }); setMode("add"); }
  function startEdit(e) { setForm({ ...e }); setEditEntry(e); setMode("edit"); }
  function save() {
    if (!form.string.trim()) return;
    const entry = { ...form, id: form.id || Date.now() };
    if (editEntry) setEntries(prev => prev.map(e => e.id === entry.id ? entry : e));
    else setEntries(prev => [entry, ...prev]);
    setMode("log"); setEditEntry(null);
  }
  function del(id) { setEntries(prev => prev.filter(e => e.id !== id)); }

  const communityShared = entries.filter(e => e.shareData).length;

  return (
    <div style={{ minHeight: "100vh", paddingTop: 72 }}>
      <div style={{ maxWidth: 720, margin: "0 auto", padding: "40px 20px 80px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 32 }}>
          <div>
            <SectionLabel>YOUR STRING HISTORY</SectionLabel>
            <h1 style={{ fontSize: "clamp(22px,4vw,30px)", fontWeight: 300, margin: 0 }}>String Log</h1>
          </div>
          {mode === "log" && (
            <button onClick={startAdd} style={{ background: C.amber, color: "#000", border: "none", padding: "11px 20px", fontFamily: "monospace", fontSize: 10, letterSpacing: 2, fontWeight: 600, cursor: "pointer" }}>+ LOG STRING</button>
          )}
        </div>

        {entries.length > 0 && (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 1, background: C.border, marginBottom: 28 }}>
            {[["LOGGED",entries.length],["AVG DURABILITY", entries.filter(e=>e.ratings.durability>0).length > 0 ? (entries.filter(e=>e.ratings.durability>0).reduce((a,e)=>a+e.ratings.durability,0)/entries.filter(e=>e.ratings.durability>0).length).toFixed(1) : "—"],["WOULD RESTRING",entries.filter(e=>e.wouldRestring==="yes").length],["COMMUNITY",communityShared]].map(([l,v])=>(
              <div key={l} style={{ background: C.card, padding: "14px", textAlign: "center" }}>
                <div style={{ fontSize: 18, fontWeight: 600, color: C.amber, fontFamily: "monospace" }}>{v}</div>
                <div style={{ fontSize: 8, letterSpacing: 2, color: C.sub, marginTop: 5 }}>{l}</div>
              </div>
            ))}
          </div>
        )}

        {(mode === "add" || mode === "edit") && (
          <div style={{ border: `1px solid ${C.amberBorder}`, background: C.amberDim, padding: 24, marginBottom: 24 }}>
            <div style={{ fontSize: 10, letterSpacing: 2, color: C.amber, marginBottom: 20 }}>{mode === "edit" ? "// EDIT ENTRY" : "// NEW LOG ENTRY"}</div>
            <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 10, marginBottom: 12 }}>
              <div><div style={{ fontSize: 9, letterSpacing: 2, color: C.sub, marginBottom: 6 }}>STRING NAME *</div><AC value={form.string} onChange={v => setF("string", v)} suggestions={STRING_SUGGESTIONS} placeholder="e.g. Solinco Hyper-G" /></div>
              <div><div style={{ fontSize: 9, letterSpacing: 2, color: C.sub, marginBottom: 6 }}>BRAND</div><input value={form.brand} onChange={e => setF("brand", e.target.value)} placeholder="e.g. Solinco" style={{ width: "100%", background: C.bg, border: `1px solid ${C.border}`, padding: "10px 12px", fontFamily: "monospace", fontSize: 12, color: C.text, outline: "none", boxSizing: "border-box" }} /></div>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 10, marginBottom: 12 }}>
              <div><div style={{ fontSize: 9, letterSpacing: 2, color: C.sub, marginBottom: 6 }}>RACQUET</div><AC value={form.racquet} onChange={v => setF("racquet", v)} suggestions={RACQUET_SUGGESTIONS} placeholder="e.g. Wilson Pro Staff 97" /></div>
              <div><div style={{ fontSize: 9, letterSpacing: 2, color: C.sub, marginBottom: 6 }}>TENSION</div>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <input type="range" min={40} max={70} value={form.tension} onChange={e => setF("tension", Number(e.target.value))} style={{ flex: 1, accentColor: C.amber, cursor: "pointer" }} />
                  <span style={{ fontSize: 14, fontWeight: 600, color: C.amber, fontFamily: "monospace", minWidth: 28 }}>{form.tension}</span>
                </div>
              </div>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10, marginBottom: 14 }}>
              {[["DATE STRUNG","dateStrung"],["DATE RETIRED","dateDead"]].map(([l,k]) => (
                <div key={k}><div style={{ fontSize: 9, letterSpacing: 2, color: C.sub, marginBottom: 6 }}>{l}</div>
                  <input type="date" value={form[k]} onChange={e => setF(k, e.target.value)} style={{ width: "100%", background: C.bg, border: `1px solid ${C.border}`, padding: "10px 12px", fontFamily: "monospace", fontSize: 11, color: C.text, outline: "none", boxSizing: "border-box", colorScheme: "dark" }} />
                </div>
              ))}
              <div style={{ display: "flex", alignItems: "flex-end" }}>
                <button onClick={() => setF("broke", !form.broke)} style={{ width: "100%", padding: "10px 12px", background: form.broke ? `${C.rose}22` : C.card, border: `1px solid ${form.broke ? C.rose + "66" : C.border}`, fontFamily: "monospace", fontSize: 11, color: form.broke ? C.rose : C.sub, cursor: "pointer" }}>{form.broke ? "✓ BROKE" : "BROKE?"}</button>
              </div>
            </div>
            <div style={{ border: `1px solid ${C.border}`, background: C.card, padding: "16px 18px", marginBottom: 12 }}>
              <div style={{ fontSize: 9, letterSpacing: 2, color: C.sub, marginBottom: 14 }}>RATINGS</div>
              {Object.entries(RATING_LABELS).map(([k,l]) => (
                <div key={k} style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 10 }}>
                  <span style={{ fontSize: 10, color: C.sub, minWidth: 130 }}>{l}</span>
                  <Stars value={form.ratings[k]} onChange={v => setR(k, v)} color={k === "arm" ? C.green : k === "durability" ? C.cyan : C.amber} />
                </div>
              ))}
            </div>
            <div style={{ marginBottom: 12 }}>
              <div style={{ fontSize: 9, letterSpacing: 2, color: C.sub, marginBottom: 8 }}>WOULD YOU RESTRING WITH THIS?</div>
              <div style={{ display: "flex", gap: 8 }}>
                {[["yes","DEFINITELY",C.green],["maybe","MAYBE",C.amber],["no","NO",C.rose]].map(([v,l,col]) => (
                  <button key={v} onClick={() => setF("wouldRestring", v)} style={{ flex: 1, padding: "9px 0", background: form.wouldRestring === v ? `${col}22` : C.card, border: `1px solid ${form.wouldRestring === v ? col + "66" : C.border}`, fontFamily: "monospace", fontSize: 10, letterSpacing: 1, color: form.wouldRestring === v ? col : C.sub, cursor: "pointer" }}>{l}</button>
                ))}
              </div>
            </div>
            <textarea value={form.notes} onChange={e => setF("notes", e.target.value)} placeholder="Anything worth remembering..." rows={3}
              style={{ width: "100%", background: C.bg, border: `1px solid ${C.border}`, padding: "10px 12px", fontFamily: "sans-serif", fontSize: 12, color: C.sub, outline: "none", resize: "vertical", boxSizing: "border-box", lineHeight: 1.6, marginBottom: 12 }} />
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", border: `1px solid ${C.border}`, padding: "12px 16px", background: C.card, marginBottom: 18 }}>
              <div>
                <div style={{ fontSize: 11, color: C.text, marginBottom: 2 }}>Contribute to community data</div>
                <div style={{ fontSize: 10, color: C.sub, fontFamily: "sans-serif" }}>Share anonymised ratings to improve recommendations</div>
              </div>
              <button onClick={() => setF("shareData", !form.shareData)} style={{ width: 44, height: 24, background: form.shareData ? C.amber : C.muted, border: "none", borderRadius: 12, cursor: "pointer", position: "relative", flexShrink: 0 }}>
                <div style={{ width: 18, height: 18, background: C.bg, borderRadius: "50%", position: "absolute", top: 3, left: form.shareData ? 23 : 3, transition: "left .2s" }} />
              </button>
            </div>
            <div style={{ display: "flex", gap: 10 }}>
              <button onClick={save} disabled={!form.string.trim()} style={{ background: form.string.trim() ? C.amber : C.muted, color: form.string.trim() ? "#000" : C.sub, border: "none", padding: "12px 24px", fontFamily: "monospace", fontSize: 11, letterSpacing: 2, fontWeight: 600, cursor: form.string.trim() ? "pointer" : "not-allowed" }}>{mode === "edit" ? "UPDATE ENTRY" : "SAVE TO LOG"}</button>
              <button onClick={() => setMode("log")} style={{ background: "transparent", color: C.sub, border: `1px solid ${C.border}`, padding: "12px 20px", fontFamily: "monospace", fontSize: 11, cursor: "pointer" }}>CANCEL</button>
            </div>
          </div>
        )}

        {mode === "log" && entries.length === 0 && (
          <div style={{ border: `1px solid ${C.border}`, background: C.card, padding: "52px 32px", textAlign: "center" }}>
            <div style={{ fontSize: 32, color: C.muted, marginBottom: 16 }}>◆</div>
            <div style={{ fontSize: 14, fontWeight: 500, marginBottom: 8 }}>No strings logged yet</div>
            <p style={{ fontSize: 12, color: C.sub, lineHeight: 1.7, maxWidth: 360, margin: "0 auto 24px", fontFamily: "sans-serif" }}>
              Log every string you try — tension, racquet, how long it lasted, how it felt. Build your own string database.
            </p>
            <div style={{ display: "flex", gap: 10, justifyContent: "center", flexWrap: "wrap" }}>
              <button onClick={startAdd} style={{ background: C.amber, color: "#000", border: "none", padding: "12px 24px", fontFamily: "monospace", fontSize: 11, letterSpacing: 2, fontWeight: 600, cursor: "pointer" }}>LOG YOUR FIRST STRING →</button>
              <button onClick={() => navigate("/quiz")} style={{ background: "transparent", color: C.cyan, border: `1px solid ${C.cyan}44`, padding: "12px 20px", fontFamily: "monospace", fontSize: 10, cursor: "pointer" }}>FIND A STRING FIRST</button>
            </div>
          </div>
        )}

        {mode === "log" && entries.map(entry => {
          const avgRating = Object.values(entry.ratings).filter(v => v > 0);
          const avg = avgRating.length ? (avgRating.reduce((a,b)=>a+b,0)/avgRating.length).toFixed(1) : null;
          const wouldCol = { yes: C.green, maybe: C.amber, no: C.rose }[entry.wouldRestring] || C.muted;
          const exp = expanded === entry.id;
          return (
            <div key={entry.id} style={{ border: `1px solid ${exp ? C.borderHover : C.border}`, background: C.card, marginBottom: 2 }}>
              <button onClick={() => setExpanded(exp ? null : entry.id)} style={{ width: "100%", background: "none", border: "none", padding: "16px 18px", cursor: "pointer", display: "flex", alignItems: "center", gap: 12, textAlign: "left" }}>
                <div style={{ flex: 1 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap", marginBottom: 4 }}>
                    <span style={{ fontSize: 14, fontWeight: 600, color: C.text, fontFamily: "monospace" }}>{entry.string}</span>
                    {entry.shareData && <Tag color={C.violet}>COMMUNITY</Tag>}
                    {entry.wouldRestring && <Tag color={wouldCol}>{entry.wouldRestring === "yes" ? "WOULD RESTRING" : entry.wouldRestring}</Tag>}
                  </div>
                  <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
                    {entry.racquet && <span style={{ fontSize: 10, color: C.sub }}>{entry.racquet}</span>}
                    {entry.tension > 0 && <span style={{ fontSize: 10, color: C.sub, fontFamily: "monospace" }}>{entry.tension} lbs</span>}
                    {entry.dateStrung && <span style={{ fontSize: 10, color: C.muted }}>{entry.dateStrung}</span>}
                  </div>
                </div>
                {avg && <div style={{ textAlign: "right" }}><div style={{ fontSize: 18, fontWeight: 600, color: C.amber, fontFamily: "monospace" }}>{avg}</div><div style={{ fontSize: 8, color: C.muted }}>AVG</div></div>}
                <span style={{ color: C.muted, fontSize: 14, transform: exp ? "rotate(90deg)" : "none", transition: "transform .15s" }}>›</span>
              </button>
              {exp && (
                <div style={{ padding: "0 18px 18px", borderTop: `1px solid ${C.border}` }}>
                  {Object.values(entry.ratings).some(v => v > 0) && (
                    <div style={{ marginTop: 16, marginBottom: 14 }}>
                      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px 24px" }}>
                        {Object.entries(RATING_LABELS).map(([k, l]) => (
                          <div key={k}>
                            <div style={{ fontSize: 9, color: C.muted, marginBottom: 4 }}>{l}</div>
                            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                              <div style={{ flex: 1, height: 3, background: C.muted, borderRadius: 1 }}><div style={{ width: `${(entry.ratings[k]/5)*100}%`, height: "100%", background: k === "arm" ? C.green : k === "durability" ? C.cyan : C.amber, borderRadius: 1 }} /></div>
                              <span style={{ fontSize: 10, color: C.sub, fontFamily: "monospace" }}>{entry.ratings[k] > 0 ? entry.ratings[k] : "—"}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                  {entry.notes && <p style={{ fontSize: 12, color: C.sub, lineHeight: 1.7, margin: "12px 0", fontFamily: "sans-serif" }}>{entry.notes}</p>}
                  <div style={{ display: "flex", gap: 8, marginTop: 12, borderTop: `1px solid ${C.border}`, paddingTop: 12 }}>
                    <button onClick={() => startEdit(entry)} style={{ background: "transparent", color: C.amber, border: `1px solid ${C.amberBorder}`, padding: "8px 16px", fontFamily: "monospace", fontSize: 10, cursor: "pointer" }}>EDIT</button>
                    <button onClick={() => del(entry.id)} style={{ background: "transparent", color: C.sub, border: `1px solid ${C.border}`, padding: "8px 16px", fontFamily: "monospace", fontSize: 10, cursor: "pointer" }}>DELETE</button>
                  </div>
                </div>
              )}
            </div>
          );
        })}

        {communityShared > 0 && mode === "log" && (
          <div style={{ marginTop: 24, border: `1px solid ${C.violet}33`, background: `${C.violet}08`, padding: "12px 16px", display: "flex", gap: 12, alignItems: "center" }}>
            <span style={{ color: C.violet, fontSize: 14 }}>◆</span>
            <div style={{ fontSize: 11, color: C.sub, fontFamily: "sans-serif", lineHeight: 1.6 }}>
              <span style={{ color: C.violet }}>{communityShared} {communityShared === 1 ? "entry" : "entries"}</span> contributing anonymised data to the StringLab recommendation engine.
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── LANDING PAGE ─────────────────────────────────────────────────────────────
const UNDERDOG_STRINGS_LANDING = [
  { name:"Gosen OG Sheep Micro", brand:"Gosen", type:"Synthetic Gut", price:6, tag:"BUDGET PICK", tagColor:C.amber, blurb:"The most slept-on string on the market. Plush, responsive, better than most $18 synthetics.", stats:{control:40,comfort:71,durability:58,spin:45} },
  { name:"Kirschbaum Max Power", brand:"Kirschbaum", type:"Polyester", price:9, tag:"POLY VALUE", tagColor:C.cyan, blurb:"German engineering, half the price of name-brand poly. Outperforms strings twice its cost.", stats:{control:77,comfort:28,durability:88,spin:77} },
  { name:"Gosen Polylon Ice Spray", brand:"Gosen", type:"Polyester", price:8, tag:"HIDDEN GEM", tagColor:C.violet, blurb:"Almost nobody outside Japan knows this exists. Crisp feel, solid tension hold, $8 a set.", stats:{control:59,comfort:42,durability:88,spin:72} },
  { name:"MSV Focus Hex 17L", brand:"MSV", type:"Polyester", price:10, tag:"OVERLOOKED", tagColor:C.green, blurb:"Consistently ignored by review sites. Shaped for serious spin. Plays like a $20 poly.", stats:{control:70,comfort:30,durability:88,spin:92} },
];

function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setInView(true); }, { threshold });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return [ref, inView];
}

function FadeIn({ children, delay = 0 }) {
  const [ref, inView] = useInView();
  return (
    <div ref={ref} style={{ opacity: inView ? 1 : 0, transform: inView ? "translateY(0)" : "translateY(20px)", transition: `opacity 0.5s ease ${delay}s, transform 0.5s ease ${delay}s` }}>
      {children}
    </div>
  );
}

function LandingScreen({ navigate }) {
  const [activeUD, setActiveUD] = useState(0);
  const [roiRestrings, setRoiRestrings] = useState(12);
  const [roiShop, setRoiShop] = useState(25);
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => { const t = setInterval(() => setActiveUD(i => (i+1) % UNDERDOG_STRINGS_LANDING.length), 3200); return () => clearInterval(t); }, []);

  const annualShop = roiRestrings * roiShop;
  const annualDIY = roiRestrings * 8 + 280 / 12;
  const savings = Math.round(annualShop - annualDIY);

  const isMobile = useIsMobile();
  const sec = { maxWidth: 900, margin: "0 auto", padding: isMobile ? "48px 18px" : "80px 24px" };
  const secNarrow = { maxWidth: 720, margin: "0 auto", padding: isMobile ? "48px 18px" : "80px 24px" };

  return (
    <div style={{ paddingTop: 56 }}>
      {/* Hero */}
      <section style={sec}>
        <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr", gap: isMobile ? 32 : 60, alignItems: "center" }}>
          <div>
            <FadeIn>
              <div style={{ fontSize: 10, letterSpacing: 3, color: C.amber, marginBottom: 16 }}>// STRING RECOMMENDATION ENGINE</div>
              <h1 style={{ fontFamily: "'IBM Plex Serif', serif", fontSize: "clamp(32px,5vw,50px)", fontWeight: 300, lineHeight: 1.15, margin: "0 0 18px", letterSpacing: "-1px" }}>
                Stop guessing.<br /><em style={{ color: C.amber }}>Find your string.</em>
              </h1>
              <p style={{ fontSize: 13, color: C.sub, lineHeight: 1.9, maxWidth: 400, fontFamily: "sans-serif", margin: "0 0 32px" }}>
                Adaptive quiz scoring 778 strings against your game. Surfaces underrated picks most review sites never mention. Includes hybrid setups and an ROI calculator for home stringers.
              </p>
              <div style={{ display: "flex", gap: 12, alignItems: "center", flexWrap: "wrap" }}>
                <button onClick={() => navigate("/quiz")} style={{ background: C.amber, color: "#000", border: "none", padding: "14px 28px", fontFamily: "monospace", fontSize: 11, letterSpacing: 2, fontWeight: 600, cursor: "pointer" }}
                  onMouseEnter={e => e.currentTarget.style.opacity = ".85"} onMouseLeave={e => e.currentTarget.style.opacity = "1"}>
                  FIND MY STRING →
                </button>
                <span style={{ fontSize: 10, color: C.muted, letterSpacing: 1 }}>90 SEC · FREE · NO SIGNUP</span>
              </div>
            </FadeIn>
          </div>
          <FadeIn delay={0.15}>
            <div style={{ border: `1px solid ${C.border}`, background: C.card, padding: 24, position: "relative", overflow: "hidden" }}>
              <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 2, background: `linear-gradient(90deg, ${C.amber}, transparent)` }} />
              <div style={{ fontSize: 9, letterSpacing: 2, color: C.sub, marginBottom: 14 }}>LIVE — UNDERDOG PICK</div>
              {UNDERDOG_STRINGS_LANDING.map((str, i) => (
                <div key={str.name} style={{ opacity: activeUD === i ? 1 : 0, position: activeUD === i ? "relative" : "absolute", transition: "opacity 0.5s ease", top: 0 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 10 }}>
                    <div><Tag color={str.tagColor}>{str.tag}</Tag><div style={{ fontSize: 16, fontWeight: 600, marginTop: 8 }}>{str.name}</div><div style={{ fontSize: 11, color: C.sub, marginTop: 2 }}>{str.brand} · {str.type}</div></div>
                    <div style={{ textAlign: "right" }}><div style={{ fontSize: 22, fontWeight: 600, color: C.amber, fontFamily: "monospace" }}>${str.price}</div><div style={{ fontSize: 9, color: C.sub }}>per set</div></div>
                  </div>
                  <p style={{ fontSize: 11, color: C.sub, lineHeight: 1.7, margin: "0 0 14px", fontFamily: "sans-serif" }}>{str.blurb}</p>
                  <div style={{ display: "flex", gap: 10 }}>
                    {Object.entries(str.stats).map(([k, v]) => (
                      <div key={k} style={{ flex: 1 }}>
                        <div style={{ fontSize: 8, letterSpacing: 1, color: C.sub, marginBottom: 4 }}>{k.slice(0,4).toUpperCase()}</div>
                        <div style={{ height: 2, background: C.muted, borderRadius: 1 }}><div style={{ width: `${v}%`, height: "100%", background: str.tagColor, borderRadius: 1 }} /></div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
              <div style={{ display: "flex", gap: 6, marginTop: 20 }}>
                {UNDERDOG_STRINGS_LANDING.map((_, i) => <div key={i} onClick={() => setActiveUD(i)} style={{ width: i === activeUD ? 20 : 6, height: 2, background: i === activeUD ? C.amber : C.muted, transition: "width .3s", cursor: "pointer" }} />)}
              </div>
            </div>
          </FadeIn>
        </div>
        <FadeIn delay={0.25}>
          <div style={{ display: "grid", gridTemplateColumns: isMobile ? "repeat(2,1fr)" : "repeat(4,1fr)", gap: 1, background: C.border, border: `1px solid ${C.border}`, marginTop: 60 }}>
            {[["778","STRING PROFILES"],["39","UNDERDOG PICKS"],["27","HYBRID PAIRINGS"],["FREE","NO SIGNUP"]].map(([v,l])=>(
              <div key={l} style={{ background: C.card, padding: "20px 16px", textAlign: "center" }}>
                <div style={{ fontSize: 26, fontWeight: 600, color: C.amber, fontFamily: "monospace" }}>{v}</div>
                <div style={{ fontSize: 8, letterSpacing: 2, color: C.sub, marginTop: 6 }}>{l}</div>
              </div>
            ))}
          </div>
        </FadeIn>
      </section>

      {/* How it works */}
      <section style={{ borderTop: `1px solid ${C.border}` }}>
        <div style={secNarrow}>
          <FadeIn><SectionLabel>HOW IT WORKS</SectionLabel>
          <h2 style={{ fontFamily: "'IBM Plex Serif', serif", fontSize: "clamp(22px,4vw,34px)", fontWeight: 300, margin: "0 0 48px", letterSpacing: "-0.5px" }}>A quiz that adapts to <em style={{ color: C.amber }}>your level of play.</em></h2></FadeIn>
          <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "repeat(3,1fr)", gap: 1, background: C.border, marginBottom: 32 }}>
            {[{n:"01",t:"Tell us your game",b:"Level, style, swing speed, budget, arm health. Beginners get 4 questions. Advanced players up to 9.",col:C.amber},{n:"02",t:"Score 778 strings",b:"Every string scored against your exact profile. Budget tier, ERT stiffness, spin potential, arm safety.",col:C.cyan},{n:"03",t:"Get a real recommendation",b:"Top 5 ranked, an underdog value pick, hybrid setups — with reasons for each. Not a generic list.",col:C.violet}].map((s,i)=>(
              <FadeIn key={s.n} delay={i*0.1}><div style={{ background:C.card, padding:"28px 24px", height:"100%", boxSizing:"border-box" }}><div style={{ fontSize:32, fontWeight:300, color:s.col, fontFamily:"monospace", marginBottom:14, opacity:0.6 }}>{s.n}</div><div style={{ fontSize:14, fontWeight:600, marginBottom:8 }}>{s.t}</div><div style={{ fontSize:11, color:C.sub, lineHeight:1.7, fontFamily:"sans-serif" }}>{s.b}</div></div></FadeIn>
            ))}
          </div>
          <FadeIn delay={0.2}>
            <div style={{ border:`1px solid ${C.border}`, background:C.card, padding:"18px 22px" }}>
              <div style={{ fontSize:9, letterSpacing:2, color:C.sub, marginBottom:14 }}>ADAPTIVE QUESTION FLOW</div>
              <div style={{ display:"flex", flexDirection: isMobile ? "column" : "row" }}>
                {[{l:"BEGINNER",q:"4 questions",col:C.green,note:"Budget → Arm → Done"},{l:"INTERMEDIATE",q:"6 questions",col:C.cyan,note:"+ Style, Swing, Freq"},{l:"ADVANCED",q:"Up to 9",col:C.violet,note:"+ Pattern, ERT, Spin"}].map((t,i)=>(
                  <div key={t.l} style={{ flex:1, borderLeft:i===0?"none":`1px solid ${C.border}`, padding:"12px 14px" }}>
                    <Tag color={t.col}>{t.l}</Tag>
                    <div style={{ fontSize:18, fontWeight:600, color:t.col, fontFamily:"monospace", margin:"8px 0 4px" }}>{t.q}</div>
                    <div style={{ fontSize:10, color:C.sub }}>{t.note}</div>
                  </div>
                ))}
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Underdog spotlight */}
      <section style={{ borderTop:`1px solid ${C.border}` }}>
        <div style={sec}>
          <FadeIn><SectionLabel>UNDERDOG SPOTLIGHT</SectionLabel>
          <div style={{ display:"grid", gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr", gap: isMobile ? 16 : 40, marginBottom:36 }}>
            <h2 style={{ fontFamily:"'IBM Plex Serif', serif", fontSize:"clamp(20px,3.5vw,30px)", fontWeight:300, margin:0, letterSpacing:"-0.5px", lineHeight:1.3 }}>What experienced players <em style={{ color:C.amber }}>have figured out.</em></h2>
            <p style={{ fontSize:12, color:C.sub, lineHeight:1.9, margin:0, fontFamily:"sans-serif" }}>Most sites surface the same five brands every time. StringLab runs a separate value-scoring algorithm — performance divided by price — to surface what the community of self-taught stringers and forum regulars already knows.</p>
          </div></FadeIn>
          <div style={{ display:"grid", gridTemplateColumns: isMobile ? "1fr" : "repeat(2,1fr)", gap:1, background:C.border }}>
            {UNDERDOG_STRINGS_LANDING.map((str,i)=>(
              <FadeIn key={str.name} delay={i*0.08}>
                <div style={{ background:C.card, padding:"22px 22px", borderTop:`2px solid ${str.tagColor}33` }}
                  onMouseEnter={e=>e.currentTarget.style.background=C.cardHover} onMouseLeave={e=>e.currentTarget.style.background=C.card}>
                  <div style={{ display:"flex", justifyContent:"space-between", marginBottom:10 }}>
                    <div><Tag color={str.tagColor}>{str.tag}</Tag><div style={{ fontSize:15, fontWeight:600, marginTop:8 }}>{str.name}</div><div style={{ fontSize:10, color:C.sub, marginTop:2 }}>{str.brand} · {str.type}</div></div>
                    <div style={{ textAlign:"right" }}><div style={{ fontSize:20, fontWeight:600, color:C.amber, fontFamily:"monospace" }}>${str.price}</div><div style={{ fontSize:8, color:C.sub, letterSpacing:1 }}>PER SET</div></div>
                  </div>
                  <p style={{ fontSize:11, color:C.sub, lineHeight:1.7, margin:0, fontFamily:"sans-serif" }}>{str.blurb}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ROI teaser */}
      <section style={{ borderTop:`1px solid ${C.border}` }}>
        <div style={secNarrow}>
          <FadeIn>
            <SectionLabel>ROI CALCULATOR</SectionLabel>
            <div style={{ display:"grid", gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr", gap: isMobile ? 28 : 48, alignItems:"center" }}>
              <div>
                <h2 style={{ fontFamily:"'IBM Plex Serif', serif", fontSize:"clamp(20px,3.5vw,30px)", fontWeight:300, margin:"0 0 14px", letterSpacing:"-0.5px", lineHeight:1.3 }}>Is buying a stringer <em style={{ color:C.amber }}>worth it for you?</em></h2>
                <p style={{ fontSize:12, color:C.sub, lineHeight:1.9, fontFamily:"sans-serif", margin:"0 0 22px" }}>The break-even on a home stringer is often under 12 months. The calculator models sets vs reels, machine depreciation, and your exact restring frequency.</p>
                <button onClick={() => navigate("/calculator")} style={{ background:"transparent", color:C.amber, border:`1px solid ${C.amberBorder}`, padding:"12px 22px", fontFamily:"monospace", fontSize:10, letterSpacing:2, cursor:"pointer" }}
                  onMouseEnter={e=>e.currentTarget.style.background=C.amberDim} onMouseLeave={e=>e.currentTarget.style.background="transparent"}>
                  OPEN CALCULATOR →
                </button>
              </div>
              <div style={{ border:`1px solid ${C.border}`, background:C.card, padding:22 }}>
                <div style={{ fontSize:9, letterSpacing:2, color:C.sub, marginBottom:18 }}>QUICK ESTIMATE</div>
                {[["RESTRINGS / YEAR",roiRestrings,4,52,setRoiRestrings],["SHOP COST / RESTRING",roiShop,12,50,setRoiShop]].map(([l,v,mn,mx,fn])=>(
                  <div key={l} style={{ marginBottom:16 }}>
                    <div style={{ display:"flex", justifyContent:"space-between", marginBottom:6 }}>
                      <span style={{ fontSize:10, color:C.sub }}>{l}</span>
                      <span style={{ fontSize:13, color:C.amber, fontFamily:"monospace", fontWeight:600 }}>{l.includes("COST") ? `$${v}` : v}</span>
                    </div>
                    <input type="range" min={mn} max={mx} value={v} onChange={e=>fn(Number(e.target.value))} style={{ width:"100%", accentColor:C.amber, cursor:"pointer" }} />
                  </div>
                ))}
                <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:1, background:C.border }}>
                  <div style={{ background:`${C.rose}11`, padding:"10px 12px" }}><div style={{ fontSize:8, letterSpacing:1, color:C.sub, marginBottom:3 }}>SHOP / YEAR</div><div style={{ fontSize:17, fontWeight:600, color:C.rose, fontFamily:"monospace" }}>${Math.round(annualShop).toLocaleString()}</div></div>
                  <div style={{ background:`${C.green}11`, padding:"10px 12px" }}><div style={{ fontSize:8, letterSpacing:1, color:C.sub, marginBottom:3 }}>EST. SAVINGS</div><div style={{ fontSize:17, fontWeight:600, color:savings>0?C.green:C.rose, fontFamily:"monospace" }}>{savings>0?`+$${savings.toLocaleString()}`:`-$${Math.abs(savings).toLocaleString()}`}</div></div>
                </div>
                <div style={{ fontSize:9, color:C.muted, marginTop:8, textAlign:"center" }}>Crank machine ($280) + $8/set strings</div>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Social proof */}
      <section style={{ borderTop:`1px solid ${C.border}` }}>
        <div style={sec}>
          <FadeIn><SectionLabel>FROM THE COMMUNITY</SectionLabel>
          <h2 style={{ fontFamily:"'IBM Plex Serif', serif", fontSize:"clamp(20px,3.5vw,30px)", fontWeight:300, margin:"0 0 36px" }}>Players finding their string.</h2></FadeIn>
          <div style={{ display:"grid", gridTemplateColumns: isMobile ? "1fr" : "repeat(3,1fr)", gap:1, background:C.border }}>
            {[
              {q:"Finally found a string that doesn't wreck my arm. The arm filter actually works.",h:"r/tennis",l:"Intermediate"},
              {q:"Recommended Kirschbaum Max Power. Never heard of it. Better than the Solinco I was paying double for.",h:"r/tennis",l:"Advanced"},
              {q:"The ROI calculator convinced me to buy a stringer. Break-even in 11 months.",h:"r/tennis",l:"Club player"},
              {q:"Gosen OG Sheep Micro for $6 a set. I've been paying $16 for three years.",h:"r/tennis",l:"Beginner"},
              {q:"Hybrid section is the only place I've seen this explained clearly for non-tour players.",h:"r/tennis",l:"4.5 player"},
              {q:"The branching questions are smart. Didn't ask me about string pattern when I said beginner.",h:"r/tennis",l:"Beginner"},
            ].map((p,i)=>(
              <FadeIn key={i} delay={i*0.07}>
                <div style={{ background:C.card, padding:"20px 20px", height:"100%", boxSizing:"border-box" }}>
                  <div style={{ fontSize:24, color:C.amber, fontFamily:"serif", lineHeight:1, marginBottom:8, opacity:0.4 }}>"</div>
                  <p style={{ fontSize:12, color:C.text, lineHeight:1.75, margin:"0 0 14px", fontFamily:"sans-serif" }}>{p.q}</p>
                  <div style={{ display:"flex", justifyContent:"space-between" }}>
                    <span style={{ fontSize:9, color:C.sub, letterSpacing:1 }}>{p.h}</span>
                    <Tag color={C.muted.replace("#333","#555")}>{p.l}</Tag>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* String log CTA */}
      <section style={{ borderTop:`1px solid ${C.border}` }}>
        <div style={secNarrow}>
          <FadeIn>
            <div style={{ border:`1px solid ${C.amberBorder}`, background:C.amberDim, padding:"44px 40px", position:"relative", overflow:"hidden" }}>
              <div style={{ position:"absolute", top:0, left:0, right:0, height:2, background:`linear-gradient(90deg, ${C.amber}, transparent)` }} />
              <div style={{ display:"grid", gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr", gap: isMobile ? 24 : 40, alignItems:"start" }}>
                <div>
                  <SectionLabel>STRING LOG</SectionLabel>
                  <h2 style={{ fontFamily:"'IBM Plex Serif', serif", fontSize:"clamp(20px,3vw,26px)", fontWeight:300, margin:"0 0 12px", letterSpacing:"-0.5px", lineHeight:1.3 }}>Remember every string <em style={{ color:C.amber }}>you've ever played.</em></h2>
                  <p style={{ fontSize:12, color:C.sub, lineHeight:1.8, fontFamily:"sans-serif", margin:"0 0 22px" }}>Track every restring — tension, racquet, how long it lasted, how it felt after two weeks. Build your personal string database over time.</p>
                  {["Log tension, racquet, and dates for every restring","Rate feel, arm comfort, spin, and durability","Optionally share anonymised data to improve recommendations"].map((t,i)=>(
                    <div key={i} style={{ display:"flex", gap:10, alignItems:"flex-start", marginBottom:8 }}>
                      <span style={{ color:[C.amber,C.green,C.violet][i], fontSize:10, marginTop:2 }}>◆</span>
                      <span style={{ fontSize:11, color:C.sub, fontFamily:"sans-serif", lineHeight:1.6 }}>{t}</span>
                    </div>
                  ))}
                  <div style={{ marginTop:22 }}>
                    {!submitted ? (
                      <div>
                        <div style={{ display:"flex", maxWidth:360, marginBottom:8 }}>
                          <input type="email" placeholder="your@email.com" value={email} onChange={e=>setEmail(e.target.value)}
                            style={{ flex:1, background:C.bg, border:`1px solid ${C.borderHover}`, borderRight:"none", padding:"12px 16px", fontFamily:"monospace", fontSize:12, color:C.text, outline:"none" }}
                            onKeyDown={e=>e.key==="Enter"&&email&&setSubmitted(true)} />
                          <button onClick={()=>email&&setSubmitted(true)} style={{ background:C.amber, color:"#000", border:"none", padding:"12px 18px", fontFamily:"monospace", fontSize:10, letterSpacing:2, fontWeight:600, cursor:"pointer", whiteSpace:"nowrap" }}>START LOG</button>
                        </div>
                        <div style={{ fontSize:10, color:C.muted }}>Free. Your data stays yours.</div>
                      </div>
                    ) : (
                      <div style={{ fontSize:13, color:C.green, fontFamily:"monospace" }}>✓ You're in. Check your email to set up your log.</div>
                    )}
                  </div>
                </div>
                {/* Preview card */}
                <div style={{ border:`1px solid ${C.border}`, background:C.card }}>
                  <div style={{ padding:"10px 16px", borderBottom:`1px solid ${C.border}`, fontSize:9, letterSpacing:2, color:C.sub }}>EXAMPLE ENTRY</div>
                  <div style={{ padding:"16px" }}>
                    <div style={{ display:"flex", justifyContent:"space-between", marginBottom:10 }}>
                      <div><div style={{ fontSize:13, fontWeight:600, marginBottom:2 }}>Gosen OG Sheep Micro</div><div style={{ fontSize:10, color:C.sub }}>Wilson Pro Staff · 52 lbs</div></div>
                      <Tag color={C.green}>47d & COUNTING</Tag>
                    </div>
                    {[["Feel on day 1",5,C.amber],["Arm comfort",5,C.green],["Durability",3,C.cyan]].map(([l,v,col])=>(
                      <div key={l} style={{ display:"flex", alignItems:"center", gap:10, marginBottom:8 }}>
                        <span style={{ fontSize:9, color:C.muted, minWidth:90 }}>{l}</span>
                        <div style={{ flex:1, height:2, background:C.muted, borderRadius:1 }}><div style={{ width:`${(v/5)*100}%`, height:"100%", background:col, borderRadius:1 }} /></div>
                        <span style={{ fontSize:9, color:C.sub, fontFamily:"monospace" }}>{v}</span>
                      </div>
                    ))}
                    <div style={{ fontSize:10, color:C.sub, fontFamily:"sans-serif", lineHeight:1.6, borderTop:`1px solid ${C.border}`, paddingTop:10, marginTop:8, fontStyle:"italic" }}>"Softer than expected. No arm issues. Might try 50 lbs next time."</div>
                    <div style={{ display:"flex", gap:6, marginTop:10 }}>
                      <Tag color={C.green}>WOULD RESTRING</Tag>
                      <Tag color={C.violet}>COMMUNITY</Tag>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ borderTop:`1px solid ${C.border}` }}>
        <div style={{ maxWidth:900, margin:"0 auto", padding:"28px 18px", display:"flex", justifyContent:"space-between", alignItems:"center", flexWrap:"wrap", gap:16 }}>
          <div style={{ display:"flex", alignItems:"center", gap:8 }}>
            <div style={{ width:18, height:18, border:`1px solid ${C.amber}`, display:"flex", alignItems:"center", justifyContent:"center", transform:"rotate(45deg)" }}>
              <span style={{ transform:"rotate(-45deg)", fontSize:8, color:C.amber }}>✦</span>
            </div>
            <span style={{ fontSize:10, letterSpacing:3, color:C.sub }}>STRINGLAB</span>
          </div>
          <div style={{ display:"flex", gap:20 }}>
            {[["String Finder","/quiz"],["ROI Calculator","/calculator"],["My Log","/log"]].map(([l,p])=>(
              <button key={p} onClick={()=>navigate(p)} style={{ background:"none", border:"none", fontSize:10, color:C.muted, cursor:"pointer", letterSpacing:1, fontFamily:"monospace" }}>{l}</button>
            ))}
          </div>
          <div style={{ fontSize:9, color:C.muted, letterSpacing:1 }}>© 2026 STRINGLAB · AFFILIATE DISCLOSURE</div>
        </div>
      </footer>
    </div>
  );
}

// ─── APP SHELL ────────────────────────────────────────────────────────────────
export default function StringLabApp() {
  const [route, navigate] = useRoute();
  return (
    <div style={{ background: C.bg, minHeight: "100vh", fontFamily: "'IBM Plex Mono','Courier New',monospace", color: C.text }}>
      <link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@300;400;500;600&family=IBM+Plex+Serif:ital,wght@0,300;0,400;1,300&display=swap" rel="stylesheet" />
      <div style={{ position: "fixed", inset: 0, backgroundImage: `linear-gradient(${C.border} 1px,transparent 1px),linear-gradient(90deg,${C.border} 1px,transparent 1px)`, backgroundSize: "44px 44px", opacity: .3, pointerEvents: "none", zIndex: 0 }} />
      <div style={{ position: "relative", zIndex: 1 }}>
        <Nav route={route} navigate={navigate} />
        {route === "/" && <LandingScreen navigate={navigate} />}
        {route === "/quiz" && <QuizScreen navigate={navigate} />}
        {route === "/calculator" && <ROIScreen />}
        {route === "/log" && <LogScreen navigate={navigate} />}
        {!(["/","/quiz","/calculator","/log"].includes(route)) && (
          <div style={{ maxWidth: 720, margin: "0 auto", padding: "120px 24px", textAlign: "center" }}>
            <div style={{ fontSize: 10, letterSpacing: 3, color: C.amber, marginBottom: 16 }}>// 404</div>
            <h1 style={{ fontWeight: 300, marginBottom: 24 }}>Page not found.</h1>
            <button onClick={() => navigate("/")} style={{ background: C.amber, color: "#000", border: "none", padding: "12px 24px", fontFamily: "monospace", fontSize: 11, letterSpacing: 2, cursor: "pointer" }}>← HOME</button>
          </div>
        )}
      </div>
    </div>
  );
}
