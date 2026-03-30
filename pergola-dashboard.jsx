import { useState, useMemo } from "react";
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, AreaChart, Area, Legend } from "recharts";

const DATA = {"ga_monthly":[{"month":"2022-04","clicks":1239,"impressions":56282,"cost":1192.69,"conversions":0,"conv_value":0.0,"ctr":2.2,"cpc":0.96},{"month":"2022-05","clicks":2756,"impressions":32153,"cost":3648.65,"conversions":0,"conv_value":17.0,"ctr":8.57,"cpc":1.32},{"month":"2022-06","clicks":2530,"impressions":45213,"cost":3833.97,"conversions":0,"conv_value":72.0,"ctr":5.6,"cpc":1.52},{"month":"2022-07","clicks":4809,"impressions":55099,"cost":4225.76,"conversions":0,"conv_value":125.33,"ctr":8.73,"cpc":0.88},{"month":"2022-08","clicks":3711,"impressions":53872,"cost":3948.32,"conversions":0,"conv_value":108.67,"ctr":6.89,"cpc":1.06},{"month":"2022-09","clicks":4399,"impressions":87362,"cost":6010.07,"conversions":0,"conv_value":122.09,"ctr":5.04,"cpc":1.37},{"month":"2022-10","clicks":3653,"impressions":71881,"cost":4949.76,"conversions":0,"conv_value":106.19,"ctr":5.08,"cpc":1.35},{"month":"2022-11","clicks":2605,"impressions":45340,"cost":3635.8,"conversions":0,"conv_value":88.73,"ctr":5.75,"cpc":1.4},{"month":"2022-12","clicks":2432,"impressions":47945,"cost":3629.0,"conversions":0,"conv_value":67.0,"ctr":5.07,"cpc":1.49},{"month":"2023-01","clicks":2985,"impressions":59740,"cost":3641.67,"conversions":0,"conv_value":72.0,"ctr":5.0,"cpc":1.22},{"month":"2023-02","clicks":3063,"impressions":48884,"cost":3614.49,"conversions":0,"conv_value":100.0,"ctr":6.27,"cpc":1.18},{"month":"2023-04","clicks":9560,"impressions":183640,"cost":5663.5,"conversions":2,"conv_value":248.51,"ctr":5.21,"cpc":0.59},{"month":"2023-05","clicks":28426,"impressions":537320,"cost":10124.03,"conversions":4,"conv_value":593.67,"ctr":5.29,"cpc":0.36},{"month":"2023-06","clicks":71344,"impressions":1686747,"cost":4575.09,"conversions":0,"conv_value":635.2,"ctr":4.23,"cpc":0.06},{"month":"2023-07","clicks":40595,"impressions":1109343,"cost":5015.31,"conversions":5,"conv_value":720.98,"ctr":3.66,"cpc":0.12},{"month":"2023-08","clicks":33882,"impressions":1008918,"cost":6517.39,"conversions":1,"conv_value":720.03,"ctr":3.36,"cpc":0.19},{"month":"2023-09","clicks":51981,"impressions":2067858,"cost":7491.76,"conversions":2,"conv_value":684.25,"ctr":2.51,"cpc":0.14},{"month":"2023-10","clicks":103108,"impressions":2496714,"cost":6536.19,"conversions":4,"conv_value":924.16,"ctr":4.13,"cpc":0.06},{"month":"2023-11","clicks":93862,"impressions":2284933,"cost":7388.81,"conversions":5,"conv_value":855.88,"ctr":4.11,"cpc":0.08},{"month":"2023-12","clicks":15108,"impressions":335221,"cost":3037.87,"conversions":2,"conv_value":211.33,"ctr":4.51,"cpc":0.2},{"month":"2024-01","clicks":2306,"impressions":62214,"cost":2127.93,"conversions":0,"conv_value":84.0,"ctr":3.71,"cpc":0.92},{"month":"2024-02","clicks":2538,"impressions":60788,"cost":2128.09,"conversions":0,"conv_value":137.0,"ctr":4.18,"cpc":0.84},{"month":"2024-04","clicks":3382,"impressions":21567,"cost":1788.61,"conversions":0,"conv_value":207.0,"ctr":15.68,"cpc":0.53},{"month":"2024-05","clicks":4385,"impressions":29845,"cost":3040.06,"conversions":0,"conv_value":369.92,"ctr":14.69,"cpc":0.69},{"month":"2024-06","clicks":3918,"impressions":39643,"cost":3040.02,"conversions":0,"conv_value":284.1,"ctr":9.88,"cpc":0.78},{"month":"2024-07","clicks":3521,"impressions":29063,"cost":2823.25,"conversions":0,"conv_value":126.98,"ctr":12.12,"cpc":0.8},{"month":"2024-08","clicks":2365,"impressions":18715,"cost":1519.71,"conversions":0,"conv_value":161.5,"ctr":12.64,"cpc":0.64},{"month":"2024-09","clicks":2382,"impressions":22452,"cost":1520.11,"conversions":0,"conv_value":196.01,"ctr":10.61,"cpc":0.64},{"month":"2024-10","clicks":3508,"impressions":54816,"cost":4671.22,"conversions":0,"conv_value":161.99,"ctr":6.4,"cpc":1.33},{"month":"2024-11","clicks":3717,"impressions":39040,"cost":5781.75,"conversions":0,"conv_value":187.0,"ctr":9.52,"cpc":1.56},{"month":"2024-12","clicks":2538,"impressions":22335,"cost":3882.94,"conversions":0,"conv_value":153.0,"ctr":11.36,"cpc":1.53},{"month":"2025-01","clicks":2149,"impressions":14084,"cost":1520.24,"conversions":0,"conv_value":134.0,"ctr":15.26,"cpc":0.71},{"month":"2025-02","clicks":2432,"impressions":13552,"cost":1520.64,"conversions":0,"conv_value":169.0,"ctr":17.95,"cpc":0.63},{"month":"2025-04","clicks":5829,"impressions":29535,"cost":1520.3,"conversions":0,"conv_value":1348.0,"ctr":19.74,"cpc":0.26},{"month":"2025-05","clicks":6922,"impressions":58584,"cost":1782.93,"conversions":0,"conv_value":279.0,"ctr":11.82,"cpc":0.26},{"month":"2025-06","clicks":7792,"impressions":225607,"cost":2232.01,"conversions":0,"conv_value":60.0,"ctr":3.45,"cpc":0.29},{"month":"2025-07","clicks":3801,"impressions":68181,"cost":1956.75,"conversions":0,"conv_value":139.0,"ctr":5.57,"cpc":0.51},{"month":"2025-08","clicks":4338,"impressions":118632,"cost":2101.33,"conversions":1,"conv_value":145.0,"ctr":3.66,"cpc":0.48},{"month":"2025-09","clicks":4631,"impressions":58647,"cost":5110.27,"conversions":0,"conv_value":517.0,"ctr":7.9,"cpc":1.1},{"month":"2025-10","clicks":7084,"impressions":59868,"cost":5086.32,"conversions":0,"conv_value":414.09,"ctr":11.83,"cpc":0.72},{"month":"2025-11","clicks":4940,"impressions":59090,"cost":4940.08,"conversions":0,"conv_value":285.92,"ctr":8.36,"cpc":1.0},{"month":"2025-12","clicks":4047,"impressions":51235,"cost":4905.92,"conversions":2,"conv_value":248.0,"ctr":7.9,"cpc":1.21},{"month":"2026-01","clicks":5162,"impressions":58429,"cost":4923.41,"conversions":1,"conv_value":260.0,"ctr":8.83,"cpc":0.95},{"month":"2026-02","clicks":6275,"impressions":80701,"cost":4946.3,"conversions":2,"conv_value":204.0,"ctr":7.78,"cpc":0.79}],
"ga_campaigns":[{"name":"Cover Your Pergola","clicks":105964,"impressions":1250826,"cost":87945.24,"conversions":0,"status":"Pausada","type":"Pesquisa"},{"name":"Performance Max 2","clicks":384838,"impressions":10436496,"cost":17754.71,"conversions":17,"status":"Pausada","type":"Performance Max"},{"name":"CYP Performance Max","clicks":31787,"impressions":654737,"cost":11501.38,"conversions":6,"status":"Pausada","type":"Performance Max"},{"name":"AW - CYP Pmax Max Conv Val","clicks":4993,"impressions":126868,"cost":7228.8,"conversions":4,"status":"Ativada","type":"Performance Max"},{"name":"AW - PMax - Patio Covers","clicks":5524,"impressions":128553,"cost":6697.77,"conversions":2,"status":"Ativada","type":"Performance Max"},{"name":"AW - Branded - Exact & Phrase","clicks":13448,"impressions":36646,"cost":6313.58,"conversions":0,"status":"Ativada","type":"Pesquisa"},{"name":"AW - Feeder Exact & Phrase","clicks":3432,"impressions":39744,"cost":5684.33,"conversions":0,"status":"Ativada","type":"Pesquisa"},{"name":"Houston Campaign","clicks":1428,"impressions":30606,"cost":4249.94,"conversions":0,"status":"Pausada","type":"Pesquisa"},{"name":"Roof Riser Shopping","clicks":1339,"impressions":241581,"cost":4096.52,"conversions":0,"status":"Pausada","type":"Compras"},{"name":"North East CYP","clicks":4113,"impressions":42170,"cost":3530.63,"conversions":0,"status":"Pausada","type":"Pesquisa"}],
"ga_conversions":[{"type":"CYP Submit lead form","value":10995.5,"count":27},{"type":"Jump Flow Form","value":857,"count":4},{"type":"Calls from ads","value":780,"count":0},{"type":"Patio Cover Form","value":673,"count":0},{"type":"Purchase","value":287,"count":0},{"type":"Quote - Schedule Call","value":148,"count":1},{"type":"Newsletter signup","value":55,"count":3},{"type":"Outdoor - Schedule Call","value":7,"count":0},{"type":"Email Click","value":0,"count":1}],
"ga_search_terms":[{"term":"replacement canopy and sides","clicks":63,"impressions":99,"ctr":63.64,"cost":207.39},{"term":"polycarbonate roof panels","clicks":56,"impressions":503,"ctr":11.13,"cost":55.37},{"term":"cover your patio","clicks":16,"impressions":48,"ctr":33.33,"cost":26.46},{"term":"pergola near me","clicks":15,"impressions":131,"ctr":11.45,"cost":30.11},{"term":"polycarbonate panels","clicks":15,"impressions":77,"ctr":19.48,"cost":33.74},{"term":"summer veranda canopy","clicks":14,"impressions":21,"ctr":66.67,"cost":47.71},{"term":"pergola cover com","clicks":12,"impressions":24,"ctr":50.0,"cost":14.85},{"term":"pergola miami","clicks":12,"impressions":390,"ctr":3.08,"cost":60.77},{"term":"pergola roof ideas","clicks":10,"impressions":111,"ctr":9.01,"cost":7.63},{"term":"pergolas near me","clicks":10,"impressions":95,"ctr":10.53,"cost":15.48},{"term":"hardtop gazebo clearance","clicks":9,"impressions":19,"ctr":47.37,"cost":18.49},{"term":"roofing polycarbonate sheets","clicks":9,"impressions":16,"ctr":56.25,"cost":7.46},{"term":"louvre awnings south africa","clicks":8,"impressions":22,"ctr":36.36,"cost":26.34},{"term":"coveryourpergola com","clicks":7,"impressions":10,"ctr":70.0,"cost":10.5},{"term":"polycarbonate roof","clicks":7,"impressions":73,"ctr":9.59,"cost":9.31}],
"ga_landing_pages":[{"url":"www.coveryourpergola.com","clicks":516377,"impressions":13023163,"cost":115409.47},{"url":"coveryourpergola.com/pergola-covers/","clicks":18529,"impressions":201071,"cost":17380.8},{"url":"coveryourpergola.com/patio-covers","clicks":8440,"impressions":200287,"cost":6155.55},{"url":"coveryourpergola.com/","clicks":7108,"impressions":21825,"cost":3393.83},{"url":"coveryourpergola.com (root)","clicks":6644,"impressions":134158,"cost":9642.61},{"url":"coveryourpergola.com/apollo-system","clicks":5233,"impressions":250809,"cost":656.31},{"url":"www.coveryourpergola.com/greenhouse-panels","clicks":4621,"impressions":385967,"cost":214.64},{"url":"www.coveryourpergola.com/hercules-system","clicks":3566,"impressions":225844,"cost":1810.45}],
"ma_campaigns":[{"name":"KNB - National_2 - 8/26","results":471,"cost_per_result":20.52,"spend":9666.64,"impressions":472818,"reach":195871,"cpm":20.44,"link_clicks":8169},{"name":"Dallas - Builds","results":139,"cost_per_result":54.73,"spend":7607.61,"impressions":320316,"reach":135565,"cpm":23.75,"link_clicks":4337},{"name":"Houston - Install & Materials","results":183,"cost_per_result":40.43,"spend":7398.45,"impressions":302375,"reach":106616,"cpm":24.47,"link_clicks":4190},{"name":"Miami - Materials & Installs","results":179,"cost_per_result":36.67,"spend":6563.9,"impressions":238709,"reach":86321,"cpm":27.5,"link_clicks":4154},{"name":"Colorado - Builds","results":81,"cost_per_result":64.14,"spend":5195.21,"impressions":221423,"reach":62137,"cpm":23.46,"link_clicks":3097},{"name":"CA - Materials Only","results":203,"cost_per_result":24.67,"spend":5008.17,"impressions":281251,"reach":130905,"cpm":17.81,"link_clicks":4934},{"name":"CTX - Install & Materials","results":53,"cost_per_result":94.18,"spend":4991.68,"impressions":175678,"reach":60530,"cpm":28.41,"link_clicks":2285},{"name":"CTX - Builds","results":78,"cost_per_result":60.11,"spend":4688.58,"impressions":205188,"reach":105582,"cpm":22.85,"link_clicks":3226},{"name":"Dallas - Materials & Installs","results":86,"cost_per_result":39.97,"spend":3437.2,"impressions":146680,"reach":58064,"cpm":23.43,"link_clicks":2199},{"name":"OKC - Installs & Materials","results":61,"cost_per_result":47.21,"spend":2880.04,"impressions":122250,"reach":40919,"cpm":23.56,"link_clicks":2071},{"name":"Carolinas - Materials Only","results":91,"cost_per_result":26.47,"spend":2408.42,"impressions":98455,"reach":36897,"cpm":24.46,"link_clicks":2026},{"name":"Kansas City - Materials & Installs","results":56,"cost_per_result":36.81,"spend":2061.49,"impressions":109494,"reach":42491,"cpm":18.83,"link_clicks":1596},{"name":"Georgia - Materials Only","results":68,"cost_per_result":28.44,"spend":1934.01,"impressions":79162,"reach":34623,"cpm":24.43,"link_clicks":1498},{"name":"KNB - Caribbean","results":74,"cost_per_result":19.61,"spend":1451.33,"impressions":332477,"reach":112244,"cpm":4.37,"link_clicks":6586}],
"ma_creatives":[{"name":"AD 1 (Broad)","results":316,"cost_per_result":19.57,"spend":6184.55,"impressions":324182,"link_clicks":5369},{"name":"AD 1 (Pergola)","results":155,"cost_per_result":22.47,"spend":3482.09,"impressions":148636,"link_clicks":2798},{"name":"ASMR Install Montage (CA)","results":100,"cost_per_result":25.66,"spend":2565.56,"impressions":168572,"link_clicks":2623},{"name":"AD 1 (Caribbean)","results":74,"cost_per_result":19.61,"spend":1451.33,"impressions":332477,"link_clicks":6586},{"name":"AD 1 (Advantage+)","results":63,"cost_per_result":41.3,"spend":2601.86,"impressions":109998,"link_clicks":1458},{"name":"AD 1 (Pergola Set)","results":61,"cost_per_result":33.27,"spend":2029.51,"impressions":78046,"link_clicks":1124},{"name":"AD 1 (Miami Deck)","results":59,"cost_per_result":32.22,"spend":1901.02,"impressions":70170,"link_clicks":993},{"name":"Install Montage IG (Dallas)","results":53,"cost_per_result":55.84,"spend":2959.75,"impressions":144350,"link_clicks":1967},{"name":"Standing Seams Chad (CA)","results":37,"cost_per_result":19.19,"spend":709.99,"impressions":29933,"link_clicks":766},{"name":"KC Video","results":36,"cost_per_result":33.19,"spend":1194.86,"impressions":70152,"link_clicks":942}],
"totals":{"ga_all_time":{"cost":173550.32,"clicks":582010,"impressions":13611088,"conversions":31,"conv_value":12744.53},"ga_recent":{"cost":14775.63,"clicks":15484,"impressions":190365,"conversions":5},"ma":{"spend":72704.16,"results":99612,"impressions":3643478,"reach":1391943,"clicks":55663,"leads":1991,"lead_spend":70730.49,"cost_per_lead":35.53}}};

const COLORS = {
  bg: "#0B0E14",
  card: "#131820",
  cardHover: "#1A2030",
  border: "#1E2738",
  text: "#E8ECF1",
  textMuted: "#7B8BA3",
  textDim: "#4A5568",
  google: "#4285F4",
  googleLight: "#6AA5FF",
  googleDark: "#2B5DB6",
  meta: "#E1306C",
  metaLight: "#FF6B9D",
  metaDark: "#B8184F",
  accent1: "#00D4AA",
  accent2: "#FFB547",
  accent3: "#A78BFA",
  accent4: "#F472B6",
  accent5: "#38BDF8",
  positive: "#10B981",
  negative: "#EF4444",
  chart: ["#4285F4","#E1306C","#00D4AA","#FFB547","#A78BFA","#F472B6","#38BDF8","#FB923C"]
};

const fmt = (n, type = "number") => {
  if (n == null || isNaN(n)) return "–";
  if (type === "currency") return "$" + Number(n).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  if (type === "compact") {
    if (n >= 1000000) return (n / 1000000).toFixed(1) + "M";
    if (n >= 1000) return (n / 1000).toFixed(1) + "K";
    return n.toFixed(0);
  }
  if (type === "percent") return n.toFixed(2) + "%";
  return Number(n).toLocaleString("en-US");
};

const monthLabel = (m) => {
  const [y, mo] = m.split("-");
  const months = ["","Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
  return `${months[parseInt(mo)]} ${y.slice(2)}`;
};

const KPICard = ({ label, value, subtitle, icon, color = COLORS.google }) => (
  <div style={{ background: COLORS.card, border: `1px solid ${COLORS.border}`, borderRadius: 16, padding: "20px 24px", position: "relative", overflow: "hidden", minWidth: 0 }}>
    <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 3, background: `linear-gradient(90deg, ${color}, transparent)` }} />
    <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
      <span style={{ fontSize: 18, opacity: 0.7 }}>{icon}</span>
      <span style={{ fontSize: 12, fontWeight: 600, color: COLORS.textMuted, textTransform: "uppercase", letterSpacing: "0.08em" }}>{label}</span>
    </div>
    <div style={{ fontSize: 28, fontWeight: 700, color: COLORS.text, fontFamily: "'DM Sans', sans-serif", lineHeight: 1.1 }}>{value}</div>
    {subtitle && <div style={{ fontSize: 12, color: COLORS.textMuted, marginTop: 6 }}>{subtitle}</div>}
  </div>
);

const SectionTitle = ({ children, badge }) => (
  <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 20, marginTop: 36 }}>
    <h2 style={{ fontSize: 20, fontWeight: 700, color: COLORS.text, margin: 0, fontFamily: "'DM Sans', sans-serif" }}>{children}</h2>
    {badge && <span style={{ fontSize: 11, fontWeight: 600, padding: "3px 10px", borderRadius: 20, background: badge.bg, color: badge.color, letterSpacing: "0.05em" }}>{badge.text}</span>}
  </div>
);

const TabBtn = ({ active, onClick, children, color }) => (
  <button onClick={onClick} style={{ padding: "8px 18px", borderRadius: 10, border: active ? `1px solid ${color}` : `1px solid ${COLORS.border}`, background: active ? color + "18" : "transparent", color: active ? color : COLORS.textMuted, fontSize: 13, fontWeight: 600, cursor: "pointer", transition: "all 0.2s", fontFamily: "'DM Sans', sans-serif" }}>
    {children}
  </button>
);

const ChartCard = ({ title, children, height = 320 }) => (
  <div style={{ background: COLORS.card, border: `1px solid ${COLORS.border}`, borderRadius: 16, padding: 24, marginBottom: 20 }}>
    {title && <div style={{ fontSize: 14, fontWeight: 700, color: COLORS.text, marginBottom: 16, fontFamily: "'DM Sans', sans-serif" }}>{title}</div>}
    <div style={{ height }}>{children}</div>
  </div>
);

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div style={{ background: "#1A2030", border: `1px solid ${COLORS.border}`, borderRadius: 10, padding: "12px 16px", boxShadow: "0 8px 32px rgba(0,0,0,0.5)" }}>
      <div style={{ fontSize: 12, fontWeight: 600, color: COLORS.textMuted, marginBottom: 6 }}>{label}</div>
      {payload.map((p, i) => (
        <div key={i} style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 13, color: COLORS.text, marginBottom: 2 }}>
          <div style={{ width: 8, height: 8, borderRadius: "50%", background: p.color }} />
          <span style={{ color: COLORS.textMuted }}>{p.name}:</span>
          <span style={{ fontWeight: 600 }}>{typeof p.value === "number" ? (p.name.includes("$") || p.name.includes("Cost") || p.name.includes("Spend") || p.name.includes("CPC") ? fmt(p.value, "currency") : fmt(p.value)) : p.value}</span>
        </div>
      ))}
    </div>
  );
};

const TableRow = ({ cells, isHeader, highlight }) => (
  <div style={{ display: "grid", gridTemplateColumns: cells.map(c => c.width || "1fr").join(" "), gap: 8, padding: "10px 16px", borderBottom: `1px solid ${COLORS.border}`, background: isHeader ? COLORS.border + "40" : highlight ? COLORS.cardHover : "transparent", borderRadius: isHeader ? 8 : 0 }}>
    {cells.map((c, i) => (
      <div key={i} style={{ fontSize: isHeader ? 11 : 13, fontWeight: isHeader ? 700 : 400, color: isHeader ? COLORS.textMuted : (c.color || COLORS.text), textTransform: isHeader ? "uppercase" : "none", letterSpacing: isHeader ? "0.06em" : 0, textAlign: c.align || "left", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", fontFamily: "'DM Sans', sans-serif" }}>
        {c.value}
      </div>
    ))}
  </div>
);

export default function PergolaDashboard() {
  const [activeTab, setActiveTab] = useState("overview");
  const [gaTimeRange, setGaTimeRange] = useState("12m");
  const [maSort, setMaSort] = useState("spend");

  const filteredGaMonthly = useMemo(() => {
    const d = DATA.ga_monthly;
    if (gaTimeRange === "6m") return d.slice(-6);
    if (gaTimeRange === "12m") return d.slice(-12);
    if (gaTimeRange === "24m") return d.slice(-24);
    return d;
  }, [gaTimeRange]);

  const gaChartData = filteredGaMonthly.map(m => ({ ...m, name: monthLabel(m.month) }));

  const sortedMaCampaigns = useMemo(() => {
    return [...DATA.ma_campaigns].sort((a, b) => b[maSort] - a[maSort]);
  }, [maSort]);

  const gaCostByType = useMemo(() => {
    const types = {};
    DATA.ga_campaigns.forEach(c => {
      const t = c.type === "Pesquisa" ? "Search" : c.type === "Compras" ? "Shopping" : c.type === "Display" ? "Display" : c.type;
      types[t] = (types[t] || 0) + c.cost;
    });
    return Object.entries(types).map(([name, value]) => ({ name, value: Math.round(value) }));
  }, []);

  const conversionData = DATA.ga_conversions.filter(c => c.value > 0).map(c => ({
    name: c.type.length > 25 ? c.type.slice(0, 22) + "..." : c.type,
    value: c.value,
    count: c.count
  }));

  const totalSpend = DATA.totals.ga_recent.cost + DATA.totals.ma.lead_spend;
  const totalLeads = DATA.totals.ga_recent.conversions + DATA.totals.ma.leads;

  const tabs = [
    { id: "overview", label: "Overview", icon: "◉" },
    { id: "google", label: "Google Ads", icon: "◆" },
    { id: "meta", label: "Meta Ads", icon: "◈" },
    { id: "search", label: "Search Terms", icon: "◇" },
  ];

  return (
    <div style={{ minHeight: "100vh", background: COLORS.bg, color: COLORS.text, fontFamily: "'DM Sans', -apple-system, sans-serif", padding: 0 }}>
      <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet" />

      {/* Header */}
      <div style={{ background: `linear-gradient(135deg, ${COLORS.card} 0%, #0F1520 100%)`, borderBottom: `1px solid ${COLORS.border}`, padding: "28px 32px 20px", position: "sticky", top: 0, zIndex: 100, backdropFilter: "blur(20px)" }}>
        <div style={{ maxWidth: 1400, margin: "0 auto" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 16 }}>
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <div style={{ width: 40, height: 40, borderRadius: 12, background: `linear-gradient(135deg, ${COLORS.google}, ${COLORS.meta})`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, fontWeight: 800, color: "#fff" }}>P</div>
                <div>
                  <h1 style={{ margin: 0, fontSize: 22, fontWeight: 800, letterSpacing: "-0.02em" }}>Pergola</h1>
                  <div style={{ fontSize: 12, color: COLORS.textMuted, marginTop: 2 }}>Marketing Performance Dashboard</div>
                </div>
              </div>
            </div>
            <div style={{ display: "flex", gap: 4, background: COLORS.bg, borderRadius: 12, padding: 4 }}>
              {tabs.map(t => (
                <button key={t.id} onClick={() => setActiveTab(t.id)} style={{
                  padding: "8px 16px", borderRadius: 10, border: "none",
                  background: activeTab === t.id ? `linear-gradient(135deg, ${COLORS.google}30, ${COLORS.meta}20)` : "transparent",
                  color: activeTab === t.id ? COLORS.text : COLORS.textMuted,
                  fontSize: 13, fontWeight: 600, cursor: "pointer", transition: "all 0.2s",
                  fontFamily: "'DM Sans', sans-serif", display: "flex", alignItems: "center", gap: 6,
                  boxShadow: activeTab === t.id ? `0 0 12px ${COLORS.google}20` : "none"
                }}>
                  <span style={{ fontSize: 10 }}>{t.icon}</span> {t.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div style={{ maxWidth: 1400, margin: "0 auto", padding: "24px 32px 60px" }}>

        {/* ===== OVERVIEW ===== */}
        {activeTab === "overview" && (
          <>
            <SectionTitle badge={{ text: "COMBINED", bg: COLORS.accent1 + "20", color: COLORS.accent1 }}>Key Performance Indicators</SectionTitle>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 16 }}>
              <KPICard label="Total Ad Spend" value={fmt(totalSpend, "currency")} subtitle="Recent period (GA 3mo + MA)" icon="💰" color={COLORS.accent2} />
              <KPICard label="Total Leads" value={fmt(totalLeads)} subtitle={`GA: ${DATA.totals.ga_recent.conversions} · MA: ${DATA.totals.ma.leads}`} icon="🎯" color={COLORS.accent1} />
              <KPICard label="Avg. Cost per Lead" value={fmt(totalSpend / totalLeads, "currency")} subtitle="Blended GA + MA" icon="📊" color={COLORS.accent3} />
              <KPICard label="Total Impressions" value={fmt(DATA.totals.ga_recent.impressions + DATA.totals.ma.impressions, "compact")} subtitle="Combined reach" icon="👁" color={COLORS.accent5} />
              <KPICard label="Total Clicks" value={fmt(DATA.totals.ga_recent.clicks + DATA.totals.ma.clicks, "compact")} subtitle={`GA: ${fmt(DATA.totals.ga_recent.clicks, "compact")} · MA: ${fmt(DATA.totals.ma.clicks, "compact")}`} icon="🖱" color={COLORS.google} />
              <KPICard label="MA Reach" value={fmt(DATA.totals.ma.reach, "compact")} subtitle="Unique people reached" icon="📡" color={COLORS.meta} />
            </div>

            {/* Spend Split */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, marginTop: 20 }}>
              <ChartCard title="Monthly Ad Spend Trend (Google Ads)" height={280}>
                <ResponsiveContainer>
                  <AreaChart data={gaChartData}>
                    <defs>
                      <linearGradient id="gaCostGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor={COLORS.google} stopOpacity={0.3} />
                        <stop offset="95%" stopColor={COLORS.google} stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke={COLORS.border} />
                    <XAxis dataKey="name" tick={{ fill: COLORS.textMuted, fontSize: 10 }} axisLine={false} tickLine={false} interval="preserveStartEnd" />
                    <YAxis tick={{ fill: COLORS.textMuted, fontSize: 10 }} axisLine={false} tickLine={false} tickFormatter={v => "$" + fmt(v, "compact")} />
                    <Tooltip content={<CustomTooltip />} />
                    <Area type="monotone" dataKey="cost" name="Spend ($)" stroke={COLORS.google} fill="url(#gaCostGrad)" strokeWidth={2} dot={false} />
                  </AreaChart>
                </ResponsiveContainer>
              </ChartCard>

              <ChartCard title="Spend Distribution by Channel" height={280}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "center", height: "100%", gap: 40 }}>
                  <ResponsiveContainer width="55%" height="100%">
                    <PieChart>
                      <Pie data={[
                        { name: "Google Ads", value: Math.round(DATA.totals.ga_recent.cost) },
                        { name: "Meta Ads", value: Math.round(DATA.totals.ma.lead_spend) }
                      ]} cx="50%" cy="50%" innerRadius={60} outerRadius={90} paddingAngle={4} dataKey="value">
                        <Cell fill={COLORS.google} />
                        <Cell fill={COLORS.meta} />
                      </Pie>
                      <Tooltip content={<CustomTooltip />} />
                    </PieChart>
                  </ResponsiveContainer>
                  <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                    <div>
                      <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
                        <div style={{ width: 12, height: 12, borderRadius: 3, background: COLORS.google }} />
                        <span style={{ fontSize: 13, color: COLORS.textMuted }}>Google Ads</span>
                      </div>
                      <div style={{ fontSize: 22, fontWeight: 700 }}>{fmt(DATA.totals.ga_recent.cost, "currency")}</div>
                      <div style={{ fontSize: 11, color: COLORS.textMuted }}>Last 3 months</div>
                    </div>
                    <div>
                      <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
                        <div style={{ width: 12, height: 12, borderRadius: 3, background: COLORS.meta }} />
                        <span style={{ fontSize: 13, color: COLORS.textMuted }}>Meta Ads</span>
                      </div>
                      <div style={{ fontSize: 22, fontWeight: 700 }}>{fmt(DATA.totals.ma.lead_spend, "currency")}</div>
                      <div style={{ fontSize: 11, color: COLORS.textMuted }}>March 2026</div>
                    </div>
                  </div>
                </div>
              </ChartCard>
            </div>

            {/* Top campaigns side by side */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
              <ChartCard title="Top Google Ads Campaigns (All-Time Spend)" height={300}>
                <ResponsiveContainer>
                  <BarChart data={DATA.ga_campaigns.slice(0, 7).map(c => ({ name: c.name.length > 20 ? c.name.slice(0, 18) + "…" : c.name, Spend: c.cost, Clicks: c.clicks }))} layout="vertical" margin={{ left: 10 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke={COLORS.border} horizontal={false} />
                    <XAxis type="number" tick={{ fill: COLORS.textMuted, fontSize: 10 }} axisLine={false} tickFormatter={v => "$" + fmt(v, "compact")} />
                    <YAxis type="category" dataKey="name" width={130} tick={{ fill: COLORS.textMuted, fontSize: 10 }} axisLine={false} tickLine={false} />
                    <Tooltip content={<CustomTooltip />} />
                    <Bar dataKey="Spend" name="Spend ($)" fill={COLORS.google} radius={[0, 6, 6, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </ChartCard>

              <ChartCard title="Top Meta Ads Campaigns (March 2026)" height={300}>
                <ResponsiveContainer>
                  <BarChart data={DATA.ma_campaigns.slice(0, 7).map(c => ({ name: c.name.length > 22 ? c.name.slice(0, 20) + "…" : c.name, Spend: c.spend, Leads: c.results }))} layout="vertical" margin={{ left: 10 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke={COLORS.border} horizontal={false} />
                    <XAxis type="number" tick={{ fill: COLORS.textMuted, fontSize: 10 }} axisLine={false} tickFormatter={v => "$" + fmt(v, "compact")} />
                    <YAxis type="category" dataKey="name" width={140} tick={{ fill: COLORS.textMuted, fontSize: 10 }} axisLine={false} tickLine={false} />
                    <Tooltip content={<CustomTooltip />} />
                    <Bar dataKey="Spend" name="Spend ($)" fill={COLORS.meta} radius={[0, 6, 6, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </ChartCard>
            </div>

            {/* Conversion Types */}
            <ChartCard title="Google Ads — Conversion Types (Value in USD)" height={260}>
              <ResponsiveContainer>
                <BarChart data={conversionData} margin={{ left: 20 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke={COLORS.border} />
                  <XAxis dataKey="name" tick={{ fill: COLORS.textMuted, fontSize: 10 }} axisLine={false} tickLine={false} angle={-15} textAnchor="end" height={60} />
                  <YAxis tick={{ fill: COLORS.textMuted, fontSize: 10 }} axisLine={false} tickLine={false} tickFormatter={v => "$" + fmt(v, "compact")} />
                  <Tooltip content={<CustomTooltip />} />
                  <Bar dataKey="value" name="Conv. Value ($)" fill={COLORS.accent1} radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </ChartCard>
          </>
        )}

        {/* ===== GOOGLE ADS ===== */}
        {activeTab === "google" && (
          <>
            <SectionTitle badge={{ text: "GOOGLE ADS", bg: COLORS.google + "20", color: COLORS.google }}>Google Ads Performance</SectionTitle>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 16 }}>
              <KPICard label="Total Spend" value={fmt(DATA.totals.ga_all_time.cost, "currency")} subtitle="All time" icon="💰" color={COLORS.google} />
              <KPICard label="Total Clicks" value={fmt(DATA.totals.ga_all_time.clicks, "compact")} subtitle="All time" icon="🖱" color={COLORS.googleLight} />
              <KPICard label="Total Impressions" value={fmt(DATA.totals.ga_all_time.impressions, "compact")} subtitle="All time" icon="👁" color={COLORS.accent5} />
              <KPICard label="Conversions" value={fmt(DATA.totals.ga_all_time.conversions)} subtitle={`Value: ${fmt(DATA.totals.ga_all_time.conv_value, "currency")}`} icon="🎯" color={COLORS.accent1} />
              <KPICard label="Avg CPC" value={fmt(DATA.totals.ga_all_time.cost / DATA.totals.ga_all_time.clicks, "currency")} subtitle="All time average" icon="📊" color={COLORS.accent2} />
            </div>

            {/* Time range selector */}
            <div style={{ display: "flex", gap: 8, marginTop: 24, marginBottom: 8 }}>
              {[["6m","6 Months"],["12m","12 Months"],["24m","24 Months"],["all","All Time"]].map(([k,l]) => (
                <TabBtn key={k} active={gaTimeRange===k} onClick={() => setGaTimeRange(k)} color={COLORS.google}>{l}</TabBtn>
              ))}
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
              <ChartCard title="Clicks & Impressions Over Time" height={300}>
                <ResponsiveContainer>
                  <LineChart data={gaChartData}>
                    <CartesianGrid strokeDasharray="3 3" stroke={COLORS.border} />
                    <XAxis dataKey="name" tick={{ fill: COLORS.textMuted, fontSize: 10 }} axisLine={false} tickLine={false} interval="preserveStartEnd" />
                    <YAxis yAxisId="left" tick={{ fill: COLORS.textMuted, fontSize: 10 }} axisLine={false} tickLine={false} tickFormatter={v => fmt(v, "compact")} />
                    <YAxis yAxisId="right" orientation="right" tick={{ fill: COLORS.textMuted, fontSize: 10 }} axisLine={false} tickLine={false} tickFormatter={v => fmt(v, "compact")} />
                    <Tooltip content={<CustomTooltip />} />
                    <Legend wrapperStyle={{ fontSize: 11 }} />
                    <Line yAxisId="left" type="monotone" dataKey="clicks" name="Clicks" stroke={COLORS.google} strokeWidth={2} dot={false} />
                    <Line yAxisId="right" type="monotone" dataKey="impressions" name="Impressions" stroke={COLORS.accent5} strokeWidth={2} dot={false} strokeDasharray="5 3" />
                  </LineChart>
                </ResponsiveContainer>
              </ChartCard>

              <ChartCard title="Cost & CPC Trend" height={300}>
                <ResponsiveContainer>
                  <LineChart data={gaChartData}>
                    <CartesianGrid strokeDasharray="3 3" stroke={COLORS.border} />
                    <XAxis dataKey="name" tick={{ fill: COLORS.textMuted, fontSize: 10 }} axisLine={false} tickLine={false} interval="preserveStartEnd" />
                    <YAxis yAxisId="left" tick={{ fill: COLORS.textMuted, fontSize: 10 }} axisLine={false} tickLine={false} tickFormatter={v => "$" + fmt(v, "compact")} />
                    <YAxis yAxisId="right" orientation="right" tick={{ fill: COLORS.textMuted, fontSize: 10 }} axisLine={false} tickLine={false} tickFormatter={v => "$" + v} />
                    <Tooltip content={<CustomTooltip />} />
                    <Legend wrapperStyle={{ fontSize: 11 }} />
                    <Area yAxisId="left" type="monotone" dataKey="cost" name="Spend ($)" fill={COLORS.google + "20"} stroke={COLORS.google} strokeWidth={2} />
                    <Line yAxisId="right" type="monotone" dataKey="cpc" name="CPC ($)" stroke={COLORS.accent2} strokeWidth={2} dot={false} />
                  </LineChart>
                </ResponsiveContainer>
              </ChartCard>
            </div>

            {/* GA Campaigns Table */}
            <ChartCard title="Campaign Breakdown (All Time)" height="auto">
              <div style={{ overflowX: "auto" }}>
                <TableRow isHeader cells={[
                  { value: "Campaign", width: "2fr" },
                  { value: "Type", width: "0.8fr" },
                  { value: "Status", width: "0.7fr" },
                  { value: "Spend", width: "1fr", align: "right" },
                  { value: "Clicks", width: "0.8fr", align: "right" },
                  { value: "Impressions", width: "1fr", align: "right" },
                  { value: "Conv.", width: "0.6fr", align: "right" },
                ]} />
                {DATA.ga_campaigns.map((c, i) => (
                  <TableRow key={i} highlight={i % 2 === 0} cells={[
                    { value: c.name, width: "2fr" },
                    { value: c.type === "Pesquisa" ? "Search" : c.type === "Compras" ? "Shopping" : c.type, width: "0.8fr", color: COLORS.textMuted },
                    { value: c.status === "Ativada" ? "● Active" : "○ Paused", width: "0.7fr", color: c.status === "Ativada" ? COLORS.positive : COLORS.textDim },
                    { value: fmt(c.cost, "currency"), width: "1fr", align: "right" },
                    { value: fmt(c.clicks), width: "0.8fr", align: "right" },
                    { value: fmt(c.impressions), width: "1fr", align: "right" },
                    { value: c.conversions > 0 ? fmt(c.conversions) : "–", width: "0.6fr", align: "right", color: c.conversions > 0 ? COLORS.accent1 : COLORS.textDim },
                  ]} />
                ))}
              </div>
            </ChartCard>

            {/* Cost by campaign type */}
            <ChartCard title="Spend by Campaign Type" height={240}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "center", height: "100%", gap: 32 }}>
                <ResponsiveContainer width="50%" height="100%">
                  <PieChart>
                    <Pie data={gaCostByType} cx="50%" cy="50%" innerRadius={50} outerRadius={85} paddingAngle={3} dataKey="value">
                      {gaCostByType.map((_, i) => <Cell key={i} fill={COLORS.chart[i]} />)}
                    </Pie>
                    <Tooltip content={<CustomTooltip />} />
                  </PieChart>
                </ResponsiveContainer>
                <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                  {gaCostByType.map((t, i) => (
                    <div key={i} style={{ display: "flex", alignItems: "center", gap: 10 }}>
                      <div style={{ width: 10, height: 10, borderRadius: 3, background: COLORS.chart[i] }} />
                      <span style={{ fontSize: 13, color: COLORS.textMuted, minWidth: 120 }}>{t.name}</span>
                      <span style={{ fontSize: 13, fontWeight: 600 }}>{fmt(t.value, "currency")}</span>
                    </div>
                  ))}
                </div>
              </div>
            </ChartCard>

            {/* Landing pages */}
            <ChartCard title="Top Landing Pages" height="auto">
              <TableRow isHeader cells={[
                { value: "Landing Page", width: "3fr" },
                { value: "Clicks", width: "1fr", align: "right" },
                { value: "Impressions", width: "1fr", align: "right" },
                { value: "Cost", width: "1fr", align: "right" },
              ]} />
              {DATA.ga_landing_pages.map((lp, i) => (
                <TableRow key={i} highlight={i % 2 === 0} cells={[
                  { value: lp.url.length > 50 ? lp.url.slice(0, 48) + "…" : lp.url, width: "3fr", color: COLORS.accent5 },
                  { value: fmt(lp.clicks), width: "1fr", align: "right" },
                  { value: fmt(lp.impressions), width: "1fr", align: "right" },
                  { value: fmt(lp.cost, "currency"), width: "1fr", align: "right" },
                ]} />
              ))}
            </ChartCard>
          </>
        )}

        {/* ===== META ADS ===== */}
        {activeTab === "meta" && (
          <>
            <SectionTitle badge={{ text: "META ADS", bg: COLORS.meta + "20", color: COLORS.meta }}>Meta Ads Performance — March 2026</SectionTitle>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 16 }}>
              <KPICard label="Lead Spend" value={fmt(DATA.totals.ma.lead_spend, "currency")} subtitle="Active lead campaigns" icon="💰" color={COLORS.meta} />
              <KPICard label="Total Leads" value={fmt(DATA.totals.ma.leads)} subtitle="FB Pixel lead conversions" icon="🎯" color={COLORS.accent1} />
              <KPICard label="Cost per Lead" value={fmt(DATA.totals.ma.cost_per_lead, "currency")} subtitle="Average CPL" icon="📊" color={COLORS.accent2} />
              <KPICard label="Link Clicks" value={fmt(DATA.totals.ma.clicks, "compact")} subtitle="All active campaigns" icon="🖱" color={COLORS.metaLight} />
              <KPICard label="Reach" value={fmt(DATA.totals.ma.reach, "compact")} subtitle="Unique people" icon="📡" color={COLORS.accent5} />
              <KPICard label="Impressions" value={fmt(DATA.totals.ma.impressions, "compact")} subtitle="Total ad views" icon="👁" color={COLORS.accent3} />
            </div>

            {/* Sort control */}
            <div style={{ display: "flex", gap: 8, marginTop: 24, marginBottom: 8, alignItems: "center" }}>
              <span style={{ fontSize: 12, color: COLORS.textMuted, marginRight: 4 }}>Sort by:</span>
              {[["spend","Spend"],["results","Leads"],["cost_per_result","CPL"],["link_clicks","Clicks"]].map(([k,l]) => (
                <TabBtn key={k} active={maSort===k} onClick={() => setMaSort(k)} color={COLORS.meta}>{l}</TabBtn>
              ))}
            </div>

            {/* MA Campaigns Chart */}
            <ChartCard title="Campaign Performance — Leads vs Spend" height={360}>
              <ResponsiveContainer>
                <BarChart data={sortedMaCampaigns.slice(0, 12).map(c => ({
                  name: c.name.length > 20 ? c.name.slice(0, 18) + "…" : c.name,
                  Spend: c.spend,
                  Leads: c.results,
                  CPL: c.cost_per_result
                }))} margin={{ bottom: 60 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke={COLORS.border} />
                  <XAxis dataKey="name" tick={{ fill: COLORS.textMuted, fontSize: 10 }} axisLine={false} tickLine={false} angle={-35} textAnchor="end" height={80} />
                  <YAxis yAxisId="left" tick={{ fill: COLORS.textMuted, fontSize: 10 }} axisLine={false} tickLine={false} tickFormatter={v => "$" + fmt(v, "compact")} />
                  <YAxis yAxisId="right" orientation="right" tick={{ fill: COLORS.textMuted, fontSize: 10 }} axisLine={false} tickLine={false} />
                  <Tooltip content={<CustomTooltip />} />
                  <Legend wrapperStyle={{ fontSize: 11 }} />
                  <Bar yAxisId="left" dataKey="Spend" name="Spend ($)" fill={COLORS.meta} radius={[4, 4, 0, 0]} opacity={0.7} />
                  <Bar yAxisId="right" dataKey="Leads" name="Leads" fill={COLORS.accent1} radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </ChartCard>

            {/* MA Campaigns Table */}
            <ChartCard title="Campaign Details" height="auto">
              <div style={{ overflowX: "auto" }}>
                <TableRow isHeader cells={[
                  { value: "Campaign", width: "2.5fr" },
                  { value: "Spend", width: "1fr", align: "right" },
                  { value: "Leads", width: "0.7fr", align: "right" },
                  { value: "CPL", width: "0.8fr", align: "right" },
                  { value: "Clicks", width: "0.8fr", align: "right" },
                  { value: "CPM", width: "0.8fr", align: "right" },
                  { value: "Reach", width: "0.8fr", align: "right" },
                ]} />
                {sortedMaCampaigns.map((c, i) => (
                  <TableRow key={i} highlight={i % 2 === 0} cells={[
                    { value: c.name, width: "2.5fr" },
                    { value: fmt(c.spend, "currency"), width: "1fr", align: "right" },
                    { value: fmt(c.results), width: "0.7fr", align: "right", color: COLORS.accent1 },
                    { value: fmt(c.cost_per_result, "currency"), width: "0.8fr", align: "right", color: c.cost_per_result > 50 ? COLORS.negative : c.cost_per_result < 25 ? COLORS.positive : COLORS.accent2 },
                    { value: fmt(c.link_clicks), width: "0.8fr", align: "right" },
                    { value: "$" + c.cpm.toFixed(2), width: "0.8fr", align: "right", color: COLORS.textMuted },
                    { value: fmt(c.reach, "compact"), width: "0.8fr", align: "right" },
                  ]} />
                ))}
              </div>
            </ChartCard>

            {/* Top Creatives */}
            <ChartCard title="Top Performing Creatives (by Leads)" height="auto">
              <TableRow isHeader cells={[
                { value: "Creative", width: "3fr" },
                { value: "Leads", width: "0.7fr", align: "right" },
                { value: "CPL", width: "0.8fr", align: "right" },
                { value: "Spend", width: "1fr", align: "right" },
                { value: "Clicks", width: "0.8fr", align: "right" },
              ]} />
              {DATA.ma_creatives.map((c, i) => (
                <TableRow key={i} highlight={i % 2 === 0} cells={[
                  { value: c.name, width: "3fr" },
                  { value: fmt(c.results), width: "0.7fr", align: "right", color: COLORS.accent1 },
                  { value: fmt(c.cost_per_result, "currency"), width: "0.8fr", align: "right", color: c.cost_per_result > 40 ? COLORS.negative : c.cost_per_result < 22 ? COLORS.positive : COLORS.accent2 },
                  { value: fmt(c.spend, "currency"), width: "1fr", align: "right" },
                  { value: fmt(c.link_clicks), width: "0.8fr", align: "right" },
                ]} />
              ))}
            </ChartCard>
          </>
        )}

        {/* ===== SEARCH TERMS ===== */}
        {activeTab === "search" && (
          <>
            <SectionTitle badge={{ text: "SEARCH INTELLIGENCE", bg: COLORS.accent3 + "20", color: COLORS.accent3 }}>Google Ads Search Terms</SectionTitle>

            <ChartCard title="Top Search Terms by Clicks" height={400}>
              <ResponsiveContainer>
                <BarChart data={DATA.ga_search_terms.slice(0, 12).map(t => ({
                  name: t.term.length > 28 ? t.term.slice(0, 26) + "…" : t.term,
                  Clicks: t.clicks,
                  Cost: t.cost,
                  CTR: t.ctr
                }))} layout="vertical" margin={{ left: 20 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke={COLORS.border} horizontal={false} />
                  <XAxis type="number" tick={{ fill: COLORS.textMuted, fontSize: 10 }} axisLine={false} />
                  <YAxis type="category" dataKey="name" width={180} tick={{ fill: COLORS.textMuted, fontSize: 11 }} axisLine={false} tickLine={false} />
                  <Tooltip content={<CustomTooltip />} />
                  <Bar dataKey="Clicks" fill={COLORS.accent3} radius={[0, 6, 6, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </ChartCard>

            <ChartCard title="Search Terms — Full Details" height="auto">
              <TableRow isHeader cells={[
                { value: "Search Term", width: "3fr" },
                { value: "Clicks", width: "0.8fr", align: "right" },
                { value: "Impressions", width: "1fr", align: "right" },
                { value: "CTR", width: "0.8fr", align: "right" },
                { value: "Cost", width: "1fr", align: "right" },
                { value: "CPC", width: "0.8fr", align: "right" },
              ]} />
              {DATA.ga_search_terms.map((t, i) => (
                <TableRow key={i} highlight={i % 2 === 0} cells={[
                  { value: t.term, width: "3fr" },
                  { value: fmt(t.clicks), width: "0.8fr", align: "right", color: COLORS.accent5 },
                  { value: fmt(t.impressions), width: "1fr", align: "right" },
                  { value: t.ctr.toFixed(1) + "%", width: "0.8fr", align: "right", color: t.ctr > 30 ? COLORS.positive : t.ctr < 10 ? COLORS.textMuted : COLORS.text },
                  { value: fmt(t.cost, "currency"), width: "1fr", align: "right" },
                  { value: t.clicks > 0 ? fmt(t.cost / t.clicks, "currency") : "–", width: "0.8fr", align: "right" },
                ]} />
              ))}
            </ChartCard>
          </>
        )}

        {/* Footer */}
        <div style={{ textAlign: "center", marginTop: 48, padding: "24px 0", borderTop: `1px solid ${COLORS.border}` }}>
          <div style={{ fontSize: 12, color: COLORS.textDim }}>Pergola Marketing Dashboard · Data: Google Ads (Apr 2022 – Feb 2026) · Meta Ads (March 2026)</div>
          <div style={{ fontSize: 11, color: COLORS.textDim, marginTop: 4 }}>Generated from CoverYourPergola campaign data</div>
        </div>
      </div>
    </div>
  );
}
