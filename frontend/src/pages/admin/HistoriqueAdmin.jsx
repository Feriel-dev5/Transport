import { useMemo, useState, useEffect, useCallback } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { fetchUsers, fetchVehicles, fetchPendingAvisCount } from "../../services/adminService";
import { fetchMissions, mapMission } from "../../services/responsableService";
import { useProfileSync } from "../../services/useProfileSync";
import airopsLogo from "../../assets/Logo_moderne_AirOps_avec_avion.png";

/* ══════════════════════════ CSS ══════════════════════════ */
const histAdminCSS = `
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

  .ha-wrap { display: flex; height: 100vh; overflow: hidden; background: var(--bg-page); font-family: 'DM Sans','Segoe UI',sans-serif; color: var(--text-primary); }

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
  .ha-main { flex: 1; display: flex; flex-direction: column; overflow: hidden; min-width: 0; }
  .ha-header { height: var(--header-h); background: #fff; border-bottom: 1px solid var(--border); display: flex; align-items: center; justify-content: space-between; padding: 0 24px; flex-shrink: 0; box-shadow: var(--shadow-sm); }
  .ha-hdr-left  { display: flex; align-items: center; gap: 12px; }
  .ha-hdr-right { display: flex; align-items: center; gap: 14px; }
  .ha-menu-btn { display: none; background: none; border: none; cursor: pointer; color: var(--text-sec); padding: 6px; border-radius: 8px; transition: var(--tr); }
  .ha-menu-btn:hover { background: var(--bg-page); color: var(--text-primary); }
  .ha-hdr-title { font-size: 15px; font-weight: 700; color: var(--text-primary); }

  .user-chip { display: flex; align-items: center; gap: 9px; }
  .user-info-adm { text-align: right; }
  .user-name-adm  { font-size: 13px; font-weight: 700; color: var(--text-primary); white-space: nowrap; }
  .user-role-adm  { font-size: 10px; color: var(--text-muted); letter-spacing: 0.8px; text-transform: uppercase; }
  .user-avatar-adm { width: 38px; height: 38px; border-radius: 50%; background: linear-gradient(135deg, var(--brand-blue), var(--brand-mid)); display: flex; align-items: center; justify-content: center; color: #fff; font-size: 13px; font-weight: 700; box-shadow: 0 3px 10px rgba(41,128,232,0.35); border: 2.5px solid rgba(41,128,232,0.2); flex-shrink: 0; overflow: hidden; cursor: pointer; }
  .user-avatar-adm img { width: 100%; height: 100%; object-fit: cover; }

  /* ── Content ── */
  .ha-content { flex: 1; overflow-y: auto; padding: 26px; }
  .ha-title-row { display: flex; align-items: flex-start; justify-content: space-between; margin-bottom: 24px; }
  .ha-page-title { font-size: 25px; font-weight: 800; color: var(--brand-dark); letter-spacing: -0.5px; }
  .ha-page-title span { color: var(--brand-blue); }
  .ha-page-sub { font-size: 13px; color: var(--text-muted); margin-top: 4px; }

  /* ── Filters ── */
  .ha-filters-card { background: #fff; border: 1px solid var(--border); border-radius: 20px; padding: 24px; box-shadow: var(--shadow-sm); margin-bottom: 24px; display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 20px; align-items: flex-end; }
  .ha-filter-group { display: flex; flex-direction: column; gap: 8px; }
  .ha-filter-label { font-size: 11px; font-weight: 700; color: var(--text-muted); text-transform: uppercase; letter-spacing: 1px; }
  .ha-filter-select, .ha-filter-date { padding: 11px 14px; border: 1.5px solid var(--border); border-radius: 12px; font-size: 13.5px; font-family: inherit; color: var(--text-primary); background: #f8fafc; outline: none; transition: var(--tr); width: 100%; cursor: pointer; }
  .ha-filter-select:focus, .ha-filter-date:focus { border-color: var(--brand-blue); background: #fff; box-shadow: 0 0 0 3px rgba(41,128,232,0.1); }
  
  .ha-btn-search { padding: 11px 24px; background: linear-gradient(135deg, var(--brand-blue), var(--brand-mid)); color: #fff; border: none; border-radius: 12px; font-size: 13.5px; font-weight: 700; font-family: inherit; cursor: pointer; transition: var(--tr); box-shadow: 0 4px 14px rgba(41,128,232,0.3); display: flex; align-items: center; justify-content: center; gap: 8px; }
  .ha-btn-search:hover { transform: translateY(-2px); box-shadow: 0 6px 20px rgba(41,128,232,0.4); }
  .ha-btn-search:active { transform: scale(0.97); }

  /* ── Table ── */
  .ha-table-card { background: #fff; border: 1px solid var(--border); border-radius: 20px; box-shadow: var(--shadow-sm); overflow: hidden; margin-bottom: 24px; }
  .ha-table-head { display: grid; grid-template-columns: 100px 120px 120px 1fr 140px 140px; padding: 12px 24px; background: #f8fafc; border-bottom: 1px solid var(--border); font-size: 10px; font-weight: 700; color: var(--text-muted); text-transform: uppercase; letter-spacing: 0.8px; }
  .ha-table-row { display: grid; grid-template-columns: 100px 120px 120px 1fr 140px 140px; align-items: center; padding: 14px 24px; border-bottom: 1px solid #f1f5f9; transition: background 0.18s; }
  .ha-table-row:last-child { border-bottom: none; }
  .ha-table-row:hover { background: #f0f5fb; }
  .ha-ref { font-size: 13px; font-weight: 800; color: var(--brand-blue); }
  .ha-date { font-size: 13px; font-weight: 600; color: var(--text-sec); }
  .ha-trajet { font-size: 13px; color: var(--text-primary); font-weight: 500; }
  .ha-user-cell { display: flex; align-items: center; gap: 8px; font-size: 13px; font-weight: 600; }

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
  .ha-footer { padding: 12px 26px; background: #fff; border-top: 1px solid var(--border); display: flex; align-items: center; justify-content: space-between; font-size: 11px; color: var(--text-muted); flex-shrink: 0; }
  .ha-footer-brand { display: flex; align-items: center; gap: 6px; font-weight: 600; }
  
  .ha-btn-pdf-footer { display: flex; align-items: center; gap: 8px; padding: 10px 20px; background: linear-gradient(135deg, var(--brand-blue), var(--brand-mid)); color: #fff; border: none; border-radius: 12px; font-size: 13px; font-weight: 700; font-family: inherit; cursor: pointer; transition: var(--tr); box-shadow: 0 4px 14px rgba(41,128,232,0.35); }
  .ha-btn-pdf-footer:hover { transform: translateY(-2px); box-shadow: 0 8px 22px rgba(41,128,232,0.45); }

  @media (max-width: 1000px) {
    .ha-table-head, .ha-table-row { grid-template-columns: 100px 110px 110px 1fr 140px!important; }
    .ha-vehicule-cell { display: none; }
  }
  @media (max-width: 768px) {
    .sidebar { position: fixed; left: 0; top: 0; bottom: 0; z-index: 30; transform: translateX(-100%); width: var(--sidebar-full) !important; transition: transform 0.3s ease !important; }
    .sidebar.open { transform: translateX(0); }
    .sb-overlay { display: block; }
    .ha-menu-btn { display: flex; }
    .sb-toggle-btn { display: none; }
  }
`;

if (typeof document !== "undefined" && !document.getElementById("hist-admin-css")) {
  const s = document.createElement("style");
  s.id = "hist-admin-css";
  s.textContent = histAdminCSS;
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
function generateAdminPDF(missions, chauffeur, vehicule, periodLabel, logoUrl) {
  const now = new Date().toLocaleDateString("fr-FR");
  const filteredMissions = missions; // They are already filtered in the state

  const rows = filteredMissions.length === 0
    ? `<tr><td colspan="5" style="padding:40px; text-align:center; color:#94a3b8; font-size:14px;">Aucune mission enregistrée pour cette sélection.</td></tr>`
    : filteredMissions.map((m, i) => `
      <tr style="background:${i % 2 === 0 ? "#ffffff" : "#f8fafc"}">
        <td style="padding:14px; border-bottom:1px solid #edf2f7; font-size:12px; font-weight:700; color:#2563eb;">${m.ref}</td>
        <td style="padding:14px; border-bottom:1px solid #edf2f7; font-size:12px;">${m.date} ${m.heure}</td>
        <td style="padding:14px; border-bottom:1px solid #edf2f7; font-size:12px; font-weight:600;">${m.trajet}</td>
        <td style="padding:14px; border-bottom:1px solid #edf2f7; font-size:12px;">${m.chauffeur}</td>
        <td style="padding:14px; border-bottom:1px solid #edf2f7; font-size:12px; font-weight:600;">${m.vehicule}</td>
      </tr>
    `).join("");

  const html = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="UTF-8"/>
      <style>
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');
        body { font-family: 'Inter', sans-serif; margin: 0; padding: 40px; background: #f0f5fb; color: #0d2b5e; }
        .card { background: white; border-radius: 20px; box-shadow: 0 10px 30px rgba(13,43,94,0.1); padding: 40px; border: 1px solid #e4ecf4; }
        .header { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 40px; border-bottom: 2px solid #f0f5fb; padding-bottom: 30px; }
        .logo-wrap { display: flex; align-items: center; gap: 14px; }
        .logo { height: 60px; width: auto; object-fit: contain; }
        .brand-name { font-size: 26px; font-weight: 800; color: #0d2b5e; }
        .report-info { text-align: right; }
        .report-title { font-size: 20px; font-weight: 800; color: #0d2b5e; margin-bottom: 4px; }
        .report-date { font-size: 13px; color: #64748b; font-weight: 500; }
        .filters-summary { background: #f0f5fb; padding: 24px; border-radius: 16px; margin-bottom: 40px; border: 1px solid #e4ecf4; }
        .filter-item { display: flex; flex-direction: column; gap: 4px; }
        .filter-label { font-size: 10px; font-weight: 700; color: #64748b; text-transform: uppercase; letter-spacing: 1.5px; }
        .filter-val { font-size: 18px; font-weight: 800; color: #2980e8; }
        table { width: 100%; border-collapse: collapse; margin-top: 20px; overflow: hidden; border-radius: 12px; }
        th { background: #0d2b5e; color: white; padding: 14px; text-align: left; font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 1px; }
        td { padding: 14px; border-bottom: 1px solid #f1f5f9; font-size: 12px; }
        .footer { margin-top: 40px; padding-top: 20px; border-top: 1px solid #e4ecf4; text-align: center; font-size: 11px; color: #94a3b8; font-weight: 500; }
      </style>
    </head>
    <body>
      <div class="card">
        <div class="header">
          <div class="logo-wrap">
            <img src="${logoUrl}" class="logo" alt="AirOps Logo" />
            <div>
              <div class="brand-name">AirOps</div>
              <div style="font-size: 10px; color: #64748b; text-transform: uppercase; letter-spacing: 2px; font-weight: 700;">Transport Management</div>
            </div>
          </div>
          <div class="report-info">
            <div class="report-title">Historique d'Activité</div>
            <div class="report-date">Généré le ${now}</div>
          </div>
        </div>

        <div class="filters-summary" style="display: flex; justify-content: center;">
          <div class="filter-item" style="text-align: center;">
            <div class="filter-label">Période / Date du Rapport</div>
            <div class="filter-val" style="font-size: 18px; color: #2563eb;">${periodLabel || "Toute la période"}</div>
          </div>
        </div>

        <table>
          <thead>
            <tr>
              <th>Référence</th>
              <th>Date & Heure</th>
              <th>Trajet / Mission</th>
              <th>Chauffeur</th>
              <th>Véhicule</th>
            </tr>
          </thead>
          <tbody>
            ${rows}
          </tbody>
        </table>

        <div class="footer">
          AirOps Transport Operations System — Rapport Administratif Confidentiel — © 2026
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
const navItems = [
  {
    label: "Tableau de Bord", to: "/dashbordADMIN",
    icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="7" height="7" /><rect x="14" y="3" width="7" height="7" /><rect x="14" y="14" width="7" height="7" /><rect x="3" y="14" width="7" height="7" /></svg>,
  },
  {
    label: "Liste des Utilisateurs", to: "/listeU",
    icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></svg>,
  },
  {
    label: "Liste des Véhicules", to: "/listeV",
    icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="1" y="3" width="22" height="13" rx="2" ry="2" /><circle cx="7" cy="21" r="2" /><circle cx="17" cy="21" r="2" /></svg>,
  },
  {
    label: "Ajouter Utilisateur", to: "/ajouterU",
    icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><line x1="19" y1="8" x2="19" y2="14" /><line x1="16" y1="11" x2="22" y2="11" /></svg>,
  },
  {
    label: "Ajouter Véhicule", to: "/ajouterVehicule",
    icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 5v14M5 12h14" /></svg>,
  },
  {
    label: "Gestion des Avis", to: "/avisAdmin",
    icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" /></svg>,
  },
  {
    label: "Mon Profil", to: "/profilA",
    icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></svg>,
  },
  {
    label: "Historique", to: "/historiqueAdmin",
    icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>,
  },
];

export default function HistoriqueAdmin() {
  const navigate = useNavigate();
  const { nom, photo, initials } = useProfileSync();
  const [collapsed, setCollapsed] = useState(false);
  const [sidebarMobile, setSidebarMobile] = useState(false);
  const [pendingAvis, setPendingAvis] = useState(0);

  // Filters
  const [chauffeurs, setChauffeurs] = useState([]);
  const [vehicules, setVehicules] = useState([]);
  const [selCH, setSelCH] = useState("");
  const [selV, setSelV] = useState("");
  const [selDate, setSelDate] = useState("");
  const [selMonth, setSelMonth] = useState("");

  const MONTHS = [
    { v: "01", l: "Janvier" }, { v: "02", l: "Février" }, { v: "03", l: "Mars" },
    { v: "04", l: "Avril" }, { v: "05", l: "Mai" }, { v: "06", l: "Juin" },
    { v: "07", l: "Juillet" }, { v: "08", l: "Août" }, { v: "09", l: "Septembre" },
    { v: "10", l: "Octobre" }, { v: "11", l: "Novembre" }, { v: "12", l: "Décembre" }
  ];

  // Data
  const [missions, setMissions] = useState([]);
  const [loading, setLoading] = useState(true);

  // Pagination states
  const [page, setPage] = useState(1);
  const [perPage, setPerPage] = useState(8);

  useEffect(() => {
    fetchPendingAvisCount().then(setPendingAvis);

    // Load metadata
    Promise.all([
      fetchUsers({ role: "CHAUFFEUR", limit: 100 }),
      fetchVehicles({ limit: 100 })
    ]).then(([uData, vData]) => {
      setChauffeurs(uData.data || []);
      setVehicules(vData.data || []);
    });
  }, []);

  const loadMissions = useCallback(async () => {
    setLoading(true);
    try {
      const params = { limit: 500, status: "TERMINEE" };
      if (selCH) params.driverId = selCH;
      if (selV) params.vehicleId = selV;
      if (selDate) params.date = selDate;

      const data = await fetchMissions(params);
      let list = (data.data || []).map(mapMission);

      // Standardize dates to DD/MM/YYYY for display and filtering
      list = list.map(item => {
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

      if (!selDate && selMonth) {
        list = list.filter(m => {
          if (!m.date) return false;
          const parts = m.date.split("/");
          if (parts.length < 2) return false;
          return parts[1] === selMonth;
        });
      }
      setMissions(list);
      setPage(1);
    } catch {
      // Silent error
    } finally {
      setLoading(false);
    }
  }, [selCH, selV, selDate, selMonth]);

  useEffect(() => {
    loadMissions();
  }, [loadMissions]);

  const paginatedMissions = useMemo(() => {
    const start = (page - 1) * perPage;
    return missions.slice(start, start + perPage);
  }, [missions, page, perPage]);

  const currentChauffeur = useMemo(() => chauffeurs.find(c => c.id === selCH || c._id === selCH), [chauffeurs, selCH]);
  const currentVehicule = useMemo(() => vehicules.find(v => v.id === selV || v._id === selV), [vehicules, selV]);

  const getPeriodLabel = () => {
    if (selDate) return new Date(selDate).toLocaleDateString("fr-FR");
    if (selMonth) {
      const m = MONTHS.find(x => x.v === selMonth);
      return m ? `${m.l} 2026` : selMonth;
    }
    return "Toute la période";
  };

  return (
    <div className="ha-wrap">
      {sidebarMobile && <div className="sb-overlay" onClick={() => setSidebarMobile(false)} />}

      {/* ── Sidebar ── */}
      <aside className={["sidebar", collapsed ? "collapsed" : "", sidebarMobile ? "open" : ""].filter(Boolean).join(" ")}>
        <button type="button" className="sb-toggle-btn" onClick={() => setCollapsed(v => !v)}>
          <svg width="10" height="10" fill="none" viewBox="0 0 24 24" stroke="white" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" /></svg>
        </button>
        <div className="sb-brand" onClick={() => navigate("/dashbordADMIN")}>
          <div className="sb-brand-icon">
            <svg width="19" height="19" fill="none" viewBox="0 0 24 24" stroke="white" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z M3.27 6.96L12 12.01l8.73-5.05 M12 22.08V12" /></svg>
          </div>
          <div className="sb-brand-text">
            <span className="sb-brand-name">AirOps</span>
            <span className="sb-brand-sub">ESPACE ADMIN</span>
          </div>
        </div>
        <div className="sb-label">Navigation</div>
        <nav className="sb-nav">
          {navItems.map(item => (
            <NavLink key={item.label} to={item.to} className={({ isActive }) => `sb-nav-item${isActive ? " active" : ""}`} onClick={() => setSidebarMobile(false)}>
              <span className="sb-nav-icon">{item.icon}</span>
              <span className="sb-nav-lbl">{item.label}</span>
              {item.to === "/avisAdmin" && pendingAvis > 0 && <span className="sb-badge">{pendingAvis}</span>}
            </NavLink>
          ))}
        </nav>
      </aside>

      <div className="ha-main">
        <header className="ha-header">
          <div className="ha-hdr-left">
            <button type="button" className="ha-menu-btn" onClick={() => setSidebarMobile(v => !v)}>
              <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path d="M4 6h16M4 12h16M4 18h16" /></svg>
            </button>
            <span className="ha-hdr-title">Historique Administratif</span>
          </div>
          <div className="ha-hdr-right">
            <div className="user-chip">
              <div className="user-info-adm">
                <div className="user-name-adm">{nom}</div>
                <div className="user-role-adm">Administrateur</div>
              </div>
              <div className="user-avatar-adm">{photo ? <img src={photo} alt="p" /> : initials}</div>
            </div>
          </div>
        </header>

        <main className="ha-content">
          <div className="ha-title-row">
            <div>
              <h1 className="ha-page-title">Historique des <span>Missions</span></h1>
              <p className="ha-page-sub">Consultez et exportez l'historique complet des missions par chauffeur, véhicule ou date.</p>
            </div>
          </div>

          <div className="ha-filters-card">
            <div className="ha-filter-group">
              <label className="ha-filter-label">Chauffeur</label>
              <select className="ha-filter-select" value={selCH} onChange={e => setSelCH(e.target.value)}>
                <option value="">Tous les chauffeurs</option>
                {chauffeurs.map(c => <option key={c.id || c._id} value={c.id || c._id}>{c.name}</option>)}
              </select>
            </div>
            <div className="ha-filter-group">
              <label className="ha-filter-label">Véhicule</label>
              <select className="ha-filter-select" value={selV} onChange={e => setSelV(e.target.value)}>
                <option value="">Tous les véhicules</option>
                {vehicules.map(v => <option key={v._id || v.id} value={v._id || v.id}>{v.model} ({v.plate})</option>)}
              </select>
            </div>
            <div className="ha-filter-group">
              <label className="ha-filter-label">Date de la mission</label>
              <input type="date" className="ha-filter-date" value={selDate} onChange={e => { setSelDate(e.target.value); if(e.target.value) setSelMonth(""); }} />
            </div>
            <div className="ha-filter-group">
              <label className="ha-filter-label">Par Mois</label>
              <select className="ha-filter-select" value={selMonth} onChange={e => { setSelMonth(e.target.value); if(e.target.value) setSelDate(""); }}>
                <option value="">Tout l'année</option>
                {MONTHS.map(m => <option key={m.v} value={m.v}>{m.l}</option>)}
              </select>
            </div>
            <button className="ha-btn-search" onClick={loadMissions}>Filtrer</button>
          </div>

          {(currentChauffeur || currentVehicule) && (
            <div className="ha-avail-row">
              {currentChauffeur && (
                <div className="ha-avail-card">
                  <div className="ha-avail-icon blue"><svg width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /></svg></div>
                  <div className="ha-avail-info">
                    <div className="ha-avail-label">Disponibilité Chauffeur</div>
                    <div className="ha-avail-val">{currentChauffeur.name} <span className={`ha-status-pill ${currentChauffeur.availability === 'DISPONIBLE' ? 'dispo' : 'occup'}`}>{currentChauffeur.availability}</span></div>
                  </div>
                </div>
              )}
              {currentVehicule && (
                <div className="ha-avail-card">
                  <div className="ha-avail-icon green"><svg width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><rect x="1" y="3" width="22" height="13" rx="2" ry="2" /><circle cx="7" cy="21" r="2" /><circle cx="17" cy="21" r="2" /></svg></div>
                  <div className="ha-avail-info">
                    <div className="ha-avail-label">Disponibilité Véhicule</div>
                    <div className="ha-avail-val">{currentVehicule.model} <span className={`ha-status-pill ${currentVehicule.status === 'DISPONIBLE' ? 'dispo' : 'occup'}`}>{currentVehicule.status}</span></div>
                  </div>
                </div>
              )}
            </div>
          )}

          <div className="ha-table-card">
            <div className="ha-table-head">
              <span>Réf</span><span>Date Mission</span><span>Date Envoi</span><span>Trajet</span><span>Chauffeur</span><span>Véhicule</span>
            </div>
            {loading ? (
              <div className="ha-empty"><div className="ha-empty-title">Chargement...</div></div>
            ) : missions.length === 0 ? (
              <div className="ha-empty">
                <div className="ha-empty-icon"><svg width="32" height="32" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5"><path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2M9 5a2 2 0 0 0 2 2h2a2 2 0 0 0 2-2M9 5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2" /></svg></div>
                <div className="ha-empty-title">Aucune mission trouvée</div>
                <div className="ha-empty-sub">Ajustez vos filtres pour voir d'autres résultats.</div>
              </div>
            ) : (
              <>
                {paginatedMissions.map(m => (
                  <div key={m._id || m.id} className="ha-table-row">
                    <span className="ha-ref">{m.ref}</span>
                    <span className="ha-date">{m.date} <div style={{fontSize:10, color:'var(--text-muted)'}}>{m.heure}</div></span>
                    <span style={{ fontSize: 11, color: 'var(--text-muted)', fontStyle: 'italic' }}>{m.dateEnvoi || "—"}</span>
                    <span className="ha-trajet">{m.trajet}</span>
                    <div className="ha-user-cell"><div className="ha-avatar-sm">{m.chauffeur ? m.chauffeur[0] : "?"}</div> {m.chauffeur}</div>
                    <span style={{fontSize:12, fontWeight:600}} className="ha-vehicule-cell">{m.vehicule}</span>
                  </div>
                ))}
                <Pagination total={missions.length} page={page} perPage={perPage} onPage={setPage} onPerPage={setPerPage} />
              </>
            )}
          </div>
        </main>

        <footer className="ha-footer">
          <div className="ha-footer-brand">
            <svg width="14" height="14" fill="#22c55e" viewBox="0 0 24 24"><path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4z" /></svg>
            Système de gestion sécurisé — AirOps Transport 2026
          </div>
          <button className="ha-btn-pdf-footer" onClick={() => generateAdminPDF(missions, currentChauffeur, currentVehicule, getPeriodLabel(), airopsLogo)}>
            Exporter l'historique (PDF)
          </button>
        </footer>
      </div>
    </div>
  );
}
