import { useState, useEffect, useMemo, useCallback } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { fetchMissions, fetchUsers, fetchVehicles, mapMission } from "../../services/responsableService";
import { useProfileSync } from "../../services/useProfileSync";

/* ══════════════════════════ CSS ══════════════════════════ */
const calRespCSS = `
  @import url('https://fonts.googleapis.com/css2?family=DM+Sans:ital,wght@0,400;0,500;0,600;0,700;0,800;1,400&display=swap');
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --brand-dark:   #0d2b5e;
    --brand-mid:    #1252aa;
    --brand-blue:   #2980e8;
    --brand-light:  #7ec8ff;
    --accent-orange:#f97316;
    --accent-green: #16a34a;
    --accent-red:   #ef4444;
    --bg-page:      #f0f5fb;
    --border:       #e4ecf4;
    --text-primary: #0d2b5e;
    --text-sec:     #334155;
    --text-muted:   #64748b;
    --sidebar-full: 230px;
    --sidebar-mini: 66px;
    --header-h:     64px;
    --shadow-sm:    0 2px 12px rgba(13,43,94,0.07);
    --shadow-md:    0 8px 32px rgba(13,43,94,0.13);
    --shadow-lg:    0 20px 50px rgba(13,43,94,0.18);
    --tr:           all 0.25s ease;
  }

  .cal-wrap { display: flex; height: 100vh; overflow: hidden; background: var(--bg-page); font-family: 'DM Sans','Segoe UI',sans-serif; color: var(--text-primary); }

  /* ── Sidebar ── */
  .sidebar { width: var(--sidebar-full); background: var(--brand-dark); display: flex; flex-direction: column; flex-shrink: 0; position: relative; z-index: 30; transition: width 0.3s ease; box-shadow: 4px 0 24px rgba(0,0,0,0.2); overflow: hidden; }
  .sidebar.collapsed { width: var(--sidebar-mini); }
  .sb-brand { display: flex; align-items: center; gap: 10px; padding: 18px 13px 16px; border-bottom: 1px solid rgba(255,255,255,0.07); cursor: pointer; flex-shrink: 0; min-height: 68px; overflow: hidden; }
  .sb-brand-icon { width: 40px; height: 40px; min-width: 40px; background: var(--brand-blue); border-radius: 12px; display: flex; align-items: center; justify-content: center; box-shadow: 0 4px 12px rgba(41,128,232,0.4); }
  .sb-brand-text { overflow: hidden; white-space: nowrap; opacity: 1; transition: opacity 0.2s ease; }
  .sidebar.collapsed .sb-brand-text { opacity: 0; }
  .sb-brand-name { font-size: 17px; font-weight: 800; color: #fff; letter-spacing: -0.4px; display: block; }
  .sb-brand-sub  { font-size: 9px; color: rgba(255,255,255,0.4); letter-spacing: 1.8px; font-weight: 600; display: block; }
  .sb-toggle-btn { position: absolute; top: 22px; right: 10px; width: 22px; height: 22px; background: rgba(255,255,255,0.12); border: 1px solid rgba(255,255,255,0.2); border-radius: 6px; display: flex; align-items: center; justify-content: center; cursor: pointer; z-index: 10; transition: var(--tr); flex-shrink: 0; }
  .sb-toggle-btn:hover { background: var(--brand-blue); border-color: var(--brand-blue); }
  .sb-toggle-btn svg { transition: transform 0.3s ease; }
  .sidebar.collapsed .sb-toggle-btn svg { transform: rotate(180deg); }
  .sb-label { font-size: 9px; font-weight: 700; letter-spacing: 1.8px; color: rgba(255,255,255,0.25); padding: 14px 14px 5px; text-transform: uppercase; white-space: nowrap; overflow: hidden; transition: opacity 0.2s; }
  .sidebar.collapsed .sb-label { opacity: 0; }
  .sb-nav { padding: 0 9px; flex: 1; overflow-y: auto; overflow-x: hidden; }
  .sb-nav::-webkit-scrollbar { display: none; }
  .sb-nav-item { display: flex; align-items: center; gap: 10px; padding: 11px 12px; border-radius: 12px; text-decoration: none; font-size: 13.5px; font-weight: 500; color: rgba(255,255,255,0.58); transition: var(--tr); margin-bottom: 3px; position: relative; overflow: hidden; white-space: nowrap; }
  .sb-nav-item:hover { color: #fff; background: rgba(255,255,255,0.09); }
  .sb-nav-item.active { color: #fff; font-weight: 700; background: linear-gradient(135deg, var(--brand-blue), #1a6fd4); box-shadow: 0 4px 16px rgba(41,128,232,0.35); }
  .sb-nav-item.active::before { content: ''; position: absolute; left: -9px; top: 50%; transform: translateY(-50%); width: 3px; height: 55%; background: var(--brand-light); border-radius: 0 3px 3px 0; }
  .sb-nav-icon { flex-shrink: 0; width: 18px; height: 18px; display: flex; align-items: center; justify-content: center; }
  .sb-nav-lbl  { flex: 1; overflow: hidden; transition: opacity 0.2s, max-width 0.3s; max-width: 160px; }
  .sidebar.collapsed .sb-nav-lbl { opacity: 0; max-width: 0; }
  .sb-badge { background: #ef4444; color: #fff; font-size: 10px; font-weight: 700; min-width: 18px; height: 18px; border-radius: 9px; display: flex; align-items: center; justify-content: center; padding: 0 4px; flex-shrink: 0; transition: opacity 0.2s; margin-left: auto; }
  .sidebar.collapsed .sb-badge { opacity: 0; }
  .sb-footer { padding: 6px 9px 16px; border-top: 1px solid rgba(255,255,255,0.07); flex-shrink: 0; }
  .sb-logout { width: 100%; display: flex; align-items: center; gap: 10px; padding: 11px 12px; border-radius: 12px; border: none; background: transparent; color: rgba(255,255,255,0.4); font-size: 13.5px; font-weight: 500; cursor: pointer; transition: var(--tr); font-family: inherit; white-space: nowrap; overflow: hidden; }
  .sb-logout:hover { color: #fca5a5; background: rgba(239,68,68,0.1); }
  .sb-overlay { display: none; position: fixed; inset: 0; background: rgba(0,0,0,0.5); z-index: 25; backdrop-filter: blur(2px); }

  /* ── Main layout ── */
  .cal-main { flex: 1; display: flex; flex-direction: column; overflow: hidden; min-width: 0; }
  .cal-header { height: var(--header-h); background: #fff; border-bottom: 1px solid var(--border); display: flex; align-items: center; justify-content: space-between; padding: 0 24px; flex-shrink: 0; box-shadow: var(--shadow-sm); }
  .cal-hdr-left  { display: flex; align-items: center; gap: 12px; }
  .cal-hdr-right { display: flex; align-items: center; gap: 14px; }
  .cal-menu-btn { display: none; background: none; border: none; cursor: pointer; color: var(--text-sec); padding: 6px; border-radius: 8px; transition: var(--tr); }
  .cal-menu-btn:hover { background: var(--bg-page); color: var(--text-primary); }
  .cal-hdr-title { font-size: 15px; font-weight: 700; color: var(--text-primary); }

  .user-chip { display: flex; align-items: center; gap: 9px; }
  .user-info-adm { text-align: right; }
  .user-name-adm  { font-size: 13px; font-weight: 700; color: var(--text-primary); white-space: nowrap; }
  .user-avatar-adm { width: 38px; height: 38px; border-radius: 50%; background: linear-gradient(135deg, var(--brand-blue), var(--brand-mid)); display: flex; align-items: center; justify-content: center; color: #fff; font-size: 13px; font-weight: 700; box-shadow: 0 3px 10px rgba(41,128,232,0.35); border: 2.5px solid rgba(41,128,232,0.2); flex-shrink: 0; overflow: hidden; }

  /* ── Content ── */
  .cal-content { flex: 1; overflow-y: auto; padding: 26px; display: grid; grid-template-columns: 1fr 340px; gap: 26px; }
  @media (max-width: 1100px) { .cal-content { grid-template-columns: 1fr; } }

  .cal-section { background: #fff; border: 1px solid var(--border); border-radius: 24px; padding: 24px; box-shadow: var(--shadow-sm); display: flex; flex-direction: column; }
  
  .cal-month-nav { display: flex; align-items: center; justify-content: space-between; margin-bottom: 24px; }
  .cal-month-title { font-size: 18px; font-weight: 800; color: var(--brand-dark); text-transform: capitalize; }
  .cal-nav-btns { display: flex; gap: 8px; }
  .cal-nav-btn { min-width: 32px; height: 32px; border-radius: 10px; border: 1.5px solid var(--border); background: #fff; color: var(--brand-dark); font-size: 14px; font-weight: 700; cursor: pointer; display: flex; align-items: center; justify-content: center; transition: var(--tr); }
  .cal-nav-btn:hover { background: var(--brand-blue); border-color: var(--brand-blue); color: #fff; }

  .cal-grid { display: grid; grid-template-columns: repeat(7, 1fr); gap: 10px; flex: 1; }
  .cal-weekday { text-align: center; font-size: 11px; font-weight: 800; color: var(--text-muted); text-transform: uppercase; padding-bottom: 10px; letter-spacing: 0.5px; }
  .cal-day { position: relative; aspect-ratio: 1/1; border-radius: 14px; border: 1.5px solid var(--border); background: #fcfdfe; display: flex; flex-direction: column; padding: 8px; cursor: pointer; transition: var(--tr); overflow: hidden; }
  .cal-day:hover { transform: translateY(-2px); box-shadow: var(--shadow-md); border-color: var(--brand-blue); }
  .cal-day.today { background: var(--brand-blue) !important; color: #fff !important; border-color: var(--brand-mid) !important; box-shadow: 0 4px 12px rgba(41,128,232,0.3); z-index: 2; }
  .cal-day.today .cal-day-num { color: #fff !important; }
  .cal-day.today .cal-ind-label { color: rgba(255,255,255,0.9) !important; }
  .cal-day.today .cal-ind-dot { border: 1px solid rgba(255,255,255,0.4); }
  .cal-day.day-free { background: #e6f7eb; border-color: #bbf7d0; }
  .cal-day.day-busy { background: #fff1e0; border-color: #fed7aa; }
  .cal-day.day-full { background: #fde8e8; border-color: #fecaca; }
  .cal-day.not-current { opacity: 0.3; background: #f8fafc; cursor: default; }
  .cal-day.selected { background: var(--brand-blue) !important; border-color: var(--brand-blue) !important; color: #fff !important; }
  
  .cal-day-num { font-size: 13px; font-weight: 800; }
  .cal-day-indicators { display: flex; flex-direction: column; gap: 3px; margin-top: auto; }
  .cal-indicator { display: flex; align-items: center; gap: 3px; font-size: 8px; font-weight: 700; }
  .cal-ind-dot { width: 7px; height: 7px; border-radius: 50%; flex-shrink: 0; }
  .cal-ind-dot.green  { background: #16a34a; }
  .cal-ind-dot.orange { background: #f97316; }
  .cal-ind-dot.red    { background: #ef4444; }
  .cal-ind-label { font-size: 7px; font-weight: 700; opacity: 0.85; }
  
  .cal-events-wrap { display: flex; flex-direction: column; gap: 16px; }
  .cal-side-title { font-size: 15px; font-weight: 800; color: var(--brand-dark); margin-bottom: 16px; display: flex; align-items: center; gap: 8px; }
  .cal-date-badge { font-size: 11px; font-weight: 700; padding: 4px 10px; background: #eff6ff; color: var(--brand-blue); border-radius: 12px; }

  .event-card { padding: 14px; border-radius: 16px; border: 1px solid var(--border); background: #f8fafc; transition: var(--tr); }
  .event-card:hover { background: #fff; box-shadow: var(--shadow-sm); }
  .event-ref { font-size: 12px; font-weight: 800; color: var(--brand-blue); margin-bottom: 4px; }
  .event-trajet { font-size: 13px; font-weight: 600; color: var(--brand-dark); margin-bottom: 8px; }
  .event-meta { display: flex; align-items: center; gap: 12px; font-size: 11px; color: var(--text-sec); }
  .event-icon-text { display: flex; align-items: center; gap: 5px; }

  .avail-list { display: flex; flex-direction: column; gap: 10px; }
  .avail-item { display: flex; align-items: center; gap: 12px; padding: 12px; border-radius: 14px; background: #fff; border: 1px solid var(--border); }
  .avail-avatar { width: 34px; height: 34px; border-radius: 10px; background: #f1f5f9; display: flex; align-items: center; justify-content: center; font-weight: 700; color: var(--brand-blue); font-size: 12px; }
  .avail-name { font-size: 13px; font-weight: 600; flex: 1; }
  .avail-status { font-size: 9px; font-weight: 800; padding: 4px 8px; border-radius: 20px; text-transform: uppercase; }
  .status-free { background: #f0fdf4; color: #15803d; }
  .status-busy { background: #fff7ed; color: #c2410c; }
  
  .tabs-nav { display: flex; background: #f1f5f9; padding: 4px; border-radius: 12px; margin-bottom: 20px; }
  .tab-btn { flex: 1; border: none; background: none; padding: 8px; border-radius: 9px; font-size: 12px; font-weight: 700; color: var(--text-muted); cursor: pointer; transition: var(--tr); }
  .tab-btn.active { background: #fff; color: var(--brand-dark); box-shadow: 0 2px 8px rgba(0,0,0,0.05); }
`;

if (typeof document !== "undefined" && !document.getElementById("cal-resp-css")) {
  const s = document.createElement("style");
  s.id = "cal-resp-css";
  s.textContent = calRespCSS;
  document.head.appendChild(s);
}

export default function CalendrierR() {
  const navigate = useNavigate();
  const { nom, photo, initials, unreadCount } = useProfileSync();
  const [collapsed, setCollapsed] = useState(false);
  const [sidebarMobile, setSidebarMobile] = useState(false);

  // Calendar State
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [missions, setMissions] = useState([]);
  const [chauffeurs, setChauffeurs] = useState([]);
  const [vehicules, setVehicules] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("missions"); // missions | chauffeurs | vehicules

  const loadAllData = useCallback(async () => {
    setLoading(true);
    try {
      const [mRes, cRes, vRes] = await Promise.all([
        fetchMissions({ limit: 200 }),
        fetchUsers({ role: "CHAUFFEUR" }),
        fetchVehicles()
      ]);
      setMissions((mRes.data || []).map(mapMission));
      setChauffeurs(cRes.data || []);
      setVehicules(vRes.data || []);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadAllData();
  }, [loadAllData]);

  // Calendar Logic
  const daysInMonth = (year, month) => new Date(year, month + 1, 0).getDate();
  const startDayOfMonth = (year, month) => new Date(year, month, 1).getDay();

  const calendarDays = useMemo(() => {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    const totalDays = daysInMonth(year, month);
    const startDay = startDayOfMonth(year, month); // 0 (Sun) to 6 (Sat)
    
    // Adjust startDay for Monday start if needed, but standard is Sunday
    const days = [];
    
    // Previous month padding
    const prevMonthLastDay = new Date(year, month, 0).getDate();
    for (let i = startDay - 1; i >= 0; i--) {
      days.push({ day: prevMonthLastDay - i, month: month - 1, year, current: false });
    }
    
    // Current month
    for (let i = 1; i <= totalDays; i++) {
      days.push({ day: i, month, year, current: true });
    }
    
    // Next month padding
    const remaining = 42 - days.length;
    for (let i = 1; i <= remaining; i++) {
      days.push({ day: i, month: month + 1, year, current: false });
    }
    
    return days;
  }, [currentDate]);

  const missionsByDate = useMemo(() => {
    const map = {};
    missions.forEach(m => {
      if (m.date) {
        if (!map[m.date]) map[m.date] = [];
        map[m.date].push(m);
      }
    });
    return map;
  }, [missions]);

  const selectedDateStr = selectedDate.toISOString().split("T")[0];
  const missionsOnSelectedDay = missionsByDate[selectedDateStr] || [];

  const handlePrevMonth = () => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
  const handleNextMonth = () => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));

  const navItems = [
    { label: "Tableau de bord", to: "/dashbordRES", icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="7" height="7"></rect><rect x="14" y="3" width="7" height="7"></rect><rect x="14" y="14" width="7" height="7"></rect><rect x="3" y="14" width="7" height="7"></rect></svg> },
    { label: "Notifications", to: "/notificationR", badge: unreadCount, icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path><path d="M13.73 21a2 2 0 0 1-3.46 0"></path></svg> },
    { label: "Calendrier", to: "/calendrierR", icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg> },
    { label: "Historique", to: "/historiqueR", icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg> },
    { label: "Ajouter Chauffeur", to: "/ajouterChauffeur", icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><line x1="19" y1="8" x2="19" y2="14"></line><line x1="16" y1="11" x2="22" y2="11"></line></svg> },
    { label: "Ajouter Passager", to: "/ajouterPassager", icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg> },
  ];

  return (
    <div className="cal-wrap">
      {sidebarMobile && <div className="sb-overlay" onClick={() => setSidebarMobile(false)} />}

      <aside className={["sidebar", collapsed ? "collapsed" : "", sidebarMobile ? "open" : ""].filter(Boolean).join(" ")}>
        <button type="button" className="sb-toggle-btn" onClick={() => setCollapsed(v => !v)}>
          <svg width="10" height="10" fill="none" viewBox="0 0 24 24" stroke="white" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" /></svg>
        </button>
        <div className="sb-brand" onClick={() => navigate("/dashbordRES")}>
          <div className="sb-brand-icon">
            <svg width="19" height="19" fill="none" viewBox="0 0 24 24" stroke="white" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z M3.27 6.96L12 12.01l8.73-5.05 M12 22.08V12" /></svg>
          </div>
          <div className="sb-brand-text">
            <span className="sb-brand-name">AirOps</span>
            <span className="sb-brand-sub">CALENDRIER FLUX</span>
          </div>
        </div>
        <div className="sb-label">Navigation</div>
        <nav className="sb-nav">
          {navItems.map(item => (
            <NavLink key={item.label} to={item.to} className={({ isActive }) => `sb-nav-item${isActive ? " active" : ""}`} onClick={() => setSidebarMobile(false)}>
              <span className="sb-nav-icon">{item.icon}</span>
              <span className="sb-nav-lbl">{item.label}</span>
              {item.badge > 0 && <span className="sb-badge">{item.badge}</span>}
            </NavLink>
          ))}
        </nav>
      </aside>

      <div className="cal-main">
        <header className="cal-header">
          <div className="cal-hdr-left">
            <button type="button" className="cal-menu-btn" onClick={() => setSidebarMobile(v => !v)}>
              <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path d="M4 6h16M4 12h16M4 18h16" /></svg>
            </button>
            <span className="cal-hdr-title">Disponibilités & Calendrier</span>
          </div>
          <div className="cal-hdr-right">
            <div className="user-chip">
              <div className="user-info-adm">
                <div className="user-name-adm">{nom}</div>
              </div>
              <div className="user-avatar-adm">{photo ? <img src={photo} alt="p" style={{width:'100%',height:'100%',borderRadius:'50%'}} /> : initials}</div>
            </div>
          </div>
        </header>

        <main className="cal-content">
          <div className="cal-section">
            <div className="cal-month-nav">
              <h2 className="cal-month-title">{currentDate.toLocaleString('fr-FR', { month: 'long', year: 'numeric' })}</h2>
              <div className="cal-nav-btns">
                <button className="cal-nav-btn" style={{ width: 32 }} onClick={handlePrevMonth}>‹</button>
                <button className="cal-nav-btn" style={{ padding: '0 16px', fontSize: 13 }} onClick={() => { const now = new Date(); setCurrentDate(now); setSelectedDate(now); }}>Aujourd'hui</button>
                <button className="cal-nav-btn" style={{ width: 32 }} onClick={handleNextMonth}>›</button>
              </div>
            </div>

            <div className="cal-grid">
              {['Dim', 'Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam'].map(d => <div key={d} className="cal-weekday">{d}</div>)}
              {calendarDays.map((d, i) => {
                const dateObj = new Date(d.year, d.month, d.day);
                const isoStr = dateObj.toISOString().split("T")[0];
                const isSelected = selectedDate.toDateString() === dateObj.toDateString();
                const isToday = new Date().toDateString() === dateObj.toDateString();
                const dayMissions = missionsByDate[isoStr] || [];

                // Chauffeur availability for this day
                const busyChauffeurs = new Set(dayMissions.map(m => m.chauffeur).filter(Boolean));
                const totalChauffeurs = chauffeurs.length;
                const chDotColor = busyChauffeurs.size === 0 ? 'green' : busyChauffeurs.size >= totalChauffeurs && totalChauffeurs > 0 ? 'red' : 'orange';

                // Vehicle availability for this day
                const busyVehicles = new Set(dayMissions.map(m => m.vehicule).filter(Boolean));
                const totalVehicles = vehicules.length;
                const vhDotColor = busyVehicles.size === 0 ? 'green' : busyVehicles.size >= totalVehicles && totalVehicles > 0 ? 'red' : 'orange';

                const isBusy = dayMissions.length > 0;
                const isFull = chDotColor === 'red' || vhDotColor === 'red';
                const dayClass = !isBusy ? 'day-free' : isFull ? 'day-full' : 'day-busy';

                return (
                  <div key={i} className={`cal-day ${!d.current ? 'not-current' : ''} ${isSelected ? 'selected' : ''} ${isToday ? 'today' : ''} ${dayClass}`}
                    onClick={() => d.current && setSelectedDate(dateObj)}>
                    <span className="cal-day-num">{d.day}</span>
                    {d.current && (
                      <div className="cal-day-indicators">
                        <div className="cal-indicator"><span className={`cal-ind-dot ${chDotColor}`}/><span className="cal-ind-label">CH</span></div>
                        <div className="cal-indicator"><span className={`cal-ind-dot ${vhDotColor}`}/><span className="cal-ind-label">VH</span></div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="cal-section" style={{ minHeight: 400 }}>
            {/* ── Legend Card ── */}
            <div style={{ marginBottom: 24, padding: 20, background: '#f8fafc', borderRadius: 20, border: '1px solid var(--border)' }}>
              <h4 style={{ fontSize: 13, fontWeight: 800, color: 'var(--brand-dark)', marginBottom: 14, display: 'flex', alignItems: 'center', gap: 8 }}>
                <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5"><path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" /></svg>
                Légende des Couleurs
              </h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6, marginBottom: 12 }}>
                <div style={{ fontSize: 10, fontWeight: 800, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.8px', marginBottom: 4 }}>Indicateur CH (Chauffeurs)</div>
                {[['green','#16a34a','Tous disponibles'],['orange','#f97316','Partiellement occupés'],['red','#ef4444','Tous occupés']].map(([cls,col,lbl]) => (
                  <div key={cls} style={{ display:'flex', alignItems:'center', gap:8, fontSize:11, fontWeight:600 }}>
                    <span style={{ width:9, height:9, borderRadius:'50%', background:col, flexShrink:0 }} />
                    <span>CH — {lbl}</span>
                  </div>
                ))}
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                <div style={{ fontSize: 10, fontWeight: 800, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.8px', marginBottom: 4 }}>Indicateur VH (Véhicules)</div>
                {[['green','#16a34a','Tous disponibles'],['orange','#f97316','Partiellement en service'],['red','#ef4444','Tous en service']].map(([cls,col,lbl]) => (
                  <div key={cls} style={{ display:'flex', alignItems:'center', gap:8, fontSize:11, fontWeight:600 }}>
                    <span style={{ width:9, height:9, borderRadius:'50%', background:col, flexShrink:0 }} />
                    <span>VH — {lbl}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="tabs-nav">
              <button className={`tab-btn ${activeTab === 'missions' ? 'active' : ''}`} onClick={() => setActiveTab('missions')}>Missions</button>
              <button className={`tab-btn ${activeTab === 'chauffeurs' ? 'active' : ''}`} onClick={() => setActiveTab('chauffeurs')}>Chauffeurs</button>
              <button className={`tab-btn ${activeTab === 'vehicules' ? 'active' : ''}`} onClick={() => setActiveTab('vehicules')}>Véhicules</button>
            </div>

            {activeTab === 'missions' && (
              <div className="cal-events-wrap">
                <h3 className="cal-side-title">
                  Activités <span className="cal-date-badge">{selectedDate.toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' })}</span>
                </h3>
                {loading ? <p style={{fontSize:12, color:'var(--text-muted)'}}>Chargement...</p> : missionsOnSelectedDay.length === 0 ? (
                  <p style={{fontSize:13, color:'var(--text-muted)', textAlign:'center', marginTop:20}}>Aucune mission prévue ce jour.</p>
                ) : (
                  missionsOnSelectedDay.map(m => (
                    <div key={m.id} className="event-card">
                      <div className="event-ref">{m.ref}</div>
                      <div className="event-trajet">{m.trajet}</div>
                      <div className="event-meta">
                        <div className="event-icon-text">
                          <svg width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
                          {m.heure}
                        </div>
                        <div className="event-icon-text">
                          <svg width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle></svg>
                          {m.chauffeur}
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            )}

            {activeTab === 'chauffeurs' && (
              <div className="avail-list">
                <h3 className="cal-side-title">
                  {missionsOnSelectedDay.length === 0 ? "Chauffeurs disponibles" 
                  : (new Set(missionsOnSelectedDay.map(m => m.chauffeur).filter(Boolean)).size >= chauffeurs.length && chauffeurs.length > 0) 
                  ? "Chauffeurs (Tous occupés)" : "Chauffeurs en service"}
                </h3>
                {missionsOnSelectedDay.length === 0 ? (
                  chauffeurs.map(c => (
                    <div key={c._id} className="avail-item">
                      <div className="avail-avatar">{c.name[0]}</div>
                      <div className="avail-name">{c.name}</div>
                      <span className="avail-status status-free">Libre</span>
                    </div>
                  ))
                ) : chauffeurs.filter(c => missionsOnSelectedDay.some(m => m.chauffeur === c.name)).length === 0 ? (
                  <p style={{fontSize:13, color:'var(--text-muted)', textAlign:'center', marginTop:20}}>Aucun chauffeur en service ce jour.</p>
                ) : (
                  chauffeurs.map(c => {
                    const busyMissions = missionsOnSelectedDay.filter(m => m.chauffeur === c.name);
                    const isBusy = busyMissions.length > 0;
                    if (!isBusy) return null; // Only show busy chauffeurs
                    return (
                      <div key={c._id} className="avail-item" style={{ alignItems: 'flex-start' }}>
                        <div className="avail-avatar">{c.name[0]}</div>
                        <div className="avail-name" style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                          <span>{c.name}</span>
                          {busyMissions.map(m => (
                            <div key={m.id} style={{ fontSize: 10, color: 'var(--brand-blue)', fontWeight: 600, background: '#eff6ff', padding: '4px 8px', borderRadius: 6, display: 'inline-block', alignSelf: 'flex-start' }}>
                              {m.ref} • {m.heure} • {m.trajet}
                            </div>
                          ))}
                        </div>
                        <span className="avail-status status-busy">Occupé</span>
                      </div>
                    );
                  })
                )}
              </div>
            )}

            {activeTab === 'vehicules' && (
              <div className="avail-list">
                <h3 className="cal-side-title">
                  {missionsOnSelectedDay.length === 0 ? "Véhicules disponibles" 
                  : (new Set(missionsOnSelectedDay.map(m => m.vehicule).filter(Boolean)).size >= vehicules.length && vehicules.length > 0) 
                  ? "Véhicules (Tous en service)" : "Véhicules en service"}
                </h3>
                {missionsOnSelectedDay.length === 0 ? (
                  vehicules.map(v => (
                    <div key={v._id} className="avail-item">
                      <div className="avail-avatar" style={{background:'#eff6ff'}}><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="1" y="3" width="22" height="13" rx="2" ry="2"></rect><circle cx="7" cy="21" r="2"></circle><circle cx="17" cy="21" r="2"></circle></svg></div>
                      <div className="avail-name">{v.model} <span style={{fontSize:10, color:'var(--text-muted)'}}>{v.plate}</span></div>
                      <span className="avail-status status-free">Disponible</span>
                    </div>
                  ))
                ) : vehicules.filter(v => missionsOnSelectedDay.some(m => m.vehicule && (m.vehicule.includes(v.model) || m.vehicule.includes(v.plate)))).length === 0 ? (
                  <p style={{fontSize:13, color:'var(--text-muted)', textAlign:'center', marginTop:20}}>Aucun véhicule en service ce jour.</p>
                ) : (
                  vehicules.map(v => {
                    const busyMissions = missionsOnSelectedDay.filter(m => m.vehicule && (m.vehicule.includes(v.model) || m.vehicule.includes(v.plate)));
                    const isBusy = busyMissions.length > 0;
                    if (!isBusy) return null; // Only show busy vehicles
                    return (
                      <div key={v._id} className="avail-item" style={{ alignItems: 'flex-start' }}>
                        <div className="avail-avatar" style={{background:'#eff6ff'}}><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="1" y="3" width="22" height="13" rx="2" ry="2"></rect><circle cx="7" cy="21" r="2"></circle><circle cx="17" cy="21" r="2"></circle></svg></div>
                        <div className="avail-name" style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                          <span>{v.model} <span style={{fontSize:10, color:'var(--text-muted)'}}>{v.plate}</span></span>
                          {busyMissions.map(m => (
                            <div key={m.id} style={{ fontSize: 10, color: '#c2410c', fontWeight: 600, background: '#fff7ed', padding: '4px 8px', borderRadius: 6, display: 'inline-block', alignSelf: 'flex-start' }}>
                              {m.ref} • {m.heure} • {m.chauffeur}
                            </div>
                          ))}
                        </div>
                        <span className="avail-status status-busy">En service</span>
                      </div>
                    );
                  })
                )}
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
