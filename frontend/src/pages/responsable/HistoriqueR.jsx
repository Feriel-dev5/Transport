import { useMemo, useState, useEffect, useCallback } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { fetchRequests, fetchMissions, mapRequest, mapMission } from "../../services/responsableService";
import { useProfileSync } from "../../services/useProfileSync";
import airopsLogo from "../../assets/Logo_moderne_AirOps_avec_avion.png";

/* ══════════════════════════ CSS ══════════════════════════ */
const histRespCSS = `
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

  .hr-wrap { display: flex; height: 100vh; overflow: hidden; background: var(--bg-page); font-family: 'DM Sans','Segoe UI',sans-serif; color: var(--text-primary); }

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
  .hr-main { flex: 1; display: flex; flex-direction: column; overflow: hidden; min-width: 0; }
  .hr-header { height: var(--header-h); background: #fff; border-bottom: 1px solid var(--border); display: flex; align-items: center; justify-content: space-between; padding: 0 24px; flex-shrink: 0; box-shadow: var(--shadow-sm); }
  .hr-hdr-left  { display: flex; align-items: center; gap: 12px; }
  .hr-hdr-right { display: flex; align-items: center; gap: 14px; }
  .hr-menu-btn { display: none; background: none; border: none; cursor: pointer; color: var(--text-sec); padding: 6px; border-radius: 8px; transition: var(--tr); }
  .hr-menu-btn:hover { background: var(--bg-page); color: var(--text-primary); }
  .hr-hdr-title { font-size: 15px; font-weight: 700; color: var(--text-primary); }

  .user-chip { display: flex; align-items: center; gap: 9px; }
  .user-info-adm { text-align: right; }
  .user-name-adm  { font-size: 13px; font-weight: 700; color: var(--text-primary); white-space: nowrap; }
  .user-role-adm  { font-size: 10px; color: var(--text-muted); letter-spacing: 0.8px; text-transform: uppercase; }
  .user-avatar-adm { width: 38px; height: 38px; border-radius: 50%; background: linear-gradient(135deg, var(--brand-blue), var(--brand-mid)); display: flex; align-items: center; justify-content: center; color: #fff; font-size: 13px; font-weight: 700; box-shadow: 0 3px 10px rgba(41,128,232,0.35); border: 2.5px solid rgba(41,128,232,0.2); flex-shrink: 0; overflow: hidden; cursor: pointer; }

  /* ── Content ── */
  .hr-content { flex: 1; overflow-y: auto; padding: 26px; }
  .hr-title-row { display: flex; align-items: flex-start; justify-content: space-between; margin-bottom: 24px; }
  .hr-page-title { font-size: 25px; font-weight: 800; color: var(--brand-dark); letter-spacing: -0.5px; }
  .hr-page-title span { color: var(--brand-blue); }
  .hr-page-sub { font-size: 13px; color: var(--text-muted); margin-top: 4px; }

  /* ── Filters ── */
  .hr-filters-card { background: #fff; border: 1px solid var(--border); border-radius: 20px; padding: 24px; box-shadow: var(--shadow-sm); margin-bottom: 24px; display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 16px; align-items: flex-end; }
  .hr-filter-group { display: flex; flex-direction: column; gap: 8px; }
  .hr-filter-label { font-size: 11px; font-weight: 700; color: var(--text-muted); text-transform: uppercase; letter-spacing: 1px; }
  .hr-filter-select, .hr-filter-date { padding: 11px 14px; border: 1.5px solid var(--border); border-radius: 12px; font-size: 13.5px; font-family: inherit; color: var(--text-primary); background: #f8fafc; outline: none; transition: var(--tr); width: 100%; cursor: pointer; }
  .hr-filter-select:focus, .hr-filter-date:focus { border-color: var(--brand-blue); background: #fff; box-shadow: 0 0 0 3px rgba(41,128,232,0.1); }
  
  .hr-btn-search { padding: 11px 24px; background: linear-gradient(135deg, var(--brand-blue), var(--brand-mid)); color: #fff; border: none; border-radius: 12px; font-size: 13.5px; font-weight: 700; font-family: inherit; cursor: pointer; transition: var(--tr); box-shadow: 0 4px 14px rgba(41,128,232,0.3); display: flex; align-items: center; justify-content: center; gap: 8px; }
  .hr-btn-search:hover { transform: translateY(-2px); box-shadow: 0 6px 20px rgba(41,128,232,0.4); }

  /* ── Table ── */
  .hr-table-card { background: #fff; border: 1px solid var(--border); border-radius: 20px; box-shadow: var(--shadow-sm); overflow: hidden; margin-bottom: 24px; }
  .hr-table-head { display: grid; grid-template-columns: 120px 130px 110px 1fr 140px 110px; padding: 12px 24px; background: #f8fafc; border-bottom: 1px solid var(--border); font-size: 10px; font-weight: 700; color: var(--text-muted); text-transform: uppercase; letter-spacing: 0.8px; }
  .hr-table-row { display: grid; grid-template-columns: 120px 130px 110px 1fr 140px 110px; align-items: center; padding: 14px 24px; border-bottom: 1px solid #f1f5f9; transition: background 0.18s; }
  .hr-table-row:last-child { border-bottom: none; }
  .hr-table-row:hover { background: #f0f5fb; }
  .hr-ref { font-size: 13px; font-weight: 800; color: var(--brand-blue); }
  .hr-date { font-size: 12px; font-weight: 600; color: var(--text-sec); }
  .hr-date-envoi { font-size: 11px; font-weight: 500; color: var(--text-muted); font-style: italic; }
  .hr-trajet { font-size: 13px; color: var(--text-primary); font-weight: 500; }
  .hr-status-pill { font-size: 9px; font-weight: 800; padding: 4px 8px; border-radius: 20px; text-transform: uppercase; text-align: center; }

  /* Status Colors */
  .pill-pending { background: #fff7ed; color: #c2410c; }
  .pill-in-progress { background: #eff6ff; color: #1d4ed8; }
  .pill-confirmed { background: #f0fdf4; color: #15803d; }
  .pill-completed { background: #f0fdf4; color: #166534; border: 1px solid #bcf0da; }
  .pill-refused { background: #fef2f2; color: #b91c1c; }

  /* Pagination */
  .pagination { display:flex; align-items:center; justify-content:space-between; padding:14px 22px; border-top:1px solid var(--border); flex-wrap:wrap; gap:10px; border-radius:0 0 20px 20px; background: #fff; }
  .pag-info { font-size:12px; color:var(--text-muted); }
  .pag-left { display:flex; align-items:center; gap:10px; }
  .pag-controls { display:flex; align-items:center; gap:3px; }
  .pag-btn { min-width:32px; height:32px; border-radius:8px; border:1px solid var(--border); background:#fff; color:var(--text-sec); font-size:13px; font-weight:600; display:flex; align-items:center; justify-content:center; cursor:pointer; font-family:inherit; transition:var(--tr); padding:0 7px; }
  .pag-btn:hover:not(:disabled) { border-color:var(--brand-blue); color:var(--brand-blue); background:#eff6ff; }
  .pag-btn:disabled { opacity:0.35; cursor:default; }
  .pag-btn.active { background:var(--brand-blue); color:#fff; border-color:var(--brand-blue); box-shadow:0 2px 8px rgba(41,128,232,0.3); }
  .pag-ellipsis { color:var(--text-muted); font-size:13px; padding:0 3px; user-select:none; }
  .pag-size { height:32px; border-radius:8px; border:1px solid var(--border); background:#fff; color:var(--text-sec); font-size:12px; font-family:inherit; padding:0 8px; cursor:pointer; outline:none; transition:var(--tr); }
  .pag-size:focus { border-color:var(--brand-blue); }

  /* ── Footer ── */
  .hr-footer { padding: 12px 26px; background: #fff; border-top: 1px solid var(--border); display: flex; align-items: center; justify-content: space-between; font-size: 11px; color: var(--text-muted); flex-shrink: 0; }
  .hr-footer-brand { display: flex; align-items: center; gap: 6px; font-weight: 600; }
  
  .hr-btn-pdf-footer { display: flex; align-items: center; background: #2980e8; color: #fff; border: none; border-radius: 8px; padding: 10px 24px; font-size: 13px; font-weight: 700; cursor: pointer; transition: all 0.2s; box-shadow: 0 4px 12px rgba(41,128,232,0.25); font-family: inherit; }
  .hr-btn-pdf-footer:hover { background: #1a6fd4; transform: translateY(-1px); box-shadow: 0 6px 16px rgba(41,128,232,0.35); }

  @media (max-width: 1000px) {
    .hr-table-head, .hr-table-row { grid-template-columns: 80px 110px 1fr 100px; }
    .hr-date-envoi, .hr-user-cell { display: none; }
  }
  @media (max-width: 768px) {
    .sidebar { position: fixed; left: 0; top: 0; bottom: 0; z-index: 30; transform: translateX(-100%); width: var(--sidebar-full) !important; transition: transform 0.3s ease !important; }
    .sidebar.open { transform: translateX(0); }
    .sb-overlay { display: block; }
    .hr-menu-btn { display: flex; }
    .sb-toggle-btn { display: none; }
  }
`;

if (typeof document !== "undefined" && !document.getElementById("hist-resp-css")) {
  const s = document.createElement("style");
  s.id = "hist-resp-css";
  s.textContent = histRespCSS;
  document.head.appendChild(s);
}

/* ── Pagination Component ── */
function Pagination({ total, page, perPage, onPage, onPerPage }) {
  const totalPages = Math.max(1, Math.ceil(total / perPage));
  const start = total === 0 ? 0 : (page - 1) * perPage + 1;
  const end = Math.min(page * perPage, total);

  const getPages = () => {
    if (totalPages <= 7) return Array.from({ length: totalPages }, (_, i) => i + 1);
    const pages = [];
    for (let i = 1; i <= totalPages; i++) {
      if (i === 1 || i === totalPages || (i >= page - 1 && i <= page + 1)) pages.push(i);
      else if (pages[pages.length - 1] !== "…") pages.push("…");
    }
    return pages;
  };

  return (
    <div className="pagination">
      <div className="pag-left">
        <span className="pag-info">{total === 0 ? "Aucun résultat" : `${start}–${end} sur ${total}`}</span>
        <select className="pag-size" value={perPage} onChange={e => { onPerPage(Number(e.target.value)); onPage(1); }}>
          {[5, 10, 20, 50].map(n => <option key={n} value={n}>{n} / page</option>)}
        </select>
      </div>
      <div className="pag-controls">
        <button type="button" className="pag-btn" disabled={page === 1} onClick={() => onPage(1)}>«</button>
        <button type="button" className="pag-btn" disabled={page === 1} onClick={() => onPage(page - 1)}>‹</button>
        {getPages().map((p, i) => p === "…" ? <span key={`e${i}`} className="pag-ellipsis">…</span> : <button key={p} type="button" className={`pag-btn${page === p ? " active" : ""}`} onClick={() => onPage(p)}>{p}</button>)}
        <button type="button" className="pag-btn" disabled={page === totalPages} onClick={() => onPage(page + 1)}>›</button>
        <button type="button" className="pag-btn" disabled={page === totalPages} onClick={() => onPage(totalPages)}>»</button>
      </div>
    </div>
  );
}

/* ══════════════════════════ PDF EXPORT ══════════════════════════ */
function generateResponsablePDF(data, type, periodLabel, logoUrl) {
  const now = new Date().toLocaleDateString("fr-FR");

  const rows = data.length === 0
    ? `<tr><td colspan="6" style="padding:40px; text-align:center; color:#94a3b8; font-size:14px;">Aucun enregistrement trouvé pour cette sélection.</td></tr>`
    : data.map((item, i) => `
      <tr style="background:${i % 2 === 0 ? "#ffffff" : "#f8fafc"}">
        <td style="padding:12px; border-bottom:1px solid #edf2f7; font-size:11px; font-weight:700; color:#2563eb;">${item.ref}</td>
        <td style="padding:12px; border-bottom:1px solid #edf2f7; font-size:11px;">${item.date} ${item.heure || ""}</td>
        <td style="padding:12px; border-bottom:1px solid #edf2f7; font-size:11px; color:#64748b;">${item.dateEnvoi || "—"}</td>
        <td style="padding:12px; border-bottom:1px solid #edf2f7; font-size:11px; font-weight:600;">${item.trajet}</td>
        <td style="padding:12px; border-bottom:1px solid #edf2f7; font-size:11px;">${item.statut}</td>
        <td style="padding:12px; border-bottom:1px solid #edf2f7; font-size:11px;">${type === 'Mission' ? (item.chauffeur || "—") : (item.passager || "—")}</td>
      </tr>
    `).join("");

  const html = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="UTF-8"/>
      <style>
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');
        body { font-family: 'Inter', sans-serif; margin: 0; padding: 30px; background: #f0f5fb; color: #0d2b5e; }
        .card { background: white; border-radius: 20px; box-shadow: 0 10px 30px rgba(13,43,94,0.1); padding: 30px; border: 1px solid #e4ecf4; }
        .header { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 30px; border-bottom: 2px solid #f0f5fb; padding-bottom: 20px; }
        .logo-wrap { display: flex; align-items: center; gap: 12px; }
        .logo { height: 50px; width: auto; object-fit: contain; }
        .brand-name { font-size: 22px; font-weight: 800; color: #0d2b5e; }
        .report-info { text-align: right; }
        .report-title { font-size: 18px; font-weight: 800; color: #0d2b5e; margin-bottom: 4px; }
        .report-date { font-size: 12px; color: #64748b; font-weight: 500; }
        .filters-summary { background: #f0f5fb; padding: 20px; border-radius: 14px; margin-bottom: 30px; border: 1px solid #e4ecf4; }
        .filter-item { display: flex; flex-direction: column; gap: 4px; }
        .filter-label { font-size: 9px; font-weight: 700; color: #64748b; text-transform: uppercase; letter-spacing: 1.2px; }
        .filter-val { font-size: 16px; font-weight: 800; color: #2980e8; }
        table { width: 100%; border-collapse: collapse; margin-top: 10px; overflow: hidden; border-radius: 12px; }
        th { background: #0d2b5e; color: white; padding: 12px; text-align: left; font-size: 10px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.8px; }
        td { padding: 12px; border-bottom: 1px solid #f1f5f9; font-size: 11px; }
        .footer { margin-top: 30px; padding-top: 20px; border-top: 1px solid #e4ecf4; text-align: center; font-size: 10px; color: #94a3b8; font-weight: 500; }
      </style>
    </head>
    <body>
      <div class="card">
        <div class="header">
          <div class="logo-wrap">
            <img src="${logoUrl}" class="logo" alt="AirOps Logo" />
            <div>
              <div class="brand-name">AirOps</div>
              <div style="font-size: 9px; color: #64748b; text-transform: uppercase; letter-spacing: 1.5px; font-weight: 700;">Transport Management</div>
            </div>
          </div>
          <div class="report-info">
            <div class="report-title">Historique ${type}s</div>
            <div class="report-date">Généré le ${now}</div>
          </div>
        </div>

        <div class="filters-summary" style="display: flex; justify-content: center;">
          <div class="filter-item" style="text-align: center;">
            <div class="filter-label">Période du Rapport</div>
            <div class="filter-val" style="font-size: 16px; color: #2563eb;">${periodLabel || "Toute la période"}</div>
          </div>
        </div>

        <table>
          <thead>
            <tr>
              <th>Référence</th>
              <th>Date Mission</th>
              <th>Date d'Envoi</th>
              <th>Trajet</th>
              <th>Statut</th>
              <th>${type === 'Mission' ? 'Chauffeur' : 'Passager'}</th>
            </tr>
          </thead>
          <tbody>
            ${rows}
          </tbody>
        </table>

        <div class="footer">
          AirOps Transport Operations System — Rapport Responsable — Confidentiel — © 2026
        </div>
      </div>
      <script>window.print();</script>
    </body>
    </html>
  `;

  const win = window.open("", "_blank");
  if (win) {
    win.document.write(html);
    win.document.close();
  }
}

/* ══════════════════════════ MAIN COMPONENT ══════════════════════════ */
export default function HistoriqueR() {
  const navigate = useNavigate();
  const { nom, photo, initials, unreadCount } = useProfileSync();
  const [collapsed, setCollapsed] = useState(false);
  const [sidebarMobile, setSidebarMobile] = useState(false);

  // Filters
  const [selType, setSelType] = useState("Demande"); // Demande | Mission
  const [selStatus, setSelStatus] = useState("");
  const [selDate, setSelDate] = useState("");
  const [selMonth, setSelMonth] = useState("");

  const MONTHS = [
    { v: "01", l: "Janvier" }, { v: "02", l: "Février" }, { v: "03", l: "Mars" },
    { v: "04", l: "Avril" }, { v: "05", l: "Mai" }, { v: "06", l: "Juin" },
    { v: "07", l: "Juillet" }, { v: "08", l: "Août" }, { v: "09", l: "Septembre" },
    { v: "10", l: "Octobre" }, { v: "11", l: "Novembre" }, { v: "12", l: "Décembre" }
  ];

  // Data
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  // Pagination states
  const [page, setPage] = useState(1);
  const [perPage, setPerPage] = useState(8);

  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      const params = { limit: 500 };
      let result = [];
      if (selType === "Demande") {
        const data = await fetchRequests(params);
        result = (data.data || []).map(mapRequest).filter(r => r !== null);
      } else {
        const data = await fetchMissions(params);
        result = (data.data || []).map(mapMission);
      }

      // Standardize dates to DD/MM/YYYY for display and filtering
      result = result.map(item => {
        const formatFr = (dateInput) => {
          if (!dateInput) return "—";
          const d = new Date(dateInput);
          if (isNaN(d.getTime())) return dateInput;
          const day = String(d.getDate()).padStart(2, '0');
          const month = String(d.getMonth() + 1).padStart(2, '0');
          const year = d.getFullYear();
          return `${day}/${month}/${year}`;
        };
        return {
          ...item,
          date: formatFr(item.date),
          dateEnvoi: formatFr(item.dateEnvoi)
        };
      });

      // 1. Status Filter
      if (selStatus) {
        const targetStatus = selStatus.toUpperCase().replace("_", " ");
        result = result.filter(item => {
          const itemStatus = item.statut.toUpperCase();
          if (targetStatus === "EN ATTENTE") return itemStatus.includes("ATTENTE");
          if (targetStatus === "EN COURS") return itemStatus.includes("COURS");
          if (targetStatus === "CONFIRMEE") return itemStatus.includes("CONFIRM");
          if (targetStatus === "TERMINEE") return itemStatus.includes("TERMIN");
          if (targetStatus === "REFUSEE") return itemStatus.includes("REFUS");
          return itemStatus.includes(targetStatus);
        });
      }

      // 2. Date Filter
      if (selDate) {
        // selDate is YYYY-MM-DD
        const [y, m, d] = selDate.split("-");
        const formatted = `${d}/${m}/${y}`;
        result = result.filter(item => item.date === formatted);
      }

      // 3. Month Filter
      if (!selDate && selMonth) {
        result = result.filter(m => {
          if (!m.date) return false;
          // Date is now DD/MM/YYYY
          const parts = m.date.split("/");
          if (parts.length < 2) return false;
          return parts[1] === selMonth;
        });
      }

      setItems(result);
      setPage(1); // Reset to first page on data load
    } catch {
      // Silent error
    } finally {
      setLoading(false);
    }
  }, [selType, selStatus, selDate, selMonth]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  useEffect(() => {
    setSelStatus("");
  }, [selType]);

  const paginatedItems = useMemo(() => {
    const start = (page - 1) * perPage;
    return items.slice(start, start + perPage);
  }, [items, page, perPage]);

  const navItems = [
    { label: "Tableau de bord", to: "/dashbordRES", icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="7" height="7"></rect><rect x="14" y="3" width="7" height="7"></rect><rect x="14" y="14" width="7" height="7"></rect><rect x="3" y="14" width="7" height="7"></rect></svg> },
    { label: "Notifications", to: "/notificationR", badge: unreadCount, icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path><path d="M13.73 21a2 2 0 0 1-3.46 0"></path></svg> },
    { label: "Calendrier", to: "/calendrierR", icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg> },
    { label: "Historique", to: "/historiqueR", icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg> },
    { label: "Ajouter Chauffeur", to: "/ajouterChauffeur", icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><line x1="19" y1="8" x2="19" y2="14"></line><line x1="16" y1="11" x2="22" y2="11"></line></svg> },
    { label: "Ajouter Passager", to: "/ajouterPassager", icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg> },
  ];

  const getStatusPillClass = (status) => {
    const s = status.toUpperCase();
    if (s.includes("ATTENTE")) return "pill-pending";
    if (s.includes("COURS")) return "pill-in-progress";
    if (s.includes("CONFIRM")) return "pill-confirmed";
    if (s.includes("TERMIN")) return "pill-completed";
    if (s.includes("REFUS")) return "pill-refused";
    return "";
  };

  const getPeriodLabel = () => {
    if (selDate) return new Date(selDate).toLocaleDateString("fr-FR");
    if (selMonth) {
      const m = MONTHS.find(x => x.v === selMonth);
      return m ? `${m.l} 2026` : selMonth;
    }
    return "Toute la période";
  };

  return (
    <div className="hr-wrap">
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
            <span className="sb-brand-sub">ESPACE RESPONSABLE</span>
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

      <div className="hr-main">
        <header className="hr-header">
          <div className="hr-hdr-left">
            <button type="button" className="hr-menu-btn" onClick={() => setSidebarMobile(v => !v)}>
              <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path d="M4 6h16M4 12h16M4 18h16" /></svg>
            </button>
            <span className="hr-hdr-title">Historique des Opérations</span>
          </div>
          <div className="hr-hdr-right">
            <div className="user-chip">
              <div className="user-info-adm">
                <div className="user-name-adm">{nom}</div>
                <div className="user-role-adm">Responsable</div>
              </div>
              <div className="user-avatar-adm">{photo ? <img src={photo} alt="p" style={{ width: '100%', height: '100%', borderRadius: '50%' }} /> : initials}</div>
            </div>
          </div>
        </header>

        <main className="hr-content">
          <div className="hr-title-row">
            <div>
              <h1 className="hr-page-title">Archives des <span>Flux</span></h1>
              <p className="hr-page-sub">Suivi complet des demandes et missions par date et statut.</p>
            </div>
          </div>

          <div className="hr-filters-card">
            <div className="hr-filter-group">
              <label className="hr-filter-label">Type d'archive</label>
              <select className="hr-filter-select" value={selType} onChange={e => setSelType(e.target.value)}>
                <option value="Demande">Demandes Passagers</option>
                <option value="Mission">Missions Chauffeurs</option>
              </select>
            </div>
            <div className="hr-filter-group">
              <label className="hr-filter-label">Statut</label>
              <select className="hr-filter-select" value={selStatus} onChange={e => setSelStatus(e.target.value)}>
                <option value="">Tous les statuts</option>
                {selType === "Demande" ? (
                  <>
                    <option value="EN_ATTENTE">En Attente</option>
                    <option value="CONFIRMEE">Confirmée</option>
                    <option value="EN_COURS">En Cours</option>
                    <option value="TERMINEE">Terminée</option>
                    <option value="REFUSEE">Refusée</option>
                  </>
                ) : (
                  <>
                    <option value="CONFIRMEE">Confirmée</option>
                    <option value="EN_COURS">En Cours</option>
                    <option value="TERMINEE">Terminée</option>
                  </>
                )}
              </select>
            </div>
            <div className="hr-filter-group">
              <label className="hr-filter-label">Date de Mission</label>
              <input type="date" className="hr-filter-date" value={selDate} onChange={e => { setSelDate(e.target.value); if (e.target.value) setSelMonth(""); }} />
            </div>
            <div className="hr-filter-group">
              <label className="hr-filter-label">Par Mois</label>
              <select className="hr-filter-select" value={selMonth} onChange={e => { setSelMonth(e.target.value); if (e.target.value) setSelDate(""); }}>
                <option value="">Tout l'année</option>
                {MONTHS.map(m => <option key={m.v} value={m.v}>{m.l}</option>)}
              </select>
            </div>
            <button className="hr-btn-search" onClick={loadData}>Filtrer</button>
          </div>

          <div className="hr-table-card">
            <div className="hr-table-head">
              <span>Réf</span><span>Date Mission</span><span>Date Envoi</span><span>Trajet</span><span>${selType === 'Mission' ? 'Chauffeur' : 'Client'}</span><span>Statut</span>
            </div>
            {loading ? (
              <div style={{ padding: 40, textAlign: 'center', color: 'var(--text-muted)' }}>Chargement...</div>
            ) : items.length === 0 ? (
              <div style={{ padding: 40, textAlign: 'center', color: 'var(--text-muted)' }}>Aucun résultat trouvé.</div>
            ) : (
              <>
                {paginatedItems.map(item => (
                  <div key={item._id || item.id} className="hr-table-row">
                    <span className="hr-ref">{item.ref}</span>
                    <span className="hr-date">{item.date}</span>
                    <span className="hr-date-envoi">{item.dateEnvoi || "—"}</span>
                    <span className="hr-trajet">{item.trajet}</span>
                    <span style={{ fontSize: 12, fontWeight: 600 }} className="hr-user-cell">{selType === 'Mission' ? (item.chauffeur || "—") : (item.passager || "—")}</span>
                    <div className={`hr-status-pill ${getStatusPillClass(item.statut)}`}>{item.statut}</div>
                  </div>
                ))}
                <Pagination total={items.length} page={page} perPage={perPage} onPage={setPage} onPerPage={setPerPage} />
              </>
            )}
          </div>
        </main>

        <footer className="hr-footer">
          <div className="hr-footer-brand">
            <svg width="14" height="14" fill="#22c55e" viewBox="0 0 24 24" style={{ marginRight: 6 }}><path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4z" /></svg>
            Système de gestion sécurisé — AirOps Transport 2026
          </div>
          <button className="hr-btn-pdf-footer" onClick={() => generateResponsablePDF(items, selType, getPeriodLabel(), airopsLogo)}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: 8 }}><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg>
            Exporter l'historique (PDF)
          </button>
        </footer>
      </div>
    </div>
  );
}
