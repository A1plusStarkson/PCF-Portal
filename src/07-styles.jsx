/* ============================= STYLES ============================= */

const CSS = `
  /* Corporate Teal theme (Oct 2026, owner's choice) — #88BDBC pewter teal
     (accents, active states), #254E58 dark slate teal (sidebar, headings,
     primary buttons — white text on it is 9:1), #112D32 deep teal, and warm
     browns #4F4A41 / #6E6658 (text). Very light teal page (#F2F8F8), white
     cards. #88BDBC never carries white text (2:1) — dark text on it.
     Red is kept ONLY as --danger: errors, required marks, delete, overdue. */
  :root {
    /* The portal's one font: Open Sans (loaded in index.html), everywhere
       on screen (owner's instruction, Oct 2026). */
    --font-ui: "Open Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
    --ink: #112d32;
    --ink-2: #1d414a;
    --paper: #f2f8f8;
    --paper-2: #e6f0f0;
    --card: #ffffff;
    --line: #d3e3e3;
    --line-soft: #e6f0f0;
    --row-divider: #b9cfcf;
    --hover: #e3efef;
    --accent: #88bdbc;
    --accent-ink: #112d32;
    --heading: #254e58;
    --text: #3a352d;
    --text-mut: #6e6658;
    --brand: #254e58;
    --brand-dark: #1b3d45;
    --brand-soft: #e6f0f0;
    --mint: #88bdbc;
    --mint-bg: #e3efef;
    --danger: #c0392b;
    --danger-dark: #962d22;
    --amber: #a86b06;
    --amber-bg: #fdf3dc;
    --green: #237a45;
    --green-bg: #e3f3e8;
    --red-bg: #fbeaea;
    --blue-bg: #e8f0fa;
    --blue: #2f64a6;
    --orange: #c2560c;
    --orange-bg: #fdeee2;
    --purple: #6a4fb8;
    --purple-bg: #f0ecfa;
    --shadow-sm: 0 1px 2px rgba(30,43,36,0.05), 0 1px 3px rgba(30,43,36,0.04);
    --shadow-md: 0 6px 18px rgba(30,43,36,0.08);
  }
  * { box-sizing: border-box; }
  /* Anything portalled to <body> (pop-ups, toasts, lists) and every form
     control gets Open Sans too — controls do not inherit a font by default. */
  body, button, input, select, textarea { font-family: var(--font-ui); }
  .pcp-root {
    font-family: var(--font-ui);
    background: var(--paper);
    color: var(--text);
    min-height: 100vh;
    display: flex;
    font-size: 13.5px;
    line-height: 1.45;
  }
  .pcp-root * { font-variant-numeric: tabular-nums; }
  /* Headings in Open Sans too — kept as their own rule so a heading face can
     be reintroduced in one place. */
  .pcp-topbar h1, .pcp-section-title, .pcp-brand-title, .pcp-modal-head h3,
  .pcp-home-title, .pcp-home-section-title, .pcp-home-kicker,
  .pcp-login-hero, .pcp-login-title, .pcp-login-brand-name, .pcf-splash-title {
    font-family: var(--font-ui);
  }
  .pcp-num { font-variant-numeric: tabular-nums; font-feature-settings: "tnum"; }
  .pcp-amt { font-weight: 700; }

  /* ---- Sidebar ---- */
  .pcp-sidebar {
    width: 232px;
    flex-shrink: 0;
    background: linear-gradient(180deg, var(--ink) 0%, var(--ink-2) 100%);
    color: #d9e8df;
    display: flex;
    flex-direction: column;
    padding: 18px 14px;
    position: sticky;
    top: 0;
    height: 100vh;
  }
  .pcp-brand-row {
    display: flex; align-items: center; gap: 10px;
    padding: 4px 6px 18px 6px;
    border-bottom: 1px solid rgba(255,255,255,0.08);
    margin-bottom: 14px;
  }
  .pcp-brand-mark {
    width: 34px; height: 34px; border-radius: 8px;
    background: linear-gradient(135deg, #88bdbc, var(--brand));
    display: flex; align-items: center; justify-content: center;
    color: white; flex-shrink: 0; box-shadow: 0 2px 8px rgba(0,0,0,0.18);
  }
  .pcp-brand-title { font-weight: 700; font-size: 14.5px; color: #fff; letter-spacing: 0.2px; }
  .pcp-brand-sub { font-size: 10.5px; color: #a9c2b3; text-transform: uppercase; letter-spacing: 0.8px; margin-top: 1px; }

  .pcp-nav { display: flex; flex-direction: column; gap: 2px; margin-top: 4px; flex: 1 1 auto; min-height: 0; overflow-y: auto; }
  .pcp-nav::-webkit-scrollbar { width: 6px; }
  .pcp-nav::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.14); border-radius: 3px; }
  /* Sidebar headings — plant names (MANILA, WARNER…) and sections (OVERVIEW,
     APPROVALS, MONITORING, ADMINISTRATION) — clearly larger than the 12.5px
     module names under them (owner's instruction, Oct 2026). */
  .pcp-nav-group-label {
    font-size: 15px; font-weight: 800; letter-spacing: 0.6px; line-height: 1.2; text-transform: uppercase;
    color: #9fbcab; padding: 16px 8px 6px 8px; margin-top: 2px;
  }
  .pcp-nav-group:first-child .pcp-nav-group-label { margin-top: 0; }
  .pcp-nav-item {
    display: flex; align-items: center; gap: 10px;
    padding: 8px 11px 8px 14px; border-radius: 8px; cursor: pointer;
    color: #d2e3d9; font-size: 12.5px; font-weight: 500;
    transition: background 0.12s, color 0.12s;
    border: none; background: transparent; text-align: left; width: 100%;
  }
  .pcp-nav-item:hover { background: rgba(255,255,255,0.06); color: #fff; }
  .pcp-nav-item.active { background: var(--mint-bg); color: var(--ink); font-weight: 700; box-shadow: inset 3px 0 0 var(--brand); }
  .pcp-nav-item svg { flex-shrink: 0; }

  .pcp-sidebar-foot {
    margin-top: auto; padding-top: 14px; border-top: 1px solid rgba(255,255,255,0.08);
  }
  /* Company logos in the sidebar: true colours on a soft light plate (the
     logos are black/red, which a dark sidebar would swallow). */
  .pcp-logos-strip { margin: 8px 2px 6px; padding: 9px 12px; background: #f4faf6; border-radius: 10px; }

  /* <BrandLogos>: the A1+ badge and the Starkson wordmark side by side, sized
     by visual weight (the badge is near-square, the wordmark ~6:1), split by a
     hairline. Transparent PNGs, never stretched: height set, width auto. */
  .pcp-brand-logos { display: flex; align-items: center; justify-content: center; gap: 16px; }
  .pcp-brand-logos img { display: block; width: auto; max-width: 100%; object-fit: contain; }
  .pcp-brand-logos .bl-a1 { height: 44px; }
  .pcp-brand-logos .bl-spi { height: 27px; }
  .pcp-brand-logos .bl-sep { width: 1px; align-self: stretch; margin: 4px 0; background: #d6d9e3; flex-shrink: 0; }
  .pcp-brand-logos.all { flex-wrap: wrap; gap: 14px; }
  .pcp-brand-logos.all .bl-a1 { height: 38px; }
  .pcp-brand-logos.all .bl-spi { height: 22px; }
  .pcp-brand-logos .bl-hamfi { height: 30px; }
  .pcp-brand-logos .bl-rg { height: 36px; border-radius: 5px; }
  .pcp-brand-logos.compact { gap: 10px; }
  .pcp-brand-logos.compact .bl-a1 { height: 32px; }
  .pcp-brand-logos.compact .bl-spi { height: 19px; }

  /* ---- Main ---- */
  .pcp-main { flex: 1; min-width: 0; display: flex; flex-direction: column; }
  .pcp-topbar {
    background: var(--card); border-bottom: 1px solid var(--line); box-shadow: 0 1px 0 var(--line-soft);
    padding: 14px 26px; display: flex; align-items: center; justify-content: space-between;
    position: sticky; top: 0; z-index: 5;
  }
  .pcp-topbar h1 { font-size: 18px; font-weight: 700; margin: 0; letter-spacing: -0.2px; }
  .pcp-topbar-sub { font-size: 12px; color: var(--text-mut); margin-top: 2px; }
  .pcp-content { padding: 22px 26px 60px 26px; }

  .pcp-btn {
    display: inline-flex; align-items: center; gap: 6px;
    padding: 8px 14px; border-radius: 9px; border: 1px solid var(--line);
    background: var(--dm-surface, #fff); color: var(--text); font-size: 12.5px; font-weight: 600;
    cursor: pointer; transition: all 0.12s; white-space: nowrap; box-shadow: var(--shadow-sm);
  }
  .pcp-btn:hover { border-color: var(--mint); background: var(--mint-bg); color: var(--brand-dark); }
  .pcp-btn-primary { background: var(--brand); border-color: var(--brand); color: #fff; box-shadow: 0 2px 6px rgba(37,78,88,0.25); }
  .pcp-btn-primary:hover { background: var(--brand-dark); border-color: var(--brand-dark); color: #fff; }
  .pcp-btn-ghost { border-color: transparent; background: transparent; box-shadow: none; }
  .pcp-btn-ghost:hover { background: var(--paper); }
  .pcp-btn-sm { padding: 5px 10px; font-size: 11.5px; }
  .pcp-btn:disabled { opacity: 0.45; cursor: not-allowed; }
  .pcp-btn-danger { color: var(--danger); }
  .pcp-btn-danger:hover { background: var(--red-bg); border-color: #f1c4c0; }

  .pcp-card {
    background: var(--card); border: 1px solid var(--line); border-radius: 14px; box-shadow: var(--shadow-sm);
  }
  .pcp-card-pad { padding: 18px 20px; }

  .pcp-kpi-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 14px; margin-bottom: 18px; }
  .pcp-kpi {
    background: var(--card); border: 1px solid var(--line); border-radius: 14px;
    padding: 16px 18px; position: relative; overflow: hidden; box-shadow: var(--shadow-sm);
  }
  .pcp-kpi::before { content: ""; position: absolute; left: 0; top: 0; bottom: 0; width: 3px; background: var(--mint); opacity: 0.9; }
  .pcp-kpi-label { font-size: 11px; color: var(--text-mut); font-weight: 600; text-transform: uppercase; letter-spacing: 0.5px; }
  /* Figures in semibold, not extra-bold (owner's instruction, Oct 2026). */
  .pcp-kpi-value { font-size: 22px; font-weight: 700; color: var(--text); margin-top: 6px; letter-spacing: -0.3px; }
  .pcp-kpi-icon {
    position: absolute; right: 14px; top: 14px; width: 30px; height: 30px; border-radius: 8px;
    display: flex; align-items: center; justify-content: center;
  }
  .pcp-kpi-foot { font-size: 11px; margin-top: 6px; color: var(--text-mut); }

  .pcp-section-title { font-size: 14px; font-weight: 700; margin: 0 0 12px 0; display: flex; align-items: center; gap: 8px; }
  .pcp-eyebrow { font-size: 10.5px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.7px; color: var(--brand); margin-bottom: 4px; }

  .pcp-grid-2 { display: grid; grid-template-columns: 1.3fr 1fr; gap: 16px; }
  .pcp-grid-3 { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; }

  table.pcp-table { width: 100%; border-collapse: collapse; font-size: 12.5px; }
  table.pcp-table thead th {
    text-align: left; font-size: 10.5px; text-transform: uppercase; letter-spacing: 0.5px;
    color: var(--brand-dark); font-weight: 700; padding: 10px 12px; border-bottom: 1px solid var(--line);
    background: #e6f0f0; white-space: nowrap; position: sticky; top: 0; z-index: 1;
  }
  /* A visible divider between transactions, every list in the portal
     (owner's instruction, Oct 2026); --row-divider is re-pointed for dark. */
  table.pcp-table tbody td { padding: 10px 12px; border-bottom: 1px solid var(--row-divider); vertical-align: middle; }
  table.pcp-table tbody tr:nth-child(even) td { background: #f9fcfa; }
  table.pcp-table tbody tr:hover td { background: var(--brand-soft); }
  table.pcp-table tbody tr:last-child td { border-bottom: none; }
  .pcp-table-wrap { overflow-x: auto; border-radius: 12px; }
  /* StickyHScroll: the horizontal scrollbar pinned to the bottom of the screen. */
  .pcp-hscroll-bar {
    position: sticky; bottom: 0; z-index: 6; overflow-x: auto; overflow-y: hidden; height: 18px;
    background: var(--card); border-top: 1px solid var(--line); border-radius: 0 0 12px 12px;
  }
  .pcp-hscroll-bar::-webkit-scrollbar { height: 14px; }
  .pcp-hscroll-bar::-webkit-scrollbar-thumb { background: #8fb3a5; border-radius: 7px; border: 3px solid transparent; background-clip: padding-box; }
  .pcp-hscroll-bar::-webkit-scrollbar-thumb:hover { background: #5f8f7d; background-clip: padding-box; }

  .pcp-badge {
    display: inline-flex; align-items: center; gap: 4px; padding: 3px 9px; border-radius: 99px;
    font-size: 10.5px; font-weight: 700; white-space: nowrap; letter-spacing: 0.2px;
  }
  .pcp-badge-green { background: var(--green-bg); color: var(--green); }
  .pcp-badge-amber { background: var(--amber-bg); color: var(--amber); }
  .pcp-badge-red { background: var(--red-bg); color: var(--danger); }
  .pcp-badge-blue { background: var(--blue-bg); color: var(--blue); }
  .pcp-badge-orange { background: var(--orange-bg); color: var(--orange); }
  .pcp-badge-purple { background: var(--purple-bg); color: var(--purple); }
  .pcp-badge-mint { background: var(--mint-bg); color: var(--brand-dark); }
  .pcp-badge-gray { background: #e9f1eb; color: var(--text-mut); }
  /* Approval Module: "For Final Approval of Grace Gan", highlighted yellow. */
  .pcp-badge-grace { background: #fff176; color: #3b2a00; border: 1px solid #e0a800; font-weight: 800; }
  [data-theme="dark"] .pcp-badge-grace { background: #5c4a00; color: #fff3a8; }
  /* Approved Module: a transaction already replenished — the whole row in yellow. */
  /* !important: it must win over the zebra striping on even rows. */
  .pcp-table tr.pcp-row-replenished > td { background: #fff59d !important; }
  .pcp-table tr.pcp-row-replenished:hover > td { background: #ffee58 !important; }
  [data-theme="dark"] .pcp-table tr.pcp-row-replenished > td { background: #4a3d00 !important; }

  .pcp-input, .pcp-select, textarea.pcp-input {
    width: 100%; padding: 9px 11px; border: 1px solid var(--line); border-radius: 9px;
    font-size: 12.5px; background: var(--dm-input, #fff); color: var(--text); font-family: inherit;
  }
  .pcp-input:focus, .pcp-select:focus, textarea.pcp-input:focus { outline: none; border-color: var(--brand); box-shadow: 0 0 0 3px rgba(37,78,88,0.15); }
  .pcp-field { margin-bottom: 12px; }
  .pcp-field label { display: block; font-size: 11.5px; font-weight: 600; color: var(--text); margin-bottom: 5px; }
  /* Required fields, highlighted yellow (owner's instruction, Nov 2026) — the
     Petty Cash Request and Reimbursement forms look and behave alike. */
  .pcp-req > label::after { content: " *"; color: var(--danger); }
  .pcp-req .pcp-input, .pcp-req .pcp-select { background: #fff8d6 !important; border-color: #e8b53a !important; color: #1f2a2e !important; }
  .pcp-req .pcp-input::placeholder { color: #8a8f93; }
  .pcp-req .pcp-select.placeholder { color: #8a8f93 !important; }
  .pcp-req-missing .pcp-input, .pcp-req-missing .pcp-select { border-color: var(--danger) !important; }
  .pcp-field-row { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
  /* Filter area highlight — every module's search / filter bar
     (owner's instruction, Oct 2026). A ring rather than a border, so a bar
     with its own inline borderBottom keeps it; an inline padding wins over
     this default. --blue / --blue-bg are re-pointed for dark mode. */
  .pcp-filterbar {
    background: var(--blue-bg); box-shadow: inset 0 0 0 2px var(--blue);
    border-radius: 10px; padding: 10px 12px;
  }
  @media print { .pcp-filterbar { background: none; box-shadow: none; } .pcp-hscroll-bar { display: none; } }
  /* Filter titles in blue-teal, every module (owner's instruction, Oct 2026):
     field labels inside a filter bar, and the inline .pcp-filter-label ones.
     --dm-filter-title is defined only for the dark theme. */
  .pcp-filterbar label, .pcp-filterbar .pcp-field label, .pcp-filter-label {
    color: var(--dm-filter-title, #0e7490); font-weight: 800;
  }
  .pcp-filter-label { font-size: 11.5px; }

  .pcp-modal-backdrop {
    position: fixed; inset: 0; background: rgba(15,18,30,0.55); display: flex;
    align-items: flex-start; justify-content: center; z-index: 50; padding: 12px; overflow-y: auto;
  }
  .pcp-modal {
    background: var(--dm-surface, #fff); border-radius: 14px; width: 100%; max-width: 620px;
    box-shadow: 0 20px 60px rgba(0,0,0,0.25);
  }
  /* Larger modal the user can resize by dragging <ModalResizeGrip /> in the
     bottom-right corner. Pair with backdropCloseProps() on the backdrop. */
  .pcp-modal.pcp-modal-resizable {
    position: relative; width: min(1200px, 98vw); max-width: 98vw; min-width: min(360px, 96vw);
    max-height: calc(100vh - 24px); min-height: 300px;
    overflow: hidden; display: flex; flex-direction: column;
  }
  .pcp-modal-resizable .pcp-modal-body { flex: 1; min-height: 0; max-height: none; overflow-y: auto; }
  .pcp-modal-grip {
    position: absolute; right: 0; bottom: 0; width: 22px; height: 22px; z-index: 2;
    display: flex; align-items: flex-end; justify-content: flex-end; padding: 0 5px 5px 0;
    cursor: nwse-resize; color: var(--text-mut); touch-action: none;
  }
  .pcp-modal-grip:hover { color: var(--brand); }
  .pcp-modal-head {
    padding: 18px 22px; border-bottom: 1px solid var(--line); display: flex;
    align-items: center; justify-content: space-between;
    /* Drag handle for moving the pop-up (installModalDrag in 02-helpers). */
    cursor: move; touch-action: none;
  }
  .pcp-modal-head :is(button, a, input, select, textarea) { cursor: pointer; }
  .pcp-modal-head :is(input, textarea) { cursor: text; }
  .pcp-modal-head h3 { margin: 0; font-size: 15px; font-weight: 700; }
  .pcp-modal-body { padding: 20px 22px; max-height: calc(100vh - 170px); overflow-y: auto; }
  .pcp-modal-foot { padding: 14px 22px; border-top: 1px solid var(--line); display: flex; justify-content: flex-end; gap: 8px; }

  .pcp-tabs { display: flex; gap: 4px; border-bottom: 1px solid var(--line); margin-bottom: 18px; }
  .pcp-tab {
    padding: 9px 14px; font-size: 12.5px; font-weight: 600; color: var(--text-mut);
    cursor: pointer; border-bottom: 2px solid transparent; margin-bottom: -1px; background: none; border-left:none;border-right:none;border-top:none;
  }
  .pcp-tab.active { color: var(--brand); border-bottom-color: var(--brand); }

  .pcp-empty { text-align: center; padding: 40px 20px; color: var(--text-mut); }
  .pcp-flow {
    display: flex; align-items: stretch; gap: 0; background: var(--ink);
    border-radius: 12px; overflow: hidden; margin-bottom: 18px;
  }
  .pcp-flow-step { flex: 1; padding: 16px 20px; position: relative; color: #fff; }
  .pcp-flow-step + .pcp-flow-step { border-left: 1px solid rgba(255,255,255,0.12); }
  /* A table row that opens its record when clicked. */
  tr.pcp-row-click { cursor: pointer; }
  tr.pcp-row-click:focus-visible { outline: 2px solid var(--brand); outline-offset: -2px; }
  .pcp-flow-click { cursor: pointer; transition: background 0.12s; }
  .pcp-flow-click:hover { background: rgba(255,255,255,0.08); }
  .pcp-flow-label { font-size: 10.5px; text-transform: uppercase; letter-spacing: 0.6px; color: #8fa397; font-weight: 700; }
  .pcp-flow-value { font-size: 19px; font-weight: 600; margin-top: 6px; }
  .pcp-flow-arrow { position: absolute; right: -11px; top: 50%; transform: translateY(-50%); z-index: 2; color: #676f8c; }

  .pcp-liq-line { display: grid; grid-template-columns: 100px 1fr 1.1fr 1fr 0.85fr 100px 32px; gap: 8px; align-items: center; margin-bottom: 8px; }
  .pcp-liq-line-head { display: grid; grid-template-columns: 100px 1fr 1.1fr 1fr 0.85fr 100px 32px; gap: 8px; font-size: 10.5px; text-transform: uppercase; color: var(--text-mut); font-weight: 700; margin-bottom: 8px; letter-spacing: 0.4px;}
  /* Running total for the line editor. The last two tracks match the row grid,
     so the figure sits directly under the Amount inputs. */
  .pcp-liq-line-total { display: grid; grid-template-columns: 1fr 100px 32px; gap: 8px; align-items: center; margin-top: 10px; padding-top: 9px; border-top: 1px solid var(--line); }
  .pcp-liq-line-total .lbl { text-align: right; font-size: 11.5px; font-weight: 700; color: var(--text-mut); text-transform: uppercase; letter-spacing: 0.4px; }
  .pcp-liq-line-total .val { font-weight: 700; font-size: 13.5px; }

  .pcp-voucher-card {
    border: 1px solid var(--line); border-radius: 10px; padding: 12px 14px; cursor: pointer;
    transition: all 0.12s; margin-bottom: 8px;
  }
  .pcp-voucher-card:hover { border-color: var(--brand); }
  .pcp-voucher-card.active { border-color: var(--brand); background: var(--brand-soft); }

  /* ---- Liquidation workspace (Section 25 — maximize screen space) ---- */
  .pcp-liq-full .pcp-content { padding: 14px 18px 48px 18px; }
  table.pcp-table tbody tr.pcp-liq-row { cursor: pointer; }
  /* Replenishment — Ready for Replenishment panel (cut-off chips, selection). */
  .pcp-rr-plant { border: 1px solid var(--line); border-radius: 10px; margin-bottom: 12px; overflow: clip; } /* clip, not hidden: hidden would stop the pinned scrollbar (StickyHScroll) from sticking */
  .pcp-rr-plant-head { display: flex; align-items: center; gap: 12px; flex-wrap: wrap; padding: 9px 12px; background: var(--paper); border-bottom: 1px solid var(--line); }
  table.pcp-table tbody tr.pcp-rr-row { cursor: pointer; }
  table.pcp-table tbody tr.pcp-rr-row.on { background: #fff4f5; }
  .pcp-rr-bar {
    position: sticky; bottom: 10px; z-index: 4; display: flex; align-items: center; gap: 12px; flex-wrap: wrap;
    margin-top: 6px; padding: 10px 14px; border-radius: 10px; background: var(--ink); color: #fff; font-size: 12.5px;
    box-shadow: 0 8px 24px rgba(15,18,30,0.25);
  }
  /* Cash settlement result banner — tone by direction, red only for problems. */
  .pcp-stl-banner { border: 1px solid var(--line); border-left-width: 4px; border-radius: 8px; padding: 11px 13px; }
  .pcp-stl-banner.tone-amber { background: var(--amber-bg); border-color: #efd49a; border-left-color: var(--amber); }
  .pcp-stl-banner.tone-blue  { background: var(--blue-bg);  border-color: #c4d6f0; border-left-color: var(--blue); }
  .pcp-stl-banner.tone-green { background: var(--green-bg); border-color: #b9dfc5; border-left-color: var(--green); }
  .pcp-stl-banner.tone-red   { background: var(--red-bg);   border-color: #f0bcbc; border-left-color: var(--danger); }
  .pcp-stl-banner.tone-gray  { background: var(--paper);    border-left-color: #9aa0ad; }
  .pcp-stl-top { display: flex; justify-content: space-between; align-items: center; gap: 10px; flex-wrap: wrap; }
  .pcp-stl-head { font-size: 14px; font-weight: 700; }
  .pcp-stl-sub { font-size: 12px; color: var(--text-mut); margin-top: 3px; }
  .pcp-stl-sub strong { color: var(--text); }
  .pcp-stl-check { list-style: none; margin: 8px 0 0; padding: 0; display: flex; flex-direction: column; gap: 3px; font-size: 12px; }
  .pcp-stl-check li { display: flex; align-items: center; gap: 7px; color: var(--text-mut); }
  .pcp-stl-check li.ok { color: var(--green); }
  .pcp-stl-check .box { width: 12px; height: 12px; border: 1.5px solid #9aa0ad; border-radius: 3px; display: inline-block; }
  .pcp-stl-due {
    display: inline-flex; align-items: center; gap: 4px; font-size: 11px; font-weight: 600;
    padding: 3px 9px; border-radius: 99px; background: var(--dm-surface, #fff); border: 1px solid var(--line); color: var(--text-mut); white-space: nowrap;
  }
  .pcp-stl-due.soon { color: var(--amber); border-color: #efd49a; }
  .pcp-stl-due.overdue { color: #fff; background: var(--danger); border-color: var(--danger); }
  .pcp-stl-entry { font-size: 11.5px; display: flex; gap: 10px; flex-wrap: wrap; align-items: center; padding: 4px 0; border-bottom: 1px dashed #e9f1eb; }
  .pcp-stl-entry:last-child { border-bottom: none; }
  /* Liquidation worksheet pop-up: wide and tall by default (still resizable). */
  .pcp-modal.pcp-liq-modal { width: min(1600px, 98vw); height: calc(100vh - 24px); }
  .pcp-liq-modal .pcp-modal-body { background: var(--paper); padding: 14px 16px; }
  .pcp-liq-workspace { display: grid; grid-template-columns: 300px minmax(0, 1fr); gap: 14px; align-items: start; }
  /* Freeze panes (useFreezeOffsets, TopBar): under the sticky page header, the
     plant tabs and each module's filter / search bar stay put while the page
     scrolls. A .pcp-freeze block (Replenishment: tabs + Ready header + search)
     freezes a larger area. --topbar-h / --freeze-h are measured by TopBar. */
  .pcp-content > .pcp-tabs { position: sticky; top: var(--topbar-h, 68px); z-index: 4; background: var(--paper); }
  .pcp-content > .pcp-tabs::after { content: ""; position: absolute; left: 0; right: 0; top: calc(100% + 1px); height: 14px; background: var(--paper); }
  .pcp-content .pcp-filterbar { position: sticky; top: calc(var(--topbar-h, 68px) + var(--freeze-h, 0px)); z-index: 3; }
  /* A card holding only filters (Transaction History, Liquidation Aging) sticks
     as a whole — a bar inside it could only stick within that short card. */
  .pcp-content > .pcp-card:has(> .pcp-filterbar):not(:has(table)) { position: sticky; top: calc(var(--topbar-h, 68px) + var(--freeze-h, 0px)); z-index: 3; }
  .pcp-content > .pcp-card:has(> .pcp-filterbar):not(:has(table))::after { content: ""; position: absolute; left: 0; right: 0; top: calc(100% + 1px); height: 16px; background: var(--paper); }
  /* The approval pages scale their content 10%, which scales these offsets too. */
  .pcp-approval-page > .pcp-content > .pcp-tabs { top: calc(var(--topbar-h, 68px) / 1.1); }
  .pcp-approval-page > .pcp-content .pcp-filterbar { top: calc((var(--topbar-h, 68px) + var(--freeze-h, 0px)) / 1.1); }
  .pcp-freeze {
    position: sticky; top: var(--topbar-h, 68px); z-index: 4;
    margin: -22px -26px 0; padding: 22px 26px 0; background: var(--paper);
  }
  .pcp-freeze > .pcp-card { border-bottom-left-radius: 0; border-bottom-right-radius: 0; border-bottom: 0; box-shadow: none; }
  .pcp-freeze + .pcp-card { border-top: 0; border-top-left-radius: 0; border-top-right-radius: 0; }
  .pcp-liq-sticky {
    position: sticky; top: 8px; z-index: 5; background: var(--card, #fff);
    border: 1px solid var(--line); border-radius: 10px; padding: 12px 14px; margin-bottom: 12px;
    box-shadow: 0 1px 4px rgba(20,24,40,0.06);
  }
  .pcp-liq-sticky-grid { display: flex; flex-wrap: wrap; gap: 16px 24px; align-items: center; }
  .pcp-liq-metric .pcp-kpi-label { font-size: 10px; }
  .pcp-liq-metric .pcp-num { font-size: 14px; font-weight: 700; }
  .pcp-collapse { border: 1px solid var(--line); border-radius: 10px; margin-bottom: 12px; overflow: clip; } /* clip: keeps the pinned table scrollbar (StickyHScroll) working */
  .pcp-collapse-head {
    display: flex; align-items: center; justify-content: space-between; gap: 10px;
    padding: 10px 14px; cursor: pointer; background: var(--paper); font-weight: 700; font-size: 12.5px;
    user-select: none;
  }
  .pcp-collapse-head:hover { background: #eef0f5; }
  .pcp-collapse-body { padding: 12px 14px; }
  @media (max-width: 900px) { .pcp-liq-workspace { grid-template-columns: 1fr; } }

  ::-webkit-scrollbar { width: 9px; height: 9px; }
  ::-webkit-scrollbar-thumb { background: #d3d6de; border-radius: 5px; }
  ::-webkit-scrollbar-track { background: transparent; }

  /* Searchable dropdown — every master-data picker (branch, department,
     expense category, tax category, purpose) shares this one look. */
  .pcp-purpose-wrap, .pcp-ss-wrap { position: relative; }
  .pcp-purpose-btn, .pcp-ss-btn {
    display: flex; align-items: center; justify-content: space-between; gap: 8px;
    width: 100%; text-align: left; cursor: pointer;
  }
  .pcp-purpose-btn.placeholder, .pcp-ss-btn.placeholder { color: var(--text-mut); }
  .pcp-ss-btn:disabled { background: #eef6f6; color: var(--text-mut); cursor: not-allowed; }
  .pcp-purpose-pop, .pcp-ss-pop {
    position: absolute; top: calc(100% + 4px); left: 0; right: 0; z-index: 60;
    background: var(--dm-surface, #fff); border: 1px solid var(--line); border-radius: 10px;
    box-shadow: 0 12px 30px rgba(20,20,50,0.16); padding: 8px;
  }
  /* Narrow in-table pickers would clip their own option text, so the popover is
     allowed to grow past the cell it is anchored to. */
  .pcp-ss-pop { min-width: 240px; }
  /* The open list is portalled to <body> (outside .pcp-root), so it carries
     the root's font and colour itself, and sits above modals. */
  .pcp-ss-pop.pcp-ss-pop-fixed {
    z-index: 1200; color: var(--text); font-variant-numeric: tabular-nums;
    font-family: var(--font-ui);
  }
  .pcp-purpose-group, .pcp-ss-group {
    font-size: 10px; font-weight: 700; letter-spacing: 0.5px; text-transform: uppercase;
    color: var(--text-mut); padding: 8px 8px 4px;
  }
  .pcp-purpose-opt, .pcp-ss-opt { font-size: 12.5px; padding: 7px 9px; border-radius: 7px; cursor: pointer; }
  .pcp-purpose-opt:hover, .pcp-ss-opt:hover { background: var(--red-bg); }
  .pcp-purpose-opt.active, .pcp-ss-opt.active { background: var(--brand); color: #fff; }
  .pcp-ss-opt-hint { font-size: 10.5px; color: var(--text-mut); }
  .pcp-ss-opt.active .pcp-ss-opt-hint { color: rgba(255,255,255,0.8); }
  /* Keyboard-highlighted row of the Expense autocomplete. */
  .pcp-ss-opt.hover { background: var(--red-bg); }
  /* Liquidation expense lines: "Best match" in the suggestion list and the
     "Auto" tag on a category the system filled in from the description. */
  .pcp-exp-best {
    margin-left: 6px; font-size: 9.5px; font-weight: 700; letter-spacing: 0.3px; text-transform: uppercase;
    padding: 1px 6px; border-radius: 999px; background: var(--brand); color: #fff; vertical-align: 1px;
  }
  .pcp-ss-opt.active .pcp-exp-best { background: #fff; color: var(--brand); }
  .pcp-exp-auto {
    position: absolute; top: -7px; right: 8px; pointer-events: none;
    font-size: 9px; font-weight: 700; letter-spacing: 0.4px; text-transform: uppercase;
    padding: 0 6px; line-height: 14px; border-radius: 999px; background: var(--brand); color: #fff;
  }

  /* Inline document previews (checker / approver read the receipt in place) */
  .pcp-doc-gallery { display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 10px; }
  .pcp-doc-tile { border: 1px solid var(--line); border-radius: 9px; overflow: hidden; background: var(--dm-surface, #fff); }
  .pcp-doc-tile-head {
    display: flex; align-items: center; gap: 7px; padding: 7px 9px;
    border-bottom: 1px solid var(--line); background: #f8f9fc;
  }
  .pcp-doc-tile-name {
    font-size: 11.5px; font-weight: 600; min-width: 0; flex: 1;
    overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
  }
  .pcp-doc-frame { background: #eef6f6; display: block; }
  .pcp-doc-frame img { display: block; width: 100%; max-height: 260px; object-fit: contain; }
  .pcp-doc-frame iframe { display: block; width: 100%; height: 260px; border: none; }
  .pcp-doc-frame a { display: block; cursor: zoom-in; }
  .pcp-doc-gallery-lg { grid-template-columns: repeat(auto-fit, minmax(min(420px, 100%), 1fr)); gap: 14px; }
  .pcp-doc-gallery-lg .pcp-doc-frame img { max-height: 640px; }
  .pcp-doc-gallery-lg .pcp-doc-frame iframe { height: 640px; }
  /* Extra large (Approval Module): one or two documents per row, near
     full-height, for checking before approval. */
  .pcp-doc-gallery-xl { grid-template-columns: repeat(auto-fit, minmax(min(560px, 100%), 1fr)); gap: 16px; }
  .pcp-doc-gallery-xl .pcp-doc-frame img { max-height: max(520px, 78vh); }
  .pcp-doc-gallery-xl .pcp-doc-frame iframe { height: max(520px, 78vh); }
  /* Zoomed image: scrolls inside a fixed-height frame; aspect ratio kept. */
  .pcp-doc-frame.zoomed { overflow: auto; height: 640px; }
  .pcp-doc-gallery-xl .pcp-doc-frame.zoomed { height: max(520px, 78vh); }
  .pcp-doc-frame.zoomed img { max-height: none; margin: 0 auto; }
  .pcp-doc-zoombar { display: inline-flex; align-items: center; gap: 2px; margin-left: 4px; }
  .pcp-doc-zoombar button { border: 1px solid var(--line); background: var(--dm-surface, #fff); border-radius: 6px; height: 24px; min-width: 24px; padding: 0 6px; cursor: pointer; display: inline-flex; align-items: center; justify-content: center; font-size: 10.5px; font-weight: 600; color: var(--text); }
  .pcp-doc-zoombar button:hover { border-color: var(--brand); color: var(--brand); }
  .pcp-doc-zoombar button:disabled { opacity: 0.4; cursor: default; }
  .pcp-doc-zoomval { font-size: 10.5px; color: var(--text-mut); min-width: 34px; text-align: center; }
  /* FLOAT (pop-out Expense Details): one highlight wherever it appears —
     light yellow, bold, amber edge — distinct from every status colour. */
  .pcp-btn.pcp-btn-float { background: #fff3c4; border-color: #e8b53a; color: #6b4a07; font-weight: 800; letter-spacing: 0.2px; }
  .pcp-btn.pcp-btn-float:hover { background: #ffe9a0; border-color: #d39c1c; color: #5a3d04; }
  .pcp-btn.pcp-btn-float.on { background: #e8b53a; border-color: #c9930f; color: #3d2a03; }
  [data-theme="dark"] .pcp-btn.pcp-btn-float { background: #4a3a10; border-color: #c9930f; color: #ffe08a; }
  [data-theme="dark"] .pcp-btn.pcp-btn-float.on { background: #c9930f; color: #1d1402; }
  /* Liquidation worksheet Upload beside Export to Excel: solid yellow, bold,
     larger icon — the most visible button in the bar. */
  .pcp-btn.pcp-btn-upload { background: #ffd43b; border: 2px solid #e0a800; color: #3d2a03; font-weight: 800; font-size: 13px; letter-spacing: 0.4px; padding: 6px 14px; }
  .pcp-btn.pcp-btn-upload:hover { background: #ffc107; border-color: #c99600; color: #2a1d02; }
  /* Approval Module: TOTAL uploaded documents — the header metric, the
     section badge and the queue column. */
  .pcp-liq-metric.pcp-doc-total { background: #fff3c4; border: 2px solid #e8b53a; border-radius: 8px; padding: 4px 12px; }
  .pcp-doc-total .pcp-kpi-label { color: #6b4a07; font-weight: 800; }
  .pcp-doc-total-num { display: flex; align-items: center; gap: 5px; font-size: 20px; font-weight: 800; color: #3d2a03; font-variant-numeric: tabular-nums; }
  .pcp-doc-total-chip { display: inline-flex; align-items: center; gap: 4px; background: #fff3c4; border: 1px solid #e8b53a; color: #5a3d04; border-radius: 999px; padding: 1px 8px; font-size: 11.5px; font-weight: 800; font-variant-numeric: tabular-nums; }
  .pcp-doc-total-chip.lg { font-size: 12.5px; padding: 2px 10px; letter-spacing: 0.3px; }
  [data-theme="dark"] .pcp-liq-metric.pcp-doc-total, [data-theme="dark"] .pcp-doc-total-chip { background: #4a3a10; border-color: #c9930f; }
  [data-theme="dark"] .pcp-doc-total .pcp-kpi-label, [data-theme="dark"] .pcp-doc-total-num, [data-theme="dark"] .pcp-doc-total-chip { color: #ffe08a; }
  /* Login Successful pop-up (LoginSuccessModal) — Corporate Teal. A light
     backdrop that never locks the portal; a bar runs down the 4 s auto-close. */
  .pcp-loginpop-backdrop {
    position: fixed; inset: 0; z-index: 1700; display: flex; align-items: center; justify-content: center;
    padding: 16px; background: rgba(12,24,27,0.30); animation: pcp-batchpop-fade 0.2s ease-out both;
  }
  .pcp-loginpop {
    position: relative; overflow: hidden; width: min(400px, 100%); text-align: center; border-radius: 18px;
    padding: 26px 24px 22px; background: #ffffff; color: #3a352d; border: 1px solid #d3e3e3;
    box-shadow: 0 24px 54px rgba(17,45,50,0.30); animation: pcp-batchpop-in 0.32s cubic-bezier(.2,.9,.3,1.15) both;
  }
  .pcp-loginpop-check {
    width: 56px; height: 56px; margin: 0 auto 10px; border-radius: 50%; display: flex; align-items: center; justify-content: center;
    color: #fff; background: radial-gradient(circle at 35% 30%, #4f8f93, #254e58 70%); box-shadow: 0 0 0 6px rgba(136,189,188,0.30);
    animation: pcp-loginpop-check 0.5s 0.15s cubic-bezier(.2,.9,.3,1.3) both;
  }
  .pcp-loginpop-kicker { font-family: var(--font-ui); font-size: 13px; font-weight: 800; letter-spacing: 1.4px; text-transform: uppercase; color: #1f7a4a; }
  .pcp-loginpop-hello { font-family: var(--font-ui); font-size: 20px; font-weight: 800; color: #254e58; margin-top: 6px; overflow-wrap: anywhere; }
  .pcp-loginpop-lead { font-size: 13px; color: #6e6658; margin-top: 2px; }
  .pcp-loginpop-details {
    display: grid; grid-template-columns: max-content minmax(0, 1fr); gap: 6px 14px; margin: 16px 0 0; text-align: left;
    padding: 12px 14px; border-radius: 10px; background: #f2f8f8; border: 1px solid #d3e3e3; font-size: 12.5px;
  }
  .pcp-loginpop-details dt { color: #6e6658; font-weight: 600; }
  .pcp-loginpop-details dd { margin: 0; font-weight: 800; color: #254e58; overflow-wrap: anywhere; }
  .pcp-loginpop-wish { margin-top: 14px; font-size: 13.5px; font-weight: 700; color: #3a352d; }
  .pcp-loginpop-btn {
    margin-top: 16px; display: inline-flex; align-items: center; gap: 6px; padding: 10px 26px; border-radius: 10px; cursor: pointer;
    font: inherit; font-size: 13.5px; font-weight: 800; letter-spacing: 0.6px; text-transform: uppercase;
    color: #fff; background: #254e58; border: 1px solid #254e58; box-shadow: 0 6px 14px rgba(37,78,88,0.30); transition: background 0.15s;
  }
  .pcp-loginpop-btn:hover { background: #112d32; }
  .pcp-loginpop-btn:focus-visible { outline: 3px solid #88bdbc; outline-offset: 3px; }
  .pcp-loginpop-timer {
    position: absolute; left: 0; bottom: 0; height: 4px; width: 100%; background: #88bdbc; transform-origin: left;
    animation: pcp-loginpop-timer 4s linear both;
  }
  @keyframes pcp-loginpop-check { from { opacity: 0; transform: scale(0.3) rotate(-25deg); } to { opacity: 1; transform: none; } }
  @keyframes pcp-loginpop-timer { from { transform: scaleX(1); } to { transform: scaleX(0); } }
  [data-theme="dark"] .pcp-loginpop { background: #132327; color: #e2ecec; border-color: #273f44; }
  [data-theme="dark"] .pcp-loginpop-hello, [data-theme="dark"] .pcp-loginpop-details dd { color: #a9d4d3; }
  [data-theme="dark"] .pcp-loginpop-kicker { color: #62c68b; }
  [data-theme="dark"] .pcp-loginpop-lead, [data-theme="dark"] .pcp-loginpop-details dt { color: #9db4b5; }
  [data-theme="dark"] .pcp-loginpop-details { background: #0c181b; border-color: #273f44; }
  [data-theme="dark"] .pcp-loginpop-wish { color: #e2ecec; }
  [data-theme="dark"] .pcp-loginpop-btn { background: #357a80; border-color: #357a80; }
  /* Login ring: the user card in the sidebar pulses a teal ring for ~3 s and
     shows a check badge (App adds .pcp-login-fx right after sign-in). */
  .pcp-login-fx .pcp-user-card { position: relative; animation: pcp-login-ring 1.05s ease-out 3; }
  .pcp-login-fx .pcp-user-card::after {
    content: "\\2713"; position: absolute; top: -7px; right: -7px; width: 20px; height: 20px; border-radius: 50%;
    display: flex; align-items: center; justify-content: center; font-size: 12px; font-weight: 900;
    color: #112d32; background: #88bdbc; box-shadow: 0 0 0 2px #ffffff; animation: pcp-loginpop-check 0.45s ease-out both;
  }
  @keyframes pcp-login-ring {
    0% { box-shadow: 0 0 0 0 rgba(136,189,188,0.85); }
    100% { box-shadow: 0 0 0 12px rgba(136,189,188,0); }
  }
  @media (prefers-reduced-motion: reduce) {
    .pcp-loginpop-backdrop, .pcp-loginpop, .pcp-loginpop-check, .pcp-loginpop-timer { animation: none; }
    .pcp-loginpop-timer { display: none; }
    .pcp-login-fx .pcp-user-card { animation: none; box-shadow: 0 0 0 3px #88bdbc; }
    .pcp-login-fx .pcp-user-card::after { animation: none; }
  }
  /* Batch Approval Success pop-up (BatchApprovalSuccessModal, 23-approvals.jsx):
     pale yellow card, medium-yellow border, dark text, green check; centred,
     scrolls inside itself on short screens. */
  .pcp-batchpop-backdrop {
    position: fixed; inset: 0; z-index: 1600; display: flex; align-items: center; justify-content: center;
    padding: 16px; background: rgba(20,28,22,0.38); animation: pcp-batchpop-fade 0.2s ease-out both;
  }
  .pcp-batchpop {
    width: min(460px, 100%); max-height: calc(100vh - 32px); overflow-y: auto; border-radius: 16px;
    background: #fff8d6; border: 2px solid #e8c547; color: #2a2414;
    box-shadow: 0 22px 50px rgba(60,45,0,0.28), 0 2px 0 rgba(255,255,255,0.6) inset;
    animation: pcp-batchpop-in 0.32s cubic-bezier(.2,.9,.3,1.15) both;
  }
  .pcp-batchpop-head {
    padding: 16px 22px; border-bottom: 1px solid #f0d978; background: #fdeea4; border-radius: 14px 14px 0 0;
    font-family: var(--font-ui); font-size: 16px; font-weight: 800; letter-spacing: 0.8px; text-transform: uppercase; color: #3d2f00;
  }
  .pcp-batchpop-body { padding: 18px 22px 6px; }
  .pcp-batchpop-greet { font-size: 17px; font-weight: 800; color: #2a2414; }
  .pcp-batchpop-lead { font-size: 13.5px; font-weight: 700; margin: 4px 0 14px; color: #3d3418; }
  .pcp-batchpop-details {
    display: grid; grid-template-columns: max-content minmax(0, 1fr); gap: 7px 18px; margin: 0;
    padding: 12px 14px; border-radius: 10px; background: rgba(255,255,255,0.65); border: 1px solid #f0d978; font-size: 13px;
  }
  .pcp-batchpop-details dt { color: #6b5a1e; font-weight: 600; }
  .pcp-batchpop-details dd { margin: 0; font-weight: 800; color: #2a2414; overflow-wrap: anywhere; }
  .pcp-batchpop-ok { display: flex; gap: 8px; align-items: flex-start; margin-top: 14px; font-size: 13px; font-weight: 700; color: #1d5c34; }
  .pcp-batchpop-ok svg { color: #1f8f4e; flex-shrink: 0; margin-top: 1px; }
  /* Thank-you note: a warm gold-accented strip under the result. */
  .pcp-batchpop-thanks {
    display: flex; gap: 8px; align-items: flex-start; margin-top: 12px; padding: 10px 12px; border-radius: 10px;
    background: #fdeaa0; border-left: 4px solid #e0a526; font-size: 13px; font-weight: 700; line-height: 1.5; color: #4a3800;
  }
  .pcp-batchpop-thanks > span:first-child { flex-shrink: 0; }
  .pcp-batchpop-foot { display: flex; justify-content: flex-end; padding: 14px 22px 18px; }
  .pcp-batchpop-btn {
    font: inherit; font-size: 14px; font-weight: 800; letter-spacing: 0.8px; padding: 11px 24px; border-radius: 10px; cursor: pointer;
    color: #3b2a00; background: linear-gradient(180deg, #f7d983, #e0a526); border: 1px solid #c9930f;
    box-shadow: 0 6px 14px rgba(160,110,0,0.28); transition: transform 0.15s, box-shadow 0.15s;
  }
  .pcp-batchpop-btn:hover { transform: translateY(-1px); box-shadow: 0 9px 18px rgba(160,110,0,0.32); }
  .pcp-batchpop-btn:focus-visible { outline: 3px solid #2a2414; outline-offset: 3px; }
  @keyframes pcp-batchpop-fade { from { opacity: 0; } to { opacity: 1; } }
  @keyframes pcp-batchpop-in { from { opacity: 0; transform: translateY(14px) scale(0.96); } to { opacity: 1; transform: none; } }
  @media (max-width: 480px) {
    .pcp-batchpop-details { grid-template-columns: minmax(0, 1fr); gap: 2px; }
    .pcp-batchpop-details dd { margin-bottom: 6px; }
  }
  @media (prefers-reduced-motion: reduce) {
    .pcp-batchpop-backdrop, .pcp-batchpop { animation: none; }
  }
  /* Upload status pop-ups (ToastHost). */
  .pcp-toasts { position: fixed; top: 16px; left: 50%; transform: translateX(-50%); z-index: 2000; display: flex; flex-direction: column; gap: 8px; width: min(520px, calc(100vw - 32px)); pointer-events: none; }
  .pcp-toast { pointer-events: auto; display: flex; align-items: flex-start; gap: 10px; padding: 12px 12px 12px 14px; border-radius: 10px; border: 2px solid; background: #fff; box-shadow: 0 12px 32px rgba(15,18,30,0.28); animation: pcpToastIn 0.18s ease; }
  .pcp-toast-success { border-color: #1f8f4e; background: #eaf7ef; color: #11532d; }
  .pcp-toast-error { border-color: #c62828; background: #fdecec; color: #7f1414; }
  .pcp-toast-warning { border-color: #e0a800; background: #fff6d6; color: #5a3d04; }
  .pcp-toast-icon { flex-shrink: 0; margin-top: 1px; }
  .pcp-toast-title { font-weight: 800; font-size: 13.5px; }
  .pcp-toast-detail { font-size: 12px; margin-top: 2px; line-height: 1.4; word-break: break-word; }
  /* Upload status window (UploadStatusHost) — bottom right, above modals. */
  .pcp-upl-host { position: fixed; right: 16px; bottom: 16px; z-index: 1400; display: flex; flex-direction: column; gap: 10px; width: min(380px, calc(100vw - 32px)); font-family: var(--font-ui); }
  .pcp-upl { background: var(--dm-surface, #fff); color: var(--text); border: 2px solid var(--line); border-radius: 12px; box-shadow: 0 12px 32px rgba(0,0,0,0.22); overflow: hidden; }
  .pcp-upl-busy { border-color: #2f64a6; }
  .pcp-upl-ok { border-color: #1f8f4e; }
  .pcp-upl-fail { border-color: #c62828; }
  .pcp-upl-head { display: flex; align-items: flex-start; gap: 9px; padding: 10px 10px 8px 12px; }
  .pcp-upl-busy .pcp-upl-head { background: #e8f0fa; color: #1d4677; }
  .pcp-upl-ok .pcp-upl-head { background: #eaf7ef; color: #11532d; }
  .pcp-upl-fail .pcp-upl-head { background: #fdecec; color: #7f1414; }
  .pcp-upl-title { font-weight: 700; font-size: 13px; }
  .pcp-upl-sub { font-size: 11px; opacity: 0.8; margin-top: 1px; }
  .pcp-upl-list { max-height: 260px; overflow-y: auto; padding: 4px 6px 6px; }
  .pcp-upl-row { display: flex; align-items: flex-start; gap: 8px; padding: 6px; border-bottom: 1px solid var(--line-soft); font-size: 12px; }
  .pcp-upl-row:last-child { border-bottom: none; }
  .pcp-upl-ico { flex-shrink: 0; margin-top: 2px; }
  .pcp-upl-row.ok .pcp-upl-ico { color: #1f8f4e; }
  .pcp-upl-row.fail .pcp-upl-ico { color: #c62828; }
  .pcp-upl-row.uploading .pcp-upl-ico { color: #2f64a6; }
  .pcp-upl-name { font-weight: 600; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .pcp-upl-state { font-size: 11px; color: var(--text-mut); }
  .pcp-upl-row.fail .pcp-upl-state { color: #c62828; font-weight: 600; }
  .pcp-spin { animation: pcp-spin 0.9s linear infinite; }
  @keyframes pcp-spin { to { transform: rotate(360deg); } }
  [data-theme="dark"] .pcp-upl-busy .pcp-upl-head { background: #182a40; color: #82b2ec; }
  [data-theme="dark"] .pcp-upl-ok .pcp-upl-head { background: #173424; color: #62c68b; }
  [data-theme="dark"] .pcp-upl-fail .pcp-upl-head { background: #3a1f1d; color: #f29a91; }
  /* Drag-and-drop upload area (FileDropZone). */
  .pcp-dropzone { position: relative; }
  .pcp-dropzone-veil {
    position: absolute; inset: 0; z-index: 30; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 8px;
    border: 3px dashed #e0a800; border-radius: 12px; background: rgba(255, 244, 196, 0.88); color: #5a3d04;
    font-weight: 700; font-size: 15px; pointer-events: none; text-align: center; padding: 12px;
  }
  [data-theme="dark"] .pcp-dropzone-veil { background: rgba(58, 49, 20, 0.9); color: #ffe08a; }
  /* Replenishment: "approved by Grace Gan" notice at the top of the module. */
  .pcp-approval-note { display: flex; align-items: center; gap: 12px; margin: 0 0 12px; padding: 14px 18px; border-radius: 10px; border: 2px solid #e0a800; background: #fff176; color: #3b2a00; font-size: 18px; font-weight: 600; line-height: 1.35; }
  .pcp-approval-note svg { color: #8a6100; }
  [data-theme="dark"] .pcp-approval-note { background: #5c4a00; border-color: #e0a800; color: #fff3a8; }
  /* Yellow note beside a page title (Approved Module). */
  .pcp-title-note { display: inline-flex; align-items: center; gap: 6px; margin-left: 12px; padding: 4px 12px; vertical-align: middle; border-radius: 8px; border: 2px solid #e0a800; background: #fff176; color: #c62828; font-size: 14px; font-weight: 800; letter-spacing: 0; text-transform: none; }
  .pcp-title-note svg { color: #c62828; }
  [data-theme="dark"] .pcp-title-note, [data-theme="dark"] .pcp-title-note svg { background: #5c4a00; color: #ff8a80; }
  [data-theme="dark"] .pcp-approval-note svg { color: #ffd84d; }
  .pcp-drop-hint { font-size: 11px; color: var(--text-mut); }
  .pcp-toast-x { flex-shrink: 0; border: none; background: transparent; color: inherit; cursor: pointer; padding: 2px; opacity: 0.7; }
  .pcp-toast-x:hover { opacity: 1; }
  @keyframes pcpToastIn { from { opacity: 0; transform: translateY(-8px); } to { opacity: 1; transform: none; } }
  [data-theme="dark"] .pcp-toast-success { background: #173826; color: #c9f0d6; }
  [data-theme="dark"] .pcp-toast-error { background: #4a1919; color: #ffd6d6; }
  [data-theme="dark"] .pcp-toast-warning { background: #4a3a10; color: #ffe8a8; }
  /* Document preview: ROTATE (blue) and SAVE FILE (green) — large, bold and
     coloured so they read at a glance beside each uploaded file. */
  .pcp-btn.pcp-btn-rotate { background: #e3efff; border: 2px solid #2f6fd6; color: #154a9e; font-weight: 800; font-size: 12.5px; letter-spacing: 0.3px; padding: 6px 12px; }
  .pcp-btn.pcp-btn-rotate:hover:not(:disabled) { background: #cfe2ff; border-color: #1f58b5; }
  .pcp-btn.pcp-btn-savefile { background: #1f8f4e; border: 2px solid #156b39; color: #fff; font-weight: 800; font-size: 12.5px; letter-spacing: 0.3px; padding: 6px 14px; }
  .pcp-btn.pcp-btn-savefile:hover:not(:disabled) { background: #177a41; }
  .pcp-btn.pcp-btn-savefile:disabled { background: #b9d8c5; border-color: #9cc4ac; color: #f4fbf6; cursor: default; }
  [data-theme="dark"] .pcp-btn.pcp-btn-rotate { background: #1b2f4f; border-color: #5b95f0; color: #cfe0ff; }
  [data-theme="dark"] .pcp-btn.pcp-btn-savefile:disabled { background: #284a36; border-color: #335c44; color: #9fbcab; }
  .pcp-btn.pcp-btn-upload.pcp-btn-addline { font-size: 14px; padding: 9px 18px; border-radius: 10px; }
  [data-theme="dark"] .pcp-btn.pcp-btn-upload { background: #f5c518; border-color: #ffd43b; color: #1d1402; }
  .pcp-doc-gallery-bar { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; margin: 0 0 10px; font-size: 12px; color: var(--text-mut); }
  .pcp-doc-gallery-bar > span:first-child { font-weight: 600; }
  .pcp-doc-seg { display: inline-flex; border: 1px solid var(--line); border-radius: 7px; overflow: hidden; margin-left: auto; }
  .pcp-doc-seg button { border: none; background: var(--dm-surface, #fff); padding: 5px 10px; font-size: 11.5px; font-weight: 600; color: var(--text-mut); cursor: pointer; }
  .pcp-doc-seg button + button { border-left: 1px solid var(--line); }
  .pcp-doc-seg button.on { background: var(--brand); color: #fff; }
  .pcp-lightbox { position: fixed; inset: 0; z-index: 950; background: rgba(12,22,17,0.82); display: flex; align-items: center; justify-content: center; padding: 16px; }
  .pcp-lightbox-panel { width: min(1400px, 100%); height: 100%; display: flex; flex-direction: column; background: var(--dm-surface, #fff); border-radius: 12px; overflow: hidden; box-shadow: 0 24px 60px rgba(0,0,0,0.4); }
  .pcp-lightbox-head { display: flex; align-items: center; gap: 8px; padding: 10px 14px; border-bottom: 1px solid var(--line); flex-wrap: wrap; }
  .pcp-lightbox-name { font-weight: 700; font-size: 13.5px; flex: 1; min-width: 120px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .pcp-lightbox-count { font-size: 12px; font-weight: 700; color: var(--text-mut); font-variant-numeric: tabular-nums; }
  .pcp-lightbox-body { flex: 1; min-height: 0; display: flex; flex-direction: column; }
  .pcp-lightbox-tools { display: flex; align-items: center; gap: 6px; padding: 8px 14px; border-bottom: 1px solid var(--line); flex-wrap: wrap; }
  .pcp-lightbox-stage { flex: 1; min-height: 0; background: #e9efeb; display: flex; align-items: center; justify-content: center; overflow: hidden; }
  .pcp-lightbox-stage.zoomed { overflow: auto; display: block; text-align: center; }
  .pcp-lightbox-stage img { max-width: 100%; max-height: 100%; object-fit: contain; display: block; margin: 0 auto; }
  .pcp-lightbox-stage iframe { width: 100%; height: 100%; border: none; display: block; }
  .pcp-lightbox-msg { font-size: 13px; color: var(--text-mut); padding: 24px; text-align: center; }
  .pcp-lightbox-foot { border-top: 1px solid var(--line); max-height: 30vh; overflow: auto; }
  [data-theme="dark"] .pcp-lightbox-stage { background: #1b2420; }
  .pcp-doc-frame .pcp-doc-none { padding: 22px 14px; text-align: center; font-size: 11.5px; color: var(--text-mut); }

  /* ---- Notifications & role ---- */
  .pcp-notif-dot {
    position: absolute; top: 1px; right: 1px; min-width: 15px; height: 15px; padding: 0 3px;
    background: var(--brand); color: #fff; border-radius: 99px; font-size: 9px; font-weight: 800;
    display: flex; align-items: center; justify-content: center; line-height: 1;
  }
  .pcp-notif-panel {
    position: absolute; right: 0; top: calc(100% + 8px); width: 340px; background: var(--dm-surface, #fff);
    border: 1px solid var(--line); border-radius: 12px; box-shadow: 0 16px 44px rgba(0,0,0,0.18);
    z-index: 60; overflow: hidden;
  }
  .pcp-notif-head { padding: 12px 16px; border-bottom: 1px solid var(--line); display: flex; align-items: center; justify-content: space-between; }
  .pcp-notif-list { max-height: 400px; overflow-y: auto; }
  .pcp-notif-item { display: flex; gap: 10px; padding: 11px 16px; border-bottom: 1px solid #f0f1f4; cursor: pointer; }
  .pcp-notif-item:hover { background: #f7fbf8; }
  .pcp-notif-item:last-child { border-bottom: none; }
  .pcp-notif-ic { width: 28px; height: 28px; border-radius: 7px; display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
  /* Requestor liquidation reminders: a large bell with its count beside it. */
  .pcp-reminder-bell {
    display: flex; align-items: center; gap: 8px; padding: 8px 14px 8px 12px; background: var(--dm-surface, #fff);
    border: 2px solid; border-radius: 12px; cursor: pointer; font-family: inherit;
    box-shadow: 0 2px 8px rgba(0,0,0,0.08);
  }
  .pcp-reminder-bell:hover { background: #f7fbf8; }
  .pcp-reminder-count {
    min-width: 26px; height: 26px; padding: 0 7px; border-radius: 99px; color: #fff;
    font-size: 14px; font-weight: 800; display: flex; align-items: center; justify-content: center;
  }
  .pcp-reminder-panel { width: min(640px, calc(100vw - 32px)); }
  .pcp-reminder-list { max-height: 420px; overflow: auto; }
  .pcp-reminder-pill { display: inline-block; padding: 3px 8px; border-radius: 99px; font-size: 11px; font-weight: 700; white-space: nowrap; }
  .pcp-role-badge {
    display: flex; align-items: center; gap: 6px; padding: 7px 10px; margin: 0 6px 10px 6px;
    background: rgba(255,255,255,0.06); border-radius: 8px; color: #d9e8df; font-size: 11.5px; font-weight: 600;
  }
  .pcp-user-card { padding: 8px 10px; margin: 0 6px 8px 6px; background: rgba(255,255,255,0.06); border-radius: 8px; }
  .pcp-user-name { color: #fff; font-size: 12.5px; font-weight: 700; }
  .pcp-user-card .pcp-role-badge { margin: 4px 0 0 0; }
  .pcp-user-row {
    display: flex; align-items: center; gap: 6px; padding: 6px 8px 6px 10px; margin: 0 6px 10px 6px;
    background: rgba(255,255,255,0.04); border-radius: 8px;
  }
  .pcp-theme-toggle { display: flex; gap: 2px; margin: 6px 6px 4px; padding: 2px; border-radius: 8px; background: rgba(255,255,255,0.06); }
  .pcp-theme-toggle button {
    flex: 1; display: flex; align-items: center; justify-content: center; height: 24px; min-width: 20px;
    border: none; border-radius: 6px; background: transparent; color: #a9c2b3; cursor: pointer;
  }
  .pcp-theme-toggle button:hover { color: #fff; background: rgba(255,255,255,0.08); }
  .pcp-theme-toggle button.on { background: rgba(255,255,255,0.16); color: #fff; }
  .pcp-user-email { flex: 1; min-width: 0; color: #8fa397; font-size: 11px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .pcp-kpi-click { cursor: pointer; transition: border-color 0.12s, box-shadow 0.12s; }
  .pcp-kpi-click:hover { border-color: var(--brand); box-shadow: 0 4px 14px rgba(37,78,88,0.10); }
  .pcp-kpi-click.active { border-color: var(--brand); box-shadow: inset 0 -3px 0 var(--brand); background: var(--brand-soft); }

  /* ---- Login ---- */
  .pcp-login-wrap { flex: 1; display: flex; align-items: center; justify-content: center; padding: 24px; min-height: 100vh; }
  .pcp-login-card {
    width: 100%; max-width: 380px; background: var(--card); border: 1px solid var(--line);
    border-radius: 14px; box-shadow: 0 18px 50px rgba(15,18,30,0.12); overflow: hidden;
  }
  .pcp-login-head { background: var(--ink); color: #fff; padding: 22px 24px; }
  .pcp-login-head .pcp-brand-mark { margin-bottom: 12px; }
  .pcp-login-title { font-size: 16px; font-weight: 700; }
  .pcp-login-sub { font-size: 11.5px; color: #8fa397; margin-top: 3px; }
  .pcp-login-body { padding: 22px 24px; }
  .pcp-login-err { background: var(--red-bg); color: var(--danger); font-size: 12px; padding: 9px 12px; border-radius: 8px; margin-bottom: 12px; }
  .pcp-login-ok { background: var(--green-bg); color: var(--green); font-size: 12px; padding: 9px 12px; border-radius: 8px; margin-bottom: 12px; }
  .pcp-login-foot { font-size: 11px; color: var(--text-mut); text-align: center; margin-top: 14px; }

  /* Sign-in page: brand panel + form, stacked on narrow screens. */
  /* ---- Liquidation alarm bell (25-liq-alarms.jsx) ---- */
  .pcp-alarm-bell.ringing svg { animation: pcp-bell-ring 2.4s ease-in-out infinite; transform-origin: 50% 8%; }
  .pcp-alarm-bell.critical { animation: pcp-bell-pulse 1.6s ease-out infinite; }
  @keyframes pcp-bell-ring { 0%, 55%, 100% { transform: rotate(0); } 5% { transform: rotate(16deg); } 12% { transform: rotate(-14deg); } 19% { transform: rotate(11deg); } 26% { transform: rotate(-8deg); } 33% { transform: rotate(5deg); } 40% { transform: rotate(-3deg); } }
  @keyframes pcp-bell-pulse { 0% { box-shadow: 0 0 0 0 rgba(192,57,43,0.45); } 100% { box-shadow: 0 0 0 12px rgba(192,57,43,0); } }
  @media (prefers-reduced-motion: reduce) { .pcp-alarm-bell.ringing svg, .pcp-alarm-bell.critical { animation: none; } }
  .pcp-alarm-panel { width: min(640px, 94vw); }
  .pcp-alarm-tabs { display: flex; gap: 4px; padding: 8px 12px 0; border-bottom: 1px solid var(--line); }
  .pcp-alarm-tabs button { border: none; background: none; padding: 7px 10px; font: inherit; font-size: 12px; font-weight: 600; color: var(--text-mut); cursor: pointer; border-bottom: 2px solid transparent; margin-bottom: -1px; }
  .pcp-alarm-tabs button.active { color: var(--brand); border-bottom-color: var(--brand); }
  .pcp-alarm-body { max-height: min(62vh, 560px); overflow-y: auto; padding: 10px 12px; display: flex; flex-direction: column; gap: 10px; }
  .pcp-alarm-card { border: 1px solid; border-left-width: 4px; border-radius: 10px; padding: 10px 12px; }
  .pcp-alarm-card.read { opacity: 0.85; }
  .pcp-alarm-card-head { display: flex; justify-content: space-between; align-items: center; gap: 8px; font-size: 12.5px; font-weight: 800; letter-spacing: 0.2px; }
  .pcp-alarm-new { color: #fff; font-size: 9.5px; font-weight: 800; padding: 2px 7px; border-radius: 99px; letter-spacing: 0.6px; }
  .pcp-alarm-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(170px, 1fr)); gap: 6px 14px; margin-top: 8px; }
  .pcp-alarm-grid div { display: flex; flex-direction: column; min-width: 0; }
  .pcp-alarm-grid span { font-size: 10px; text-transform: uppercase; letter-spacing: 0.5px; color: var(--text-mut); }
  .pcp-alarm-grid b { font-size: 12.5px; overflow-wrap: anywhere; }
  .pcp-alarm-note { margin-top: 8px; font-size: 11.5px; line-height: 1.5; color: var(--danger-dark); background: rgba(192,57,43,0.06); border-radius: 6px; padding: 7px 9px; }
  .pcp-alarm-foot { display: flex; justify-content: space-between; align-items: center; gap: 8px; flex-wrap: wrap; margin-top: 9px; font-size: 10.5px; color: var(--text-mut); }
  .pcp-alarm-desktop { display: flex; gap: 8px; align-items: center; font-size: 11.5px; color: var(--text-mut); padding: 9px 12px; border-top: 1px solid var(--line); cursor: pointer; }
  .pcp-row-focus td { background: #fff4d6 !important; transition: background 0.4s; }

  .pcp-login-split { flex: 1; display: grid; grid-template-columns: minmax(0, 1.1fr) minmax(0, 1fr); min-height: 100vh; }
  .pcp-login-brand {
    position: relative; overflow: hidden; color: #fff; padding: 40px 48px;
    display: flex; flex-direction: column; justify-content: space-between; gap: 32px;
    background: radial-gradient(circle at 85% 15%, rgba(136,189,188,0.35), transparent 55%),
                radial-gradient(circle at 10% 95%, rgba(136,189,188,0.30), transparent 50%),
                linear-gradient(160deg, #112d32 0%, #254e58 100%);
  }
  .pcp-login-brand-top { display: flex; align-items: center; gap: 12px; }
  .pcp-login-logo-tile { width: 52px; height: 52px; flex-shrink: 0; background: #fff; border-radius: 12px; display: flex; align-items: center; justify-content: center; box-shadow: 0 6px 16px rgba(0,0,0,0.25); }
  .pcp-login-logo-tile img { max-width: 38px; max-height: 44px; object-fit: contain; }
  .pcp-login-card-logo { display: block; height: 48px; width: auto; margin-bottom: 14px; }
  .pcp-login-brand-name { font-size: 17px; font-weight: 800; letter-spacing: -0.2px; }
  .pcp-login-brand-sub { font-size: 11.5px; color: #b9d6d5; margin-top: 2px; }
  /* Centred in the panel, so the space above the headline is used. */
  .pcp-login-brand-mid { max-width: 460px; margin: auto 0; }
  .pcp-login-hero { font-size: clamp(26px, 3.2vw, 38px); line-height: 1.15; font-weight: 800; letter-spacing: -0.6px; margin: 0 0 14px; }
  .pcp-login-lead { font-size: 14px; line-height: 1.6; color: #d6e8e8; margin: 0 0 22px; }
  .pcp-login-features { list-style: none; padding: 0; margin: 0; display: flex; flex-direction: column; gap: 10px; }
  .pcp-login-features li { display: flex; align-items: center; gap: 10px; font-size: 13px; color: #eaf4f4; }
  .pcp-login-features svg { color: var(--mint); flex-shrink: 0; }
  .pcp-login-pane { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 18px; padding: 32px 24px; background: var(--paper); }
  .pcp-login-split .pcp-login-card { max-width: 400px; border-radius: 16px; box-shadow: 0 24px 60px rgba(15,18,30,0.10); }
  .pcp-login-card-head { padding: 28px 28px 0; }
  .pcp-login-card { position: relative; }
  .pcp-login-sound {
    position: absolute; top: 18px; right: 18px; width: 34px; height: 34px; border-radius: 50%;
    display: inline-flex; align-items: center; justify-content: center; cursor: pointer;
    border: 1px solid var(--line); background: var(--card); color: var(--brand); transition: background 0.15s;
  }
  .pcp-login-sound:hover { background: rgba(37,78,88,0.10); }
  .pcp-login-sound[aria-pressed="false"] { color: var(--text-mut); }

  /* ---- Landing splash (PcfSplash in 20-auth-gate.jsx) ----
     Base styles are the FINISHED picture; every intro animation starts from
     its hidden state with fill "both", so reduced motion (animations off)
     simply shows the end state. Art is 360x360: a rounded square 70..290
     (PCF_LOOP_PATH) with the step badges 32px outside it, clockwise from the top. */
  .pcf-splash {
    flex: 1; width: 100%; min-height: 100vh; display: flex; flex-direction: column; align-items: center; justify-content: center;
    padding: 32px 16px 20px; text-align: center; color: #fff; overflow-x: hidden; position: relative;
    background: radial-gradient(circle at 80% 12%, rgba(136,189,188,0.32), transparent 55%),
                radial-gradient(circle at 12% 92%, rgba(136,189,188,0.28), transparent 50%),
                linear-gradient(160deg, #112d32 0%, #254e58 100%);
  }
  /* The same faint dot grid as the sign-in brand panel. */
  .pcf-splash::before {
    content: ""; position: absolute; inset: 0; pointer-events: none; opacity: 0.55;
    background-image: radial-gradient(rgba(255,255,255,0.10) 1px, transparent 1px); background-size: 22px 22px;
    -webkit-mask-image: radial-gradient(circle at 50% 35%, #000 0%, transparent 70%); mask-image: radial-gradient(circle at 50% 35%, #000 0%, transparent 70%);
  }
  .pcf-splash > * { position: relative; }
  /* Soft gold light behind the wallet; breathes slowly once the intro is done. */
  .pcf-halo {
    position: absolute; left: 50px; top: 50px; width: 260px; height: 260px; border-radius: 50%;
    background: radial-gradient(circle, rgba(245,196,81,0.30) 0%, rgba(245,196,81,0.10) 45%, transparent 70%);
    animation: pcf-mini-in 1.2s ease-out both, pcf-breathe 6s ease-in-out 7s infinite;
  }
  @keyframes pcf-breathe { 0%, 100% { opacity: 0.75; } 50% { opacity: 1; } }
  .pcf-splash.leaving { animation: pcf-leave 0.38s ease-in forwards; }
  @keyframes pcf-leave { to { opacity: 0; transform: scale(1.02); } }
  .pcf-splash-art { position: relative; width: 360px; height: 360px; flex-shrink: 0; margin-bottom: 48px; }
  /* (48px: the bottom step labels hang ~10px below the art, so this leaves a
     clear ~38px gap above the title — owner's request.) */
  .pcf-ring { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; }
  .pcf-ring path { fill: none; }
  .pcf-ring-base { stroke: rgba(255,255,255,0.16); stroke-width: 2; stroke-dasharray: 3 7; }
  .pcf-ring-draw {
    stroke: #f5c451; stroke-width: 3; stroke-linecap: round; stroke-dasharray: 100; stroke-dashoffset: 0;
    filter: drop-shadow(0 0 4px rgba(245,196,81,0.55));
    animation: pcf-ring-draw 5.4s ease-in-out 1.6s both;
  }
  /* Direction chevrons on the square, midway between steps, pointing clockwise. */
  .pcf-ring-arrow { position: absolute; width: 0; height: 0; animation: pcf-fade-in 0.6s ease-out 6.6s both; }
  .pcf-ring-arrow::before {
    content: ""; position: absolute; left: -5px; top: -6px; width: 0; height: 0;
    border-top: 6px solid transparent; border-bottom: 6px solid transparent; border-left: 10px solid #f7d983;
    filter: drop-shadow(0 0 3px rgba(0,0,0,0.25));
  }
  .pcf-ring-arrow.a0 { left: 264.2px; top: 70px; transform: rotate(0deg); }
  .pcf-ring-arrow.a1 { left: 290px; top: 222.1px; transform: rotate(90deg); }
  .pcf-ring-arrow.a2 { left: 180px; top: 290px; transform: rotate(180deg); }
  .pcf-ring-arrow.a3 { left: 70px; top: 222.1px; transform: rotate(270deg); }
  .pcf-ring-arrow.a4 { left: 95.8px; top: 70px; transform: rotate(0deg); }
  @keyframes pcf-fade-in { from { opacity: 0; } to { opacity: 1; } }
  @keyframes pcf-ring-draw {
    0%, 8% { stroke-dashoffset: 100; } 18.5%, 26.5% { stroke-dashoffset: 80; } 37%, 45% { stroke-dashoffset: 60; }
    55.5%, 63.5% { stroke-dashoffset: 40; } 74%, 82% { stroke-dashoffset: 20; } 92.5%, 100% { stroke-dashoffset: 0; }
  }

  .pcf-step { position: absolute; width: 0; height: 0; animation: pcf-step-in 0.5s ease-out both; }
  .pcf-step-request { left: 180px; top: 38px; }
  .pcf-step-approval { left: 322px; top: 137.9px; }
  .pcf-step-release { left: 264.2px; top: 322px; }
  .pcf-step-liquidation { left: 95.8px; top: 322px; }
  .pcf-step-replenishment { left: 38px; top: 137.9px; }
  .pcf-step-icon {
    position: absolute; left: -23px; top: -23px; width: 46px; height: 46px; border-radius: 50%;
    display: flex; align-items: center; justify-content: center; color: #112d32;
    background: radial-gradient(circle at 35% 30%, #ffffff 0%, #f6f1e1 70%, #e9dfc0 100%);
    border: 2px solid #f5c451; box-shadow: 0 8px 18px rgba(0,0,0,0.28), inset 0 -2px 0 rgba(0,0,0,0.06);
  }
  .pcf-step-approval .pcf-step-icon { color: #15803d; }
  /* Step number chip on each badge. */
  .pcf-step-no {
    position: absolute; right: -5px; top: -5px; width: 18px; height: 18px; border-radius: 50%;
    display: flex; align-items: center; justify-content: center; font-size: 10px; font-weight: 900; color: #3b2a00;
    background: linear-gradient(180deg, #f7d983, #e0a526); box-shadow: 0 2px 5px rgba(0,0,0,0.3);
  }
  /* Idle: a soft gold ring passes from step to step, one at a time, every 10 s. */
  .pcf-step-icon::after {
    content: ""; position: absolute; inset: -6px; border-radius: 50%; border: 2px solid rgba(247,217,131,0.9);
    opacity: 0; animation: pcf-step-glow 10s ease-out infinite;
  }
  .pcf-step-request .pcf-step-icon::after { animation-delay: 8s; }
  .pcf-step-approval .pcf-step-icon::after { animation-delay: 10s; }
  .pcf-step-release .pcf-step-icon::after { animation-delay: 12s; }
  .pcf-step-liquidation .pcf-step-icon::after { animation-delay: 14s; }
  .pcf-step-replenishment .pcf-step-icon::after { animation-delay: 16s; }
  @keyframes pcf-step-glow { 0% { opacity: 0; transform: scale(0.85); } 6% { opacity: 1; } 18% { opacity: 0; transform: scale(1.35); } 100% { opacity: 0; transform: scale(1.35); } }
  .pcf-step-label {
    position: absolute; left: 0; top: 30px; transform: translateX(-50%); white-space: nowrap;
    padding: 3px 9px; border-radius: 99px; background: rgba(16,34,25,0.55); border: 1px solid rgba(255,255,255,0.14);
    font-size: 10.5px; font-weight: 800; letter-spacing: 0.7px; text-transform: uppercase; color: #f4faf6;
  }
  .pcf-step-request .pcf-step-label { top: -52px; }
  /* The Replenishment arrow turns once as the coin closes the loop. */
  .pcf-step-replenishment .pcf-step-icon svg { animation: pcf-turn-once 0.9s ease-in-out 6.6s both; }
  @keyframes pcf-step-in { 0% { opacity: 0; transform: scale(0.6); } 60% { opacity: 1; transform: scale(1.15); } 100% { opacity: 1; transform: scale(1); } }
  @keyframes pcf-turn-once { from { transform: rotate(0); } to { transform: rotate(360deg); } }

  /* The coin that travels the square, pausing at each step (every 20% of the
     path), then fades out as it closes the loop. It rides a motion path —
     the same rounded square as PCF_LOOP_PATH in 20-auth-gate.jsx — so the ₱
     stays upright without counter-turning. */
  .pcf-orbit { position: absolute; inset: 0; }
  .pcf-orbit-coin {
    position: absolute; left: 0; top: 0; width: 28px; height: 28px; border-radius: 50%; opacity: 0;
    display: flex; align-items: center; justify-content: center; font-size: 15px; font-weight: 900; color: #7a4f02;
    background: radial-gradient(circle at 35% 30%, #fff3c4 0%, #f5c451 40%, #c98f12 85%);
    box-shadow: 0 4px 10px rgba(0,0,0,0.3), inset 0 0 0 2px rgba(255,240,190,0.6);
    offset-path: path("M180 70 H268 A22 22 0 0 1 290 92 V268 A22 22 0 0 1 268 290 H92 A22 22 0 0 1 70 268 V92 A22 22 0 0 1 92 70 Z");
    offset-rotate: 0deg; offset-distance: 0%;
    animation: pcf-coin-path 5.4s ease-in-out 1.6s both, pcf-coin-fade 5.4s ease-in-out 1.6s both;
  }
  @keyframes pcf-coin-path {
    0%, 8% { offset-distance: 0%; } 18.5%, 26.5% { offset-distance: 20%; } 37%, 45% { offset-distance: 40%; }
    55.5%, 63.5% { offset-distance: 60%; } 74%, 82% { offset-distance: 80%; } 92.5%, 100% { offset-distance: 100%; }
  }
  @keyframes pcf-coin-fade {
    0% { opacity: 0; transform: scale(0.5); } 4% { opacity: 1; transform: scale(1); }
    92.5% { opacity: 1; transform: scale(1); } 100% { opacity: 0; transform: scale(0.4); }
  }

  /* Centre: the peso coin, the wallet behind it, and three small coins. */
  .pcf-peso {
    position: absolute; left: 138px; top: 104px; width: 84px; height: 84px; border-radius: 50%; z-index: 3;
    display: flex; align-items: center; justify-content: center;
    background: radial-gradient(circle at 35% 30%, #fff3c4 0%, #f5c451 38%, #c98f12 78%, #9c6b06 100%);
    box-shadow: 0 12px 26px rgba(0,0,0,0.35), inset 0 0 0 4px rgba(255,240,190,0.6);
    animation: pcf-peso-in 0.6s ease-out both, pcf-float 4s ease-in-out 7s infinite;
  }
  .pcf-peso span { font-size: 48px; font-weight: 900; color: #7a4f02; line-height: 1; }
  .pcf-wallet {
    position: absolute; left: 112px; top: 160px; width: 136px; height: 86px; border-radius: 16px; z-index: 2;
    background:
      linear-gradient(180deg, rgba(255,255,255,0.10), transparent 40%),
      linear-gradient(160deg, #254e58 0%, #112d32 100%);
    border: 1px solid rgba(255,255,255,0.20);
    box-shadow: 0 16px 30px rgba(0,0,0,0.38), inset 0 1px 0 rgba(255,255,255,0.18);
    animation: pcf-wallet-in 0.55s ease-out 0.6s both, pcf-float 4s ease-in-out 7.3s infinite;
  }
  /* Gold stitching just inside the edge. */
  .pcf-wallet::before {
    content: ""; position: absolute; inset: 6px; border-radius: 11px; border: 1.5px dashed rgba(245,210,122,0.55);
  }
  .pcf-wallet-flap {
    position: absolute; right: -1px; top: 26px; width: 50px; height: 34px; border-radius: 12px 0 0 12px;
    background: linear-gradient(160deg, #2f5f69, #1a3c44); border: 1px solid rgba(255,255,255,0.22); border-right: 0;
    box-shadow: -3px 3px 8px rgba(0,0,0,0.25);
  }
  .pcf-wallet-clasp {
    position: absolute; right: 12px; top: 36px; width: 14px; height: 14px; border-radius: 50%;
    background: radial-gradient(circle at 35% 30%, #fff3c4, #f5c451 50%, #c98f12); box-shadow: 0 1px 3px rgba(0,0,0,0.4);
  }
  /* Peso bills peeking out of the wallet, behind it. */
  .pcf-wallet-bills { position: absolute; left: 124px; top: 138px; width: 112px; height: 40px; z-index: 1; animation: pcf-wallet-in 0.55s ease-out 0.75s both, pcf-float 4s ease-in-out 7.3s infinite; }
  .pcf-wallet-bills i {
    position: absolute; left: 0; top: 0; width: 100%; height: 40px; border-radius: 4px;
    background: linear-gradient(135deg, #b5e3c2, #6dbb88 60%, #3f8c5d); border: 1.5px solid #2f6e48;
    box-shadow: inset 0 0 0 3px rgba(255,255,255,0.25);
  }
  .pcf-wallet-bills i:first-child { transform: rotate(-7deg) translate(-6px, 2px); }
  .pcf-wallet-bills i:last-child { transform: rotate(5deg) translate(8px, -2px); background: linear-gradient(135deg, #f3e3c0, #e2c98f 60%, #cfae67); border-color: #9c7a2c; }
  .pcf-mini-coin {
    position: absolute; width: 24px; height: 24px; border-radius: 50%; z-index: 4;
    display: flex; align-items: center; justify-content: center; font-size: 13px; font-weight: 900; color: #7a4f02;
    background: radial-gradient(circle at 35% 30%, #fff3c4 0%, #f5c451 40%, #c98f12 85%);
    box-shadow: 0 4px 10px rgba(0,0,0,0.3);
    animation: pcf-mini-in 0.45s ease-out both, pcf-float 3.6s ease-in-out infinite;
  }
  .pcf-mini-coin.c1 { left: 84px; top: 214px; animation-delay: 1.1s, 7.1s; }
  .pcf-mini-coin.c2 { left: 256px; top: 222px; animation-delay: 1.25s, 7.6s; }
  .pcf-mini-coin.c3 { left: 168px; top: 252px; animation-delay: 1.4s, 8.1s; }
  @keyframes pcf-peso-in { from { opacity: 0; transform: scale(0.5); } to { opacity: 1; transform: scale(1); } }
  @keyframes pcf-wallet-in { from { opacity: 0; transform: translateY(26px); } to { opacity: 1; transform: translateY(0); } }
  @keyframes pcf-mini-in { from { opacity: 0; transform: scale(0.3); } to { opacity: 1; transform: scale(1); } }
  /* Idle: a slow float (the translate property, so it never fights the intro transforms). */
  @keyframes pcf-float { 0%, 100% { translate: 0 0; } 50% { translate: 0 -6px; } }

  .pcf-splash-title {
    display: inline-flex; align-items: center; gap: 12px;
    font-size: clamp(28px, 4vw, 40px); font-weight: 800; letter-spacing: -0.6px; margin: 0 0 6px; animation: pcf-pop-in 0.5s cubic-bezier(.2,.9,.3,1.25) 0.05s both;
  }
  .pcf-splash-logo {
    width: 46px; height: 46px; flex-shrink: 0; border-radius: 12px; background: #fff;
    display: inline-flex; align-items: center; justify-content: center; box-shadow: 0 6px 16px rgba(0,0,0,0.25);
  }
  .pcf-splash-logo img { max-width: 32px; max-height: 38px; object-fit: contain; }
  .pcf-splash-sub { font-size: 15px; color: #b9d6d5; margin: 0 0 24px; animation: pcf-pop-in 0.5s cubic-bezier(.2,.9,.3,1.25) 0.18s both; }
  @keyframes pcf-text-in { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); } }
  .pcf-splash-enter {
    position: relative; overflow: hidden;
    display: inline-flex; align-items: center; gap: 7px; padding: 11px 24px; border: 0; border-radius: 999px; cursor: pointer;
    font: inherit; font-size: 13.5px; font-weight: 800; letter-spacing: 0.8px; text-transform: uppercase; color: #3b2a00;
    background: linear-gradient(180deg, #f7d983, #e0a526); box-shadow: 0 8px 20px rgba(0,0,0,0.28);
    transition: transform 0.15s, box-shadow 0.15s;
    /* "backwards": after popping in, the hover lift (transform) works again. */
    animation: pcf-pop-in 0.5s cubic-bezier(.2,.9,.3,1.25) 0.3s backwards;
  }
  /* Shimmer: a soft light sweeps across the button every few seconds, so the
     visitor sees this is the way in to the sign-in (owner's request). */
  .pcf-splash-enter::after {
    content: ""; position: absolute; top: 0; bottom: 0; left: -40%; width: 35%; pointer-events: none;
    background: linear-gradient(100deg, transparent, rgba(255,255,255,0.75), transparent);
    transform: skewX(-18deg) translateX(0); animation: pcf-enter-shimmer 3.2s ease-in-out 1s infinite;
  }
  .pcf-splash-enter > * { position: relative; z-index: 1; }
  @keyframes pcf-enter-shimmer {
    0% { transform: skewX(-18deg) translateX(0); }
    45%, 100% { transform: skewX(-18deg) translateX(480%); }
  }
  .pcf-splash-enter:hover { transform: translateY(-2px); box-shadow: 0 12px 26px rgba(0,0,0,0.32); }
  .pcf-splash-enter:focus-visible { outline: 2px solid rgba(255,255,255,0.7); outline-offset: 4px; }
  .pcf-splash-enter svg { transition: transform 0.15s; }
  .pcf-splash-enter:hover svg { transform: translateX(3px); }
  .pcf-splash-sound { margin-top: 18px; animation: pcf-pop-in 0.45s ease-out 0.45s both; }
  /* The title, subtitle and ENTER button pop up FIRST (PCF_INTRO_LEAD_MS in
     20-auth-gate.jsx); until then every animation in the cycle artwork waits
     paused at its start, and the faint square is hidden. */
  @keyframes pcf-pop-in { from { opacity: 0; transform: translateY(10px) scale(0.92); } to { opacity: 1; transform: none; } }
  .pcf-splash-art:not(.go) *, .pcf-splash-art:not(.go) *::before, .pcf-splash-art:not(.go) *::after { animation-play-state: paused !important; }
  .pcf-splash-art .pcf-ring-base { transition: opacity 0.4s ease-out; }
  .pcf-splash-art:not(.go) .pcf-ring-base { opacity: 0; }
  .pcf-splash-sound .pcp-login-sound { position: static; background: rgba(255,255,255,0.12); border-color: rgba(255,255,255,0.3); color: #fff; }
  .pcf-splash-sound .pcp-login-sound[aria-pressed="false"] { color: rgba(255,255,255,0.6); }
  .pcf-splash-sound .pcp-login-sound:hover { background: rgba(255,255,255,0.2); }
  /* Short or narrow screens: draw the artwork smaller (the negative margin
     gives back the space the scale frees). */
  @media (max-width: 420px), (max-height: 760px) { .pcf-splash-art { transform: scale(0.8); margin: -36px 0 6px; } }
  @media (max-height: 620px) { .pcf-splash-art { transform: scale(0.62); margin: -68px 0 -30px; } }
  @media (prefers-reduced-motion: reduce) {
    .pcf-splash *, .pcf-splash { animation: none !important; transition: none !important; }
    .pcf-splash-enter::after { display: none; }
  }
  .pcp-login-split .pcp-login-title { font-size: 22px; font-weight: 800; margin: 0; letter-spacing: -0.3px; color: var(--text); }
  .pcp-login-split .pcp-login-sub { font-size: 12.5px; color: var(--text-mut); margin-top: 6px; }
  .pcp-login-split .pcp-login-body { padding: 22px 28px 26px; }
  .pcp-login-input { position: relative; display: flex; align-items: center; }
  .pcp-login-input > svg { position: absolute; left: 11px; color: #8fa397; pointer-events: none; }
  .pcp-login-input > svg { left: 13px; }
  .pcp-login-input .pcp-input { padding-left: 40px; height: 48px; font-size: 14.5px; border-radius: 10px; }
  .pcp-login-input .pcp-input:focus { border-color: var(--brand); box-shadow: 0 0 0 3px rgba(37,78,88,0.12); outline: none; }
  .pcp-login-input.invalid .pcp-input { border-color: var(--danger); background: #fff8f7; }
  .pcp-login-split .pcp-field label { font-size: 12.5px; font-weight: 600; color: var(--text); }
  .pcp-login-field-err { font-size: 12px; color: var(--danger); margin-top: 5px; }
  .pcp-login-caps {
    display: flex; align-items: center; gap: 6px; font-size: 12px; font-weight: 600; color: #92600a; margin-top: 6px;
    background: var(--amber-bg, #fff6e0); border: 1px solid #f0d28c; border-radius: 7px; padding: 6px 9px;
  }
  .pcp-login-caps svg { flex-shrink: 0; }
  .pcp-login-remember { display: flex; align-items: center; gap: 8px; font-size: 12.5px; color: var(--text); margin: 2px 0 14px; cursor: pointer; user-select: none; }
  .pcp-login-remember input { width: 15px; height: 15px; accent-color: var(--brand); cursor: pointer; }
  .pcp-login-about { max-width: 440px; padding-left: 14px; border-left: 3px solid var(--mint, #88bdbc); }
  .pcp-login-about-kicker { font-size: 10.5px; font-weight: 700; letter-spacing: 1.2px; text-transform: uppercase; color: #b9d6d5; }
  .pcp-login-about p { margin: 4px 0 0; font-size: 13.5px; line-height: 1.6; color: #eaf4f4; }
  .pcp-login-quote {
    margin-top: 22px; padding: 14px 16px; border-radius: 12px; max-width: 440px;
    background: rgba(255,255,255,0.10); border: 1px solid rgba(255,255,255,0.22); border-left: 4px solid #f5c451;
  }
  .pcp-login-quote-kicker { font-size: 10.5px; font-weight: 700; letter-spacing: 1.2px; text-transform: uppercase; color: #f5d27a; }
  .pcp-login-quote-text { font-size: 14px; font-weight: 600; font-style: italic; line-height: 1.5; color: #fff; margin-top: 4px; }
  .pcp-login-eye { position: absolute; right: 6px; border: none; background: none; color: #8fa397; cursor: pointer; padding: 8px; border-radius: 8px; display: flex; }
  .pcp-login-eye:hover, .pcp-login-eye:focus-visible { color: var(--brand); background: var(--brand-soft); outline: none; }
  .pcp-login-input:has(.pcp-login-eye) .pcp-input { padding-right: 44px; }
  .pcp-login-submit {
    width: 100%; justify-content: center; height: 48px; font-size: 15px; font-weight: 700; margin-top: 8px; border-radius: 10px;
    box-shadow: 0 8px 20px rgba(37,78,88,0.25); transition: transform 0.08s, box-shadow 0.15s, background 0.15s;
  }
  .pcp-login-submit:hover:not(:disabled) { box-shadow: 0 10px 24px rgba(37,78,88,0.35); transform: translateY(-1px); }
  /* Shimmer (owner's request): a soft light sweeps across Sign In every few
     seconds, and a slower, warmer one across the Today's Cheer-Up card. Not
     while signing in (disabled); off with reduced motion. */
  .pcp-login-submit { position: relative; overflow: hidden; }
  .pcp-login-submit::after, .pcp-login-quote::after {
    content: ""; position: absolute; top: 0; bottom: 0; left: -40%; width: 30%; pointer-events: none;
    background: linear-gradient(100deg, transparent, rgba(255,255,255,0.32), transparent);
    transform: skewX(-18deg); animation: pcp-login-shimmer 3.2s ease-in-out 1.2s infinite;
  }
  .pcp-login-submit:disabled::after { display: none; }
  .pcp-login-quote { position: relative; overflow: hidden; }
  .pcp-login-quote::after {
    width: 40%; background: linear-gradient(100deg, transparent, rgba(255,231,160,0.22), transparent);
    animation-duration: 5s; animation-delay: 2.4s;
  }
  @keyframes pcp-login-shimmer {
    0% { transform: skewX(-18deg) translateX(0); }
    45%, 100% { transform: skewX(-18deg) translateX(520%); }
  }
  @media (prefers-reduced-motion: reduce) {
    .pcp-login-submit::after, .pcp-login-quote::after { display: none; }
  }
  .pcp-login-submit:active:not(:disabled) { transform: translateY(0); box-shadow: 0 4px 12px rgba(37,78,88,0.25); }
  .pcp-login-submit:disabled { opacity: 0.85; cursor: progress; }
  .pcp-spinner { width: 16px; height: 16px; border: 2px solid rgba(255,255,255,0.45); border-top-color: #fff; border-radius: 50%; display: inline-block; animation: pcp-spin 0.7s linear infinite; }
  @keyframes pcp-spin { to { transform: rotate(360deg); } }
  .pcp-login-alert { display: flex; gap: 10px; align-items: flex-start; font-size: 12.5px; line-height: 1.45; padding: 11px 13px; border: 1px solid #f1c4c0; }
  .pcp-login-alert svg { flex-shrink: 0; margin-top: 1px; }
  .pcp-login-alert b { display: block; margin-bottom: 2px; }
  .pcp-login-help { display: flex; gap: 8px; align-items: flex-start; margin-top: 16px; padding: 10px 12px; border-radius: 8px; background: #eef6f6; font-size: 11.5px; line-height: 1.5; color: var(--text-mut); }
  .pcp-login-help svg { flex-shrink: 0; margin-top: 2px; }
  .pcp-login-copy { font-size: 11px; color: var(--text-mut); text-align: center; }
  /* ---- Login ₱ visual (PesoVisual in 20-auth-gate.jsx) ---- */
  /* Drawn at 130%: the scale leaves the layout box alone, so the margin makes room. */
  .pcp-peso-scene { position: relative; height: 200px; max-width: 330px; margin: 70px 0 0 20px; transform: scale(1.3); transform-origin: left bottom; }
  .pcp-peso-glow {
    position: absolute; left: 22%; top: 8%; width: 70%; height: 85%; border-radius: 50%;
    background: radial-gradient(circle, rgba(245,196,81,0.30), transparent 70%); filter: blur(8px);
    animation: pcp-cash-breathe 6s ease-in-out infinite;
  }
  @keyframes pcp-cash-breathe { 0%, 100% { opacity: 0.65; transform: scale(0.96); } 50% { opacity: 1; transform: scale(1.04); } }

  /* Gold ₱ coin stacks: a ridged cylinder with an elliptical ₱ face on top. */
  .pcp-cash-stack {
    position: absolute; width: 54px; z-index: 1;
    border-radius: 0 0 27px 27px / 0 0 8px 8px;
    background:
      linear-gradient(90deg, rgba(255,246,210,0.45), transparent 35%, transparent 65%, rgba(90,55,0,0.35)),
      repeating-linear-gradient(180deg, #f2bf3c 0 6px, #c4890b 6px 8px);
    box-shadow: 0 10px 18px rgba(0,0,0,0.28);
  }
  .pcp-cash-stack.s1 { left: 70px; bottom: 58px; height: 70px; }
  .pcp-cash-stack.s2 { left: 128px; bottom: 58px; height: 102px; }
  .pcp-cash-stack.s3 { left: 186px; bottom: 58px; height: 86px; }
  .pcp-cash-stack.s4 { left: 242px; bottom: 50px; height: 56px; }
  .pcp-cash-stack-top {
    position: absolute; left: 0; top: -8px; width: 54px; height: 16px; border-radius: 50%; overflow: hidden;
    background: radial-gradient(ellipse at 40% 35%, #fff3c4 0%, #f5c451 45%, #d39b16 100%);
    box-shadow: inset 0 0 0 2px rgba(255,240,190,0.65), 0 1px 0 #b07a08;
    display: flex; align-items: center; justify-content: center;
  }
  .pcp-cash-stack-top span { font-size: 12px; font-weight: 900; color: #7a4f02; line-height: 1; transform: scaleY(0.75); }
  /* A soft light glint runs over each coin face in turn. */
  .pcp-cash-stack-top::after {
    content: ""; position: absolute; top: 0; bottom: 0; left: -60%; width: 40%;
    background: linear-gradient(100deg, transparent, rgba(255,255,255,0.75), transparent);
    animation: pcp-cash-shine 6s ease-in-out infinite;
  }
  .pcp-cash-stack.s2 .pcp-cash-stack-top::after { animation-delay: 0.5s; }
  .pcp-cash-stack.s3 .pcp-cash-stack-top::after { animation-delay: 1s; }
  .pcp-cash-stack.s4 .pcp-cash-stack-top::after { animation-delay: 1.5s; }

  /* Banded bundles of peso bills: the top bill, the stacked edges beneath it,
     and a gold band round the middle. */
  .pcp-cash-bundle { position: absolute; width: 150px; height: 82px; z-index: 3; animation: pcp-cash-float 6s ease-in-out infinite; }
  .pcp-cash-bundle.u1 { left: 0; bottom: 4px; }
  .pcp-cash-bundle.u2 { left: 152px; bottom: 0; animation-delay: -2s; }
  .pcp-cash-bundle.u3 { left: 76px; bottom: 44px; z-index: 2; animation-delay: -4s; }
  .pcp-cash-bundle::after {
    content: ""; position: absolute; left: 2px; right: 2px; top: 56px; height: 24px; border-radius: 0 0 6px 6px;
    background:
      linear-gradient(90deg, rgba(0,0,0,0.12), transparent 30%, transparent 70%, rgba(0,0,0,0.18)),
      repeating-linear-gradient(180deg, #e3f4e7 0 2px, #4f9a6b 2px 4px);
    box-shadow: 0 12px 20px rgba(0,0,0,0.32);
  }
  .pcp-cash-bill {
    position: absolute; left: 0; right: 0; top: 0; height: 60px; z-index: 1; border-radius: 6px; overflow: hidden;
    background: linear-gradient(135deg, #b5e3c2 0%, #6dbb88 55%, #3f8c5d 100%);
    border: 2px solid #2f6e48; box-shadow: inset 0 0 0 4px rgba(255,255,255,0.28);
  }
  .pcp-cash-bill::after {
    content: ""; position: absolute; top: 0; bottom: 0; left: -60%; width: 45%;
    background: linear-gradient(100deg, transparent, rgba(255,255,255,0.5), transparent);
    animation: pcp-cash-shine 6s ease-in-out infinite;
  }
  .pcp-cash-bundle.u2 .pcp-cash-bill::after { animation-delay: 0.8s; }
  .pcp-cash-bundle.u3 .pcp-cash-bill::after { animation-delay: 1.6s; }
  .pcp-cash-seal {
    position: absolute; left: 12px; top: 50%; width: 34px; height: 34px; margin-top: -17px; border-radius: 50%;
    display: flex; align-items: center; justify-content: center; font-size: 19px; font-weight: 900; color: #1f5537;
    border: 2px solid rgba(31,85,55,0.55); background: radial-gradient(circle, rgba(255,255,255,0.65), rgba(255,255,255,0.12));
  }
  .pcp-cash-val { position: absolute; right: 9px; top: 50%; transform: translateY(-50%); font-size: 13px; font-weight: 800; color: #1f5537; letter-spacing: -0.3px; }
  .pcp-cash-band {
    position: absolute; left: 58px; width: 30px; top: -1px; bottom: 1px; z-index: 2; border-radius: 2px;
    background: linear-gradient(90deg, #c99416, #f7d983 50%, #c99416);
    box-shadow: 0 0 0 1px rgba(122,79,2,0.35);
  }

  /* The ₱ coin above the stacks: floats and turns slowly. */
  .pcp-cash-coin {
    position: absolute; left: 262px; top: -6px; width: 46px; height: 46px; border-radius: 50%; z-index: 4;
    background: radial-gradient(circle at 35% 30%, #fff3c4 0%, #f5c451 35%, #c98f12 75%, #9c6b06 100%);
    box-shadow: 0 8px 16px rgba(0,0,0,0.32), inset 0 0 0 3px rgba(255,240,190,0.6);
    display: flex; align-items: center; justify-content: center;
    animation: pcp-cash-bob 4s ease-in-out infinite, pcp-cash-turn 8s ease-in-out infinite;
  }
  .pcp-cash-coin span { font-size: 23px; font-weight: 900; color: #7a4f02; line-height: 1; }
  .pcp-cash-coin-mini { display: none; }
  .pcp-cash-spark { position: absolute; width: 10px; height: 10px; z-index: 4; background: #fff6d6; clip-path: polygon(50% 0, 62% 38%, 100% 50%, 62% 62%, 50% 100%, 38% 62%, 0 50%, 38% 38%); animation: pcp-cash-twinkle 3.2s ease-in-out infinite; }
  .pcp-cash-spark.k1 { left: 44px; top: 34px; }
  .pcp-cash-spark.k2 { left: 318px; top: 70px; animation-delay: -1.6s; }

  @keyframes pcp-cash-float { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-5px); } }
  @keyframes pcp-cash-bob { 0%, 100% { translate: 0 0; } 50% { translate: 0 -8px; } }
  /* Mostly still, with one slow turn per cycle. */
  @keyframes pcp-cash-turn { 0%, 70%, 100% { transform: scaleX(1); } 80% { transform: scaleX(0.15); } 90% { transform: scaleX(1); } }
  @keyframes pcp-cash-shine { 0%, 55% { transform: translateX(0); } 85%, 100% { transform: translateX(480%); } }
  @keyframes pcp-cash-twinkle { 0%, 100% { opacity: 0; transform: scale(0.5); } 50% { opacity: 0.9; transform: scale(1); } }
  @media (prefers-reduced-motion: reduce) {
    .pcp-peso-glow, .pcp-cash-bundle, .pcp-cash-coin, .pcp-cash-stack-top::after, .pcp-cash-bill::after { animation: none; }
    .pcp-cash-spark { animation: none; opacity: 0.6; }
  }

  /* ---- Reverted to Requestor highlight (REVERT_HIGHLIGHT_EMAILS) ---- */
  .pcp-card.pcp-revert-hl {
    background: #fff4c2; border: 2px solid #f5c451 !important; border-left: 6px solid #e0a526 !important;
    box-shadow: 0 6px 18px rgba(224,165,38,0.25);
  }
  .pcp-revert-hl-tag {
    display: inline-block; font-size: 10.5px; font-weight: 800; letter-spacing: 0.4px; text-transform: uppercase;
    padding: 3px 9px; border-radius: 99px; background: #f5c451; color: #5c3d00; white-space: nowrap; margin-top: 3px;
  }
  tr.pcp-revert-hl-row td { background: #fff4c2 !important; }
  tr.pcp-revert-hl-row td:first-child { box-shadow: inset 5px 0 0 #e0a526; }
  tr.pcp-revert-hl-row:hover td { background: #ffeaa0 !important; }
  [data-theme="dark"] .pcp-card.pcp-revert-hl { background: #3a3114; }
  [data-theme="dark"] .pcp-card.pcp-revert-hl .pcp-section-title,
  [data-theme="dark"] .pcp-card.pcp-revert-hl div { color: #ffe08a !important; }
  [data-theme="dark"] .pcp-card.pcp-revert-hl div[style*="border"] { background: transparent !important; }
  [data-theme="dark"] tr.pcp-revert-hl-row td { background: #3a3114 !important; }
  /* Liquidation status colours, Petty Cash Advance list, and the Reimbursement list (owner's
     instruction, Oct 2026): yellow until a release is fully liquidated,
     light blue once it is. Recomputed from the live status on every render.
     !important to beat the zebra stripes; a reverted row keeps its own
     highlight (the class is not added to it). */
  tr.pcp-liq-unliq td { background: #fff7cc !important; }
  tr.pcp-liq-unliq:hover td { background: #fdeeb0 !important; }
  tr.pcp-liq-done td { background: #e2f0fd !important; }
  tr.pcp-liq-done:hover td { background: #cfe5fb !important; }
  [data-theme="dark"] tr.pcp-liq-unliq td { background: #3a3317 !important; }
  [data-theme="dark"] tr.pcp-liq-unliq:hover td { background: #463d1b !important; }
  [data-theme="dark"] tr.pcp-liq-done td { background: #15304a !important; }
  [data-theme="dark"] tr.pcp-liq-done:hover td { background: #1a3a58 !important; }
  /* Rejected reimbursements: light red (owner's instruction, Oct 2026). */
  tr.pcp-row-rejected td { background: #fde4e4 !important; }
  tr.pcp-row-rejected:hover td { background: #fbd2d2 !important; }
  [data-theme="dark"] tr.pcp-row-rejected td { background: #3a1f1d !important; }
  [data-theme="dark"] tr.pcp-row-rejected:hover td { background: #472522 !important; }

  /* ---- Sign-in page polish (Oct 2026) ---- */
  .pcp-login-brand::before {
    content: ""; position: absolute; inset: 0; pointer-events: none; opacity: 0.5;
    background-image: radial-gradient(rgba(255,255,255,0.10) 1px, transparent 1px); background-size: 22px 22px;
    -webkit-mask-image: linear-gradient(180deg, #000 0%, transparent 85%); mask-image: linear-gradient(180deg, #000 0%, transparent 85%);
  }
  .pcp-login-brand > * { position: relative; }
  .pcp-login-steps { list-style: none; padding: 0; margin: 0 0 22px; display: flex; flex-wrap: wrap; gap: 6px 4px; }
  .pcp-login-steps li { display: inline-flex; align-items: center; gap: 7px; font-size: 12.5px; font-weight: 700; color: #eaf4f4; }
  .pcp-login-step-icon {
    width: 28px; height: 28px; border-radius: 8px; display: inline-flex; align-items: center; justify-content: center;
    background: rgba(255,255,255,0.12); border: 1px solid rgba(255,255,255,0.22); color: #f5d27a;
  }
  .pcp-login-step-arrow { color: rgba(255,255,255,0.45); margin: 0 2px; }
  .pcp-login-brand-foot {
    display: flex; align-items: center; gap: 12px; flex-wrap: wrap; font-size: 12px; color: #b9d6d5;
  }
  .pcp-login-brand-foot .pcp-home-clock {
    display: inline-flex; align-items: center; gap: 6px; padding: 4px 10px; border-radius: 99px;
    background: rgba(255,255,255,0.12); border: 1px solid rgba(255,255,255,0.22); color: #fff; font-size: 12px;
  }
  .pcp-login-brand-foot .pcp-home-clock-time { font-weight: 800; font-variant-numeric: tabular-nums; }
  .pcp-login-brand-foot .pcp-home-clock-zone { opacity: 0.8; font-size: 11px; }
  /* Wide screens: text and ₱ artwork side by side. */
  @media (min-width: 1500px) {
    .pcp-login-brand-mid { max-width: none; display: grid; grid-template-columns: minmax(0, 460px) minmax(0, 1fr); align-items: center; gap: 24px; }
    .pcp-login-brand-mid .pcp-peso-scene { margin: 0 0 0 10px; transform: scale(0.62); transform-origin: left center; }
  }
  /* Beside the text the artwork only has the second grid column (about 52vw - 580px),
     so it grows in steps with the screen instead of spilling out of the panel. */
  @media (min-width: 1580px) { .pcp-login-brand-mid .pcp-peso-scene { transform: scale(0.75); } }
  @media (min-width: 1650px) { .pcp-login-brand-mid .pcp-peso-scene { transform: scale(0.85); } }
  @media (min-width: 1800px) { .pcp-login-brand-mid .pcp-peso-scene { transform: scale(1.05); } }
  @media (min-width: 2000px) { .pcp-login-brand-mid .pcp-peso-scene { transform: scale(1.3); } }
  @media (min-width: 2200px) { .pcp-login-brand-mid .pcp-peso-scene { transform: scale(1.45); } }
  .pcp-login-pane {
    background: radial-gradient(circle at 80% 0%, rgba(136,189,188,0.22), transparent 45%),
                radial-gradient(circle at 0% 100%, rgba(245,196,81,0.10), transparent 40%), var(--paper);
  }
  .pcp-login-split .pcp-login-card { position: relative; border-top: 0; }
  .pcp-login-split .pcp-login-card::before {
    content: ""; display: block; height: 5px; background: linear-gradient(90deg, #112d32, #3c6e76 45%, #88bdbc 75%, #f5c451);
  }
  .pcp-login-split .pcp-login-card-logo { height: 52px; margin-bottom: 16px; }
  .pcp-login-greet { font-size: 12px; font-weight: 700; color: var(--brand); letter-spacing: 0.3px; margin-bottom: 4px; }
  .pcp-login-submit { gap: 6px; }
  .pcp-login-submit svg { transition: transform 0.15s; }
  .pcp-login-submit:hover:not(:disabled) svg { transform: translateX(3px); }
  .pcp-login-pane .pcp-brand-logos {
    padding: 6px 12px; border-radius: 10px; background: var(--card); border: 1px solid var(--line);
    box-shadow: 0 4px 12px rgba(15,18,30,0.05); gap: 10px;
    max-width: 100%; flex-wrap: wrap; justify-content: center;
  }
  /* Kept small under the sign-in box (owner's request): about two-thirds size. */
  .pcp-login-pane .pcp-brand-logos .bl-a1 { height: 24px; }
  .pcp-login-pane .pcp-brand-logos .bl-spi { height: 14px; }
  .pcp-login-pane .pcp-brand-logos .bl-hamfi { height: 19px; }
  .pcp-login-pane .pcp-brand-logos .bl-rg { height: 22px; border-radius: 4px; }
  .pcp-login-pane .pcp-brand-logos .bl-sep { margin: 2px 0; }
  /* Kept small, like the logo strip above it (owner's request). */
  .pcp-login-copy { max-width: 400px; font-size: 9.5px; line-height: 1.45; }
  .pcp-login-pane { min-width: 0; }
  @media (max-width: 860px) {
    .pcp-login-brand-foot, .pcp-login-brand::before { display: none; }
  }

  /* Small screens: the green panel shrinks to a thin header (logo + name);
     the sign-in box takes the screen. */
  @media (max-width: 860px) {
    .pcp-login-split { grid-template-columns: minmax(0, 1fr); grid-template-rows: auto 1fr; }
    .pcp-login-brand { padding: 12px 18px; gap: 0; }
    .pcp-login-brand-mid { display: none; }
    .pcp-login-logo-tile { width: 40px; height: 40px; border-radius: 10px; }
    .pcp-login-logo-tile img { max-width: 28px; max-height: 32px; }
    .pcp-login-brand-name { font-size: 15px; }
    .pcp-cash-coin-mini { display: flex; position: static; margin-left: auto; width: 34px; height: 34px; flex-shrink: 0; }
    .pcp-cash-coin-mini span { font-size: 17px; }
    .pcp-login-pane { justify-content: flex-start; padding: 24px 16px; }
  }
  @media (max-width: 480px) {
    .pcp-login-card-head { padding: 22px 20px 0; }
    .pcp-login-split .pcp-login-body { padding: 18px 20px 22px; }
  }

  /* ---- Report ---- */
  .pcp-report-head { display: flex; align-items: center; gap: 14px; margin-bottom: 8px; }
  .pcp-report-head img { max-height: 46px; max-width: 130px; object-fit: contain; }
  .pcp-report-head .pcp-brand-logos img { max-height: none; max-width: 100%; }
  .pcp-report-title { font-size: 17px; font-weight: 800; letter-spacing: -0.2px; }
  .pcp-report-sub { font-size: 11.5px; color: var(--text-mut); }
  table.pcp-table tfoot td { padding: 9px 10px; border-top: 2px solid var(--line); font-weight: 800; background: #eaf4f4; }

  @media (max-width: 980px) {
    .pcp-kpi-grid { grid-template-columns: repeat(2, 1fr); }
    .pcp-grid-2, .pcp-grid-3 { grid-template-columns: 1fr; }
    .pcp-sidebar { width: 74px; }
    .pcp-brand-title, .pcp-brand-sub, .pcp-nav-item span, .pcp-logos-strip { display: none; }
  }

  /* ---- Report Center (on-screen professional preview) ---- */
  .pcp-rc-filters { display: grid; grid-template-columns: repeat(4, 1fr); gap: 12px; }
  /* Filter titles in blue-teal (owner's instruction, Oct 2026); a lighter
     shade on the dark theme, which does not define --dm-filter-title in light. */
  .pcp-rc-field label { display: block; font-size: 10.5px; font-weight: 800; text-transform: uppercase; letter-spacing: 0.4px; color: var(--dm-filter-title, #0e7490); margin-bottom: 4px; }
  .pcp-doc-scroll { overflow: auto; background: #e9f1eb; border: 1px solid var(--line); border-radius: 12px; padding: 22px; }
  .pcp-doc {
    background: #fff; margin: 0 auto; box-shadow: 0 6px 24px rgba(15,18,30,0.14);
    padding: 26px 30px; position: relative; font-family: Calibri, Arial, Helvetica, sans-serif; color: #1a1a1a;
  }
  .pcp-doc.portrait { max-width: 794px; }
  .pcp-doc.landscape { max-width: 1123px; }
  .pcp-doc-wm { position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; pointer-events: none; overflow: hidden; }
  .pcp-doc-wm span { font-size: 120px; font-weight: 800; color: rgba(37,78,88,0.07); transform: rotate(-30deg); white-space: nowrap; }
  .pcp-doc-head { display: flex; align-items: center; gap: 14px; padding-bottom: 8px; border-bottom: 2.5px solid #111; position: relative; z-index: 1; }
  .pcp-doc-head img { height: 52px; max-width: 150px; object-fit: contain; }
  .pcp-doc-head-c { flex: 1; text-align: center; }
  .pcp-doc-company { font-size: 16px; font-weight: 800; letter-spacing: 0.3px; }
  .pcp-doc-portal { font-size: 11px; font-weight: 700; color: var(--brand); letter-spacing: 1px; }
  .pcp-doc-title { font-size: 13px; font-weight: 800; margin-top: 4px; text-transform: uppercase; letter-spacing: 0.5px; }
  .pcp-doc-ref { min-width: 130px; text-align: right; font-size: 8px; color: #555; line-height: 1.5; }
  .pcp-doc-ref b { color: #111; font-size: 9px; }
  .pcp-doc-meta { display: grid; grid-template-columns: 1fr 1fr; gap: 2px 22px; padding: 9px 2px 4px; font-size: 10px; position: relative; z-index: 1; }
  .pcp-doc-meta b { display: inline-block; min-width: 96px; color: #333; }
  .pcp-doc-count { text-align: right; font-size: 10px; font-weight: 700; color: #1f2d3d; padding-bottom: 8px; }
  table.pcp-doc-table { width: 100%; border-collapse: collapse; position: relative; z-index: 1; }
  table.pcp-doc-table thead th { background: #1f2d3d; color: #fff; font-size: 9.5px; font-weight: 700; padding: 6px 7px; border: 1px solid #1f2d3d; }
  table.pcp-doc-table tbody td { padding: 5px 7px; border: 1px solid #d5d9e0; font-size: 9.5px; vertical-align: top; word-break: break-word; }
  table.pcp-doc-table tbody tr:nth-child(even) td { background: #eef6f6; }
  .pcp-doc-table .a-right { text-align: right; } .pcp-doc-table .a-center { text-align: center; } .pcp-doc-table .a-left { text-align: left; }
  /* "tbody" makes these as specific as the zebra rule (and later, so they
     win) — a GRAND TOTAL on an even row used to vanish, white on light. */
  table.pcp-doc-table tbody tr.grp td { background: #e8edf3; font-weight: 800; font-size: 10px; }
  table.pcp-doc-table tbody tr.sub td { background: #eef1f5; font-weight: 800; }
  table.pcp-doc-table tbody tr.tot td { background: #1f2d3d; color: #fff; font-weight: 800; font-size: 10.5px; border-color: #1f2d3d; }
  table.pcp-doc-table tr.nf td { text-align: center; font-style: italic; color: #666; letter-spacing: 2px; }
  .pcp-doc-foot { border-top: 1.5px solid #111; margin-top: 6px; padding-top: 5px; font-size: 8.5px; color: #444; display: flex; justify-content: space-between; position: relative; z-index: 1; }
  .pcp-doc-sign { display: flex; justify-content: space-between; gap: 24px; margin-top: 34px; position: relative; z-index: 1; }
  .pcp-doc-sign .box { flex: 1; text-align: center; font-size: 9.5px; }
  .pcp-doc-sign .who { color: #333; margin-bottom: 30px; }
  .pcp-doc-sign .line { border-top: 1px solid #111; padding-top: 3px; font-weight: 700; }
  .pcp-doc-sign .role { font-size: 8.5px; color: #555; }

  @media (max-width: 980px) { .pcp-rc-filters { grid-template-columns: repeat(2, 1fr); } }

  /* ---- Clickable charts + drill-down ---- */
  .pcp-chart-click { cursor: pointer; }
  .pcp-chart-hint { font-size: 10.5px; color: var(--text-mut); margin-top: 8px; display: flex; align-items: center; gap: 5px; }
  .pcp-chart-hint svg { opacity: 0.7; }

  .pcp-drill-backdrop {
    position: fixed; inset: 0; background: rgba(15,18,30,0.5); z-index: 60;
    display: flex; justify-content: flex-end; animation: pcpDrillFade 0.18s ease;
  }
  .pcp-drill {
    width: min(1120px, 97vw); height: 100vh; background: var(--paper); overflow-y: auto;
    box-shadow: -14px 0 46px rgba(0,0,0,0.28); display: flex; flex-direction: column;
    animation: pcpDrillIn 0.24s cubic-bezier(.2,.7,.3,1);
  }
  .pcp-drill.closing { animation: pcpDrillOut 0.2s ease forwards; }
  .pcp-drill-backdrop.closing { animation: pcpDrillFadeOut 0.2s ease forwards; }
  @keyframes pcpDrillFade { from { opacity: 0; } to { opacity: 1; } }
  @keyframes pcpDrillFadeOut { from { opacity: 1; } to { opacity: 0; } }
  @keyframes pcpDrillIn { from { transform: translateX(46px); opacity: 0.3; } to { transform: none; opacity: 1; } }
  @keyframes pcpDrillOut { from { transform: none; opacity: 1; } to { transform: translateX(46px); opacity: 0; } }

  .pcp-drill-head { position: sticky; top: 0; z-index: 3; background: var(--dm-surface, #fff); border-bottom: 1px solid var(--line); padding: 14px 20px; }
  .pcp-breadcrumb { font-size: 11.5px; color: var(--text-mut); display: flex; align-items: center; gap: 6px; flex-wrap: wrap; }
  .pcp-breadcrumb .crumb { display: inline-flex; align-items: center; gap: 6px; }
  .pcp-breadcrumb .crumb.link { color: var(--brand); cursor: pointer; font-weight: 600; }
  .pcp-breadcrumb b { color: var(--text); }
  .pcp-drill-title { font-size: 16.5px; font-weight: 700; margin-top: 5px; display: flex; align-items: center; gap: 9px; }
  .pcp-drill-title .pill { font-size: 11px; font-weight: 700; color: #fff; background: var(--brand); border-radius: 99px; padding: 2px 10px; }
  .pcp-drill-body { padding: 16px 20px 48px; }

  .pcp-drill-toolbar { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; margin-bottom: 12px; }
  .pcp-drill-search { position: relative; flex: 1; min-width: 220px; }
  .pcp-drill-search svg { position: absolute; left: 10px; top: 50%; transform: translateY(-50%); color: var(--text-mut); }
  .pcp-drill-search input { width: 100%; padding: 8px 10px 8px 32px; border: 1px solid var(--line); border-radius: 7px; font-size: 12.5px; }
  .pcp-drill-filters { display: grid; grid-template-columns: repeat(6, 1fr); gap: 8px; margin-bottom: 12px; }
  .pcp-drill-filters .pcp-rc-field label { display: block; font-size: 10px; font-weight: 800; text-transform: uppercase; letter-spacing: 0.3px; color: var(--dm-filter-title, #0e7490); margin-bottom: 3px; }
  /* Every filter title highlighted: pale teal behind blue-teal text
     (owner's choice, Oct 2026). After the label rules above so it wins;
     --dm-filter-title(-bg) are defined only for the dark theme. */
  .pcp-rc-field label, .pcp-drill-filters .pcp-rc-field label,
  .pcp-filterbar label, .pcp-filterbar .pcp-field label, .pcp-filter-label {
    display: inline-block; padding: 2px 7px; border-radius: 5px;
    background: var(--dm-filter-title-bg, #d9f1f5); color: var(--dm-filter-title, #0e7490); font-weight: 800;
  }
  @media (max-width: 980px) { .pcp-drill-filters { grid-template-columns: repeat(2, 1fr); } }

  .pcp-sortable { cursor: pointer; user-select: none; white-space: nowrap; }
  .pcp-sortable:hover { color: var(--brand); }
  .pcp-sort-ind { font-size: 9px; opacity: 0.7; margin-left: 3px; }
  /* Per-column header filters (ColFilterButton). The pop-up is portalled to
     <body>, so it sets its own font, colours and stacking. */
  .pcp-colf-btn {
    display: inline-flex; align-items: center; justify-content: center; vertical-align: middle;
    width: 18px; height: 18px; margin-left: 5px; padding: 0; border-radius: 4px; cursor: pointer;
    /* Yellow so the filters are easy to spot (owner's instruction, Oct 2026):
       a yellow chip with a dark funnel reads on light and dark headers alike.
       A filtered column turns teal (.on). */
    border: 1px solid #e0a800; background: #ffd43b; color: #4a3200;
  }
  .pcp-colf-btn:hover { background: #ffe066; border-color: #c99700; }
  .pcp-colf-btn.on { opacity: 1; color: #fff; background: var(--dm-filter-title, #0e7490); border-color: var(--dm-filter-title, #0e7490); }
  .pcp-colf-pop {
    position: fixed; z-index: 1300; width: 260px; padding: 10px; border-radius: 10px;
    background: var(--dm-surface, #fff); color: var(--text); border: 1px solid var(--line);
    box-shadow: 0 12px 32px rgba(0,0,0,0.22); font-family: var(--font-ui); font-size: 12.5px;
    text-transform: none; letter-spacing: normal; font-weight: 400; text-align: left;
  }
  .pcp-colf-title { font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.4px; color: var(--dm-filter-title, #0e7490); margin-bottom: 6px; }
  .pcp-colf-pop .pcp-input { width: 100%; margin-bottom: 6px; }
  .pcp-colf-list { max-height: 240px; overflow-y: auto; border-top: 1px solid var(--line); border-bottom: 1px solid var(--line); padding: 4px 0; }
  .pcp-colf-item { display: flex; align-items: flex-start; gap: 7px; padding: 4px 4px; border-radius: 5px; cursor: pointer; line-height: 1.35; }
  .pcp-colf-item:hover { background: var(--brand-soft); }
  .pcp-colf-item input { margin-top: 2px; flex-shrink: 0; }
  .pcp-colf-item span { overflow-wrap: anywhere; }
  .pcp-colf-all { font-weight: 600; }
  .pcp-colf-empty { padding: 8px 4px; color: var(--text-mut); }
  .pcp-colf-foot { display: flex; justify-content: space-between; gap: 8px; margin-top: 8px; }
  /* A record number that opens its source record (RequestNoLink). */
  .pcp-linkcell {
    background: none; border: 0; padding: 0; font: inherit; font-weight: 600; cursor: pointer; white-space: nowrap;
    color: var(--dm-filter-title, #0e7490); text-decoration: underline; text-underline-offset: 2px;
  }
  .pcp-linkcell:hover { color: var(--brand); }

  .pcp-detail-card { background: var(--dm-surface, #fff); border: 1px solid var(--line); border-left: 3px solid var(--brand); border-radius: 8px; padding: 14px 16px; margin: 2px 0 6px; }
  .pcp-detail-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px 20px; font-size: 12px; }
  .pcp-detail-grid .lbl { font-size: 10px; text-transform: uppercase; letter-spacing: 0.3px; color: var(--text-mut); font-weight: 700; }
  @media (max-width: 760px) { .pcp-detail-grid { grid-template-columns: 1fr 1fr; } }
  .pcp-receipts { display: flex; flex-wrap: wrap; gap: 10px; margin-top: 10px; }
  .pcp-receipt { display: inline-flex; flex-direction: column; align-items: center; gap: 4px; width: 92px; text-decoration: none; color: var(--text); }
  .pcp-receipt img { width: 92px; height: 66px; object-fit: cover; border-radius: 6px; border: 1px solid var(--line); }
  .pcp-receipt .fileicon { width: 92px; height: 66px; border-radius: 6px; border: 1px solid var(--line); background: #eef6f6; display: flex; align-items: center; justify-content: center; }
  .pcp-receipt span { font-size: 10px; color: var(--text-mut); max-width: 92px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .pcp-receipt-link { color: var(--brand); font-weight: 600; cursor: pointer; }

  .pcp-pager { display: flex; align-items: center; gap: 10px; justify-content: flex-end; margin-top: 14px; font-size: 12px; color: var(--text-mut); }
  .pcp-drill-count { font-size: 12px; color: var(--text-mut); }

  /* ---- PCF Documents ---- */
  .pcp-dropzone { border: 2px dashed #b9cfc1; border-radius: 12px; padding: 26px; text-align: center; cursor: pointer; transition: border-color 0.15s, background 0.15s; background: #f7fbf8; }
  .pcp-dropzone:hover { border-color: var(--brand); }
  .pcp-dropzone.over { border-color: var(--brand); background: var(--brand-soft); }
  .pcp-progress { height: 8px; background: #e9f1eb; border-radius: 99px; overflow: hidden; }
  .pcp-progress-bar { height: 100%; background: var(--brand); border-radius: 99px; transition: width 0.2s ease; }
  .pcp-hint { font-size: 12px; color: var(--text-mut); background: #eef6f6; border-radius: 7px; padding: 8px 10px; }
  .pcp-check { display: inline-flex; align-items: center; gap: 6px; font-size: 12px; color: var(--text-mut); font-weight: 600; }
  .pcp-iconbtn { background: none; border: none; padding: 4px; margin: 0 1px; border-radius: 6px; cursor: pointer; color: var(--text-mut); vertical-align: middle; }
  .pcp-iconbtn:hover { background: #e9f1eb; color: var(--text); }

  /* ---- Interactive department drill-down ---- */
  .pcp-mini-stat { background: #eef6f6; border: 1px solid var(--line); border-radius: 8px; padding: 8px 10px; }
  .pcp-mini-stat .lbl { font-size: 9.5px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.3px; color: var(--text-mut); }
  .pcp-mini-stat .val { font-size: 14px; font-weight: 800; margin-top: 2px; }
  .pcp-filter-chip { display: inline-flex; align-items: center; gap: 7px; font-size: 12px; background: var(--brand-soft); color: var(--brand-dark); border: 1px solid #cfe5d7; border-radius: 99px; padding: 4px 6px 4px 12px; font-weight: 600; }
  .pcp-filter-chip button { display: inline-flex; align-items: center; justify-content: center; background: var(--brand); color: #fff; border: none; border-radius: 99px; width: 18px; height: 18px; cursor: pointer; padding: 0; }

  /* The Sep 2026 "all portal text in bold" override is removed (owner's
     instruction, Oct 2026): bold only where each element's own style asks
     for it — titles, headings, table headers, totals, amounts, key labels. */
  /* Approval Module (Grace Gan's decision screen): larger, higher-contrast
     text. The whole page body is scaled 10% (most sizes here are fixed px, so
     a base font-size alone would not reach them), and the grey secondary text
     is darkened. Pop-ups sit outside .pcp-content, so they are not scaled and
     still fit the window. Dark mode's lighter grey is set further down. */
  .pcp-approval-page { --text-mut: #3a4a41; }
  .pcp-approval-page > .pcp-content { zoom: 1.1; }

  /* ---- Print (management report) ---- */
  @media print {
    .pcp-sidebar, .pcp-topbar, .pcp-tabs, .pcp-no-print { display: none !important; }
    .pcp-root { display: block; }
    .pcp-content { padding: 0 !important; }
    .pcp-freeze { position: static; margin: 0; padding: 0; background: none; }
    .pcp-content > .pcp-tabs, .pcp-content .pcp-filterbar, .pcp-content > .pcp-card { position: static; }
    .pcp-card { border: 1px solid #ccc; break-inside: avoid; }
    body, .pcp-root { background: #fff !important; }
    table.pcp-table thead th { background: #f0f0f0 !important; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
  }

  /* ---- Corporate Teal theme: light mode only (Oct 2026) ----
     Owner's choice: #88BDBC pewter teal (accents, active item), #254E58 dark
     slate teal (sidebar, headings, primary buttons), #112D32 deep teal (banner
     depth, small text accents), #4F4A41 / #6E6658 warm browns (tiles, muted
     text). Very light teal page, white cards and header. Scoped to
     :root:not([data-theme="dark"]) so dark mode keeps its own look. The
     sidebar reads its text colours from --sb-fg / --sb-mut (also used by its
     inline styles). Status colours (green / amber / red badges) are unchanged. */
  :root:not([data-theme="dark"]) .pcp-sidebar {
    --sb-fg: #e6f0f0; --sb-mut: #88bdbc;
    background: linear-gradient(180deg, #254e58 0%, #1d414a 100%); color: #e6f0f0;
    border-right: 0; box-shadow: 2px 0 14px rgba(17,45,50,0.18);
  }
  :root:not([data-theme="dark"]) .pcp-brand-row { border-bottom-color: rgba(255,255,255,0.12); }
  :root:not([data-theme="dark"]) .pcp-brand-title { color: #ffffff; }
  :root:not([data-theme="dark"]) .pcp-brand-sub,
  :root:not([data-theme="dark"]) .pcp-nav-group-label { color: #88bdbc; }
  :root:not([data-theme="dark"]) .pcp-brand-mark { background: linear-gradient(135deg, #88bdbc, #4f8f93); }
  :root:not([data-theme="dark"]) .pcp-nav::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.18); }
  :root:not([data-theme="dark"]) .pcp-nav-item { color: #e6f0f0; font-weight: 600; transition: background 0.18s ease, color 0.18s ease; }
  :root:not([data-theme="dark"]) .pcp-nav-item svg { color: #88bdbc; }
  :root:not([data-theme="dark"]) .pcp-nav-item:hover { background: rgba(255,255,255,0.08); color: #ffffff; }
  :root:not([data-theme="dark"]) .pcp-nav-item.active { background: #88bdbc; color: #112d32; font-weight: 800; box-shadow: inset 3px 0 0 #ffffff; }
  :root:not([data-theme="dark"]) .pcp-nav-item.active svg { color: #112d32; }
  :root:not([data-theme="dark"]) .pcp-sidebar-foot { border-top-color: rgba(255,255,255,0.12); }
  :root:not([data-theme="dark"]) .pcp-user-card,
  :root:not([data-theme="dark"]) .pcp-user-row,
  :root:not([data-theme="dark"]) .pcp-theme-toggle { background: rgba(255,255,255,0.08); border: 1px solid rgba(255,255,255,0.14); }
  :root:not([data-theme="dark"]) .pcp-user-name { color: #ffffff; }
  :root:not([data-theme="dark"]) .pcp-role-badge,
  :root:not([data-theme="dark"]) .pcp-user-card .pcp-role-badge { background: rgba(136,189,188,0.18); border: 1px solid rgba(136,189,188,0.35); color: #e6f0f0; }
  :root:not([data-theme="dark"]) .pcp-user-email { color: #b9d6d5; }
  :root:not([data-theme="dark"]) .pcp-theme-toggle button { color: #b9d6d5; transition: background 0.18s ease, color 0.18s ease; }
  :root:not([data-theme="dark"]) .pcp-theme-toggle button:hover { color: #ffffff; background: rgba(255,255,255,0.10); }
  :root:not([data-theme="dark"]) .pcp-theme-toggle button.on { background: #88bdbc; color: #112d32; }
  :root:not([data-theme="dark"]) .pcp-sidebar .pcp-btn-ghost:hover { background: rgba(255,255,255,0.08); color: #ffffff; }
  :root:not([data-theme="dark"]) .pcp-logos-strip { background: #f2f8f8; border: 0; }

  /* Header: white; page: very light teal with a soft wash at the top. */
  :root:not([data-theme="dark"]) .pcp-topbar {
    background: rgba(255,255,255,0.95); border-bottom-color: #d3e3e3; box-shadow: 0 2px 10px rgba(17,45,50,0.05);
    -webkit-backdrop-filter: blur(6px); backdrop-filter: blur(6px);
  }
  :root:not([data-theme="dark"]) .pcp-topbar h1,
  :root:not([data-theme="dark"]) .pcp-section-title { color: var(--heading); }
  :root:not([data-theme="dark"]) .pcp-main { background: linear-gradient(180deg, #e6f0f0 0px, #f2f8f8 280px); }
  /* Yellow "reverted" highlight cards keep their own border and glow. */
  :root:not([data-theme="dark"]) .pcp-card:not(.pcp-revert-hl) { border-color: #d3e3e3; box-shadow: 0 1px 2px rgba(17,45,50,0.05), 0 8px 20px rgba(17,45,50,0.06); }
  :root:not([data-theme="dark"]) .pcp-kpi::before { background: var(--accent); }

  /* Plant tabs. */
  :root:not([data-theme="dark"]) .pcp-tab { color: #3a352d; font-weight: 700; }
  :root:not([data-theme="dark"]) .pcp-tab:hover { color: #112d32; }
  :root:not([data-theme="dark"]) .pcp-tab.active { color: #254e58; border-bottom-color: #254e58; }

  /* Tables: light teal header, teal hover. */
  :root:not([data-theme="dark"]) table.pcp-table thead th { background: #e6f0f0; color: #254e58; border-bottom-color: #d3e3e3; }
  :root:not([data-theme="dark"]) table.pcp-table tbody td { transition: background 0.15s ease; }
  :root:not([data-theme="dark"]) table.pcp-table tbody tr:nth-child(even) td { background: #f7fbfb; }
  :root:not([data-theme="dark"]) table.pcp-table tbody tr:hover td { background: #e3efef; }

  /* Buttons: slate teal primary with white text (9:1); soft teal hover. */
  :root:not([data-theme="dark"]) .pcp-btn { transition: background 0.18s ease, border-color 0.18s ease, color 0.18s ease, box-shadow 0.18s ease; }
  /* The coloured buttons — yellow Upload / Add Line and Float Expenses, blue
     Rotate, green Save File — keep their own colours and hovers. */
  :root:not([data-theme="dark"]) .pcp-btn:not(.pcp-btn-upload):not(.pcp-btn-float):not(.pcp-btn-rotate):not(.pcp-btn-savefile):hover {
    background: #e3efef; border-color: #88bdbc; color: #254e58;
  }
  :root:not([data-theme="dark"]) .pcp-btn-primary { background: #254e58; border-color: #254e58; color: #ffffff; box-shadow: 0 2px 6px rgba(37,78,88,0.30); }
  :root:not([data-theme="dark"]) .pcp-btn-primary:hover { background: #112d32; border-color: #112d32; color: #ffffff; }
  :root:not([data-theme="dark"]) .pcp-btn-ghost:hover { background: #e3efef; }
  :root:not([data-theme="dark"]) .pcp-btn-danger:hover { background: var(--red-bg); border-color: #f1c4c0; color: var(--danger); }
  :root:not([data-theme="dark"]) .pcp-input:focus,
  :root:not([data-theme="dark"]) .pcp-select:focus { border-color: #254e58; box-shadow: 0 0 0 3px rgba(136,189,188,0.35); }

  /* ---- Dark mode ----
     Switched by data-theme="dark" on <html> (set in index.html, toggled by
     <ThemeToggle>). Screen only: printing always uses the light theme above,
     and the report preview (.pcp-doc) stays a white sheet of paper because it
     shows what will print. Mostly re-points the variables at the top of this
     file; the rest overrides the light colours written directly into rules.
     Components with an inline light colour use var(--dm-..., <light colour>),
     so light mode keeps its exact colour and only dark mode defines --dm-*. */
  @media screen {
    :root[data-theme="dark"] {
      color-scheme: dark;
      --ink: #0f2226;
      --ink-2: #163035;
      --paper: #0c181b;
      --paper-2: #101e21;
      --hover: #19363b;
      --accent: #357a80;
      --accent-ink: #ffffff;
      --heading: #a9d4d3;
      --card: #132327;
      --line: #273f44;
      --line-soft: #1e3337;
      --row-divider: #36565d;
      --text: #e2ecec;
      --text-mut: #9db4b5;
      --brand: #357a80;
      --brand-dark: #a9d4d3;
      --brand-soft: #19363b;
      --mint: #357a80;
      --mint-bg: #1d4046;
      --danger: #e5645a;
      --danger-dark: #f29a91;
      --amber: #e0a43a;
      --amber-bg: #372c14;
      --green: #62c68b;
      --green-bg: #173424;
      --red-bg: #3a1f1d;
      --blue-bg: #182a40;
      --blue: #82b2ec;
      --orange: #f0975c;
      --orange-bg: #3b2617;
      --purple: #b7a1f2;
      --purple-bg: #29233f;
      --shadow-sm: 0 1px 2px rgba(0,0,0,0.35);
      --shadow-md: 0 6px 18px rgba(0,0,0,0.45);
      --dm-surface: #132327;
      --dm-input: #0e1a1d;
      --dm-subtle: #101e21;
      --dm-filter-title: #5cc8d8;
      --dm-filter-title-bg: #123a42;
      --dm-ok-bg: #173424; --dm-ok-line: #2c5a3e; --dm-ok-text: #62c68b;
      --dm-bad-bg: #3a1f1d; --dm-bad-line: #6b3530; --dm-bad-text: #f29a91;
      --dm-alarm-read: #132327;
      --dm-alarm-due1: #3b2617; --dm-alarm-due0: #3f2415; --dm-alarm-overdue: #3a1f1d;
    }
    [data-theme="dark"] .pcp-approval-page { --text-mut: #c5d8d8; }
    [data-theme="dark"] .pcp-nav-item.active { background: var(--mint-bg); color: #dff0f0; }

    /* Surfaces that were a fixed pale tint. (The plain-white ones — buttons,
       modals, pop-overs, inputs — read var(--dm-surface / --dm-input, #fff)
       in their own rule, so hover and ghost variants keep working.) */
    [data-theme="dark"] .pcp-drill-search input { background: var(--dm-input); color: var(--text); }
    [data-theme="dark"] .pcp-btn-primary:hover { background: #5b9fa3; border-color: #5b9fa3; color: #fff; }
    [data-theme="dark"] .pcp-btn-danger:hover { border-color: var(--dm-bad-line); }
    [data-theme="dark"] table.pcp-table thead th { background: #1b3034; }
    [data-theme="dark"] table.pcp-table tbody tr:nth-child(even) td { background: #172a2e; }
    [data-theme="dark"] table.pcp-table tbody tr:hover td { background: var(--brand-soft); }
    [data-theme="dark"] table.pcp-table tfoot td { background: #1b3034; }
    [data-theme="dark"] table.pcp-table tbody tr.pcp-rr-row.on { background: #33201f; }
    [data-theme="dark"] .pcp-row-focus td { background: #3d3414 !important; }
    [data-theme="dark"] .pcp-badge-gray { background: #22383d; }
    [data-theme="dark"] .pcp-collapse-head:hover { background: #1b3034; }
    [data-theme="dark"] .pcp-ss-btn:disabled { background: #172a2e; }
    [data-theme="dark"] .pcp-doc-tile-head { background: #172a2e; }
    [data-theme="dark"] .pcp-doc-frame { background: #0a1214; }
    [data-theme="dark"] .pcp-notif-item { border-bottom-color: var(--line-soft); }
    [data-theme="dark"] .pcp-notif-item:hover, [data-theme="dark"] .pcp-reminder-bell:hover { background: #1b3034; }
    [data-theme="dark"] .pcp-stl-banner.tone-amber,
    [data-theme="dark"] .pcp-stl-banner.tone-blue,
    [data-theme="dark"] .pcp-stl-banner.tone-green,
    [data-theme="dark"] .pcp-stl-banner.tone-red { border-color: var(--line); }
    [data-theme="dark"] .pcp-stl-banner.tone-amber { border-left-color: var(--amber); }
    [data-theme="dark"] .pcp-stl-banner.tone-blue { border-left-color: var(--blue); }
    [data-theme="dark"] .pcp-stl-banner.tone-green { border-left-color: var(--green); }
    [data-theme="dark"] .pcp-stl-banner.tone-red { border-left-color: var(--danger); }
    [data-theme="dark"] .pcp-stl-due.soon { border-color: #5a4520; }
    [data-theme="dark"] .pcp-stl-entry { border-bottom-color: var(--line); }
    [data-theme="dark"] .pcp-login-input.invalid .pcp-input { background: #2a1917; }
    [data-theme="dark"] .pcp-login-alert { border-color: var(--dm-bad-line); }
    [data-theme="dark"] .pcp-login-help,
    [data-theme="dark"] .pcp-hint,
    [data-theme="dark"] .pcp-mini-stat,
    [data-theme="dark"] .pcp-receipt .fileicon { background: #172a2e; }
    [data-theme="dark"] .pcp-login-caps { color: var(--amber); }
    /* The logos are black and red; give them the same light plate the sidebar uses. */
    [data-theme="dark"] .pcp-login-pane .pcp-brand-logos { background: #f2f8f8; padding: 6px 12px; border-radius: 10px; }
    [data-theme="dark"] .pcp-dropzone { background: #101e21; border-color: #2f5a60; }
    [data-theme="dark"] .pcp-progress { background: #22383d; }
    [data-theme="dark"] .pcp-iconbtn:hover { background: #22383d; }
    [data-theme="dark"] .pcp-filter-chip { border-color: #2f5a60; }
    [data-theme="dark"] .pcp-alarm-note { background: rgba(229,100,90,0.12); }
    [data-theme="dark"] .pcp-home-due.orange { background: var(--orange-bg); color: var(--orange); }
    [data-theme="dark"] .pcp-home-due.yellow { color: var(--amber); }
    [data-theme="dark"] ::-webkit-scrollbar-thumb { background: #375156; }
    /* The report preview is a sheet of paper: dark desk, white page. */
    [data-theme="dark"] .pcp-doc-scroll { background: #0a1214; }

    /* Charts (recharts): grid lines, axis text, tooltip, legend. */
    [data-theme="dark"] .recharts-cartesian-grid line { stroke: #273f44; }
    [data-theme="dark"] .recharts-cartesian-axis-tick-value { fill: #9db4b5; }
    [data-theme="dark"] .recharts-default-tooltip {
      background: var(--card) !important; border-color: var(--line) !important; color: var(--text);
    }
    [data-theme="dark"] .recharts-legend-item-text { color: var(--text) !important; }
    [data-theme="dark"] .recharts-pie-label-text { fill: var(--text); }
    [data-theme="dark"] .recharts-tooltip-cursor { fill: rgba(255,255,255,0.05); }
  }
`;

/* Modules that get their OWN separate tab per plant (Manila / Warner / Disney /
   RG and Co.). Each plant + module pair is a distinct nav tab so a custodian
   only ever sees the tabs for the plant(s) they are allowed to access. */
const PLANT_MODULES = [
  { key: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { key: "requests", label: "Petty Cash Requests", icon: ClipboardList },
  { key: "disbursements", label: "Release Ledger", icon: Receipt },
  { key: "liquidation", label: "Liquidation", icon: FileSpreadsheet },
  { key: "reimbursement", label: "Reimbursement", icon: ArrowLeftRight },
  { key: "replenishment", label: "Replenishment", icon: RefreshCw },
  { key: "history", label: "Transaction History", icon: History },
  { key: "report", label: "Reports", icon: FileText },
];
const PLANT_MODULE_KEYS = PLANT_MODULES.map((m) => m.key);

/* System-wide modules that stay as a single shared tab (not per plant). */
const GLOBAL_MODULES = [
  { key: "documents", label: "PCF Documents", icon: FolderOpen },
  { key: "audit", label: "Audit Trail", icon: ShieldCheck },
  { key: "masterdata", label: "Funds & Master Data", icon: Database },
  { key: "users", label: "User Management", icon: UserCog },
  { key: "settings", label: "System Settings", icon: Settings },
];

/* Cross-plant approval workspace. Checking and approval is one person's queue
   across every company, so it is NOT a per-plant tab — see src/23-approvals.jsx. */
const APPROVAL_MODULES = [
  { key: "approvals", label: "Approval Module", icon: ClipboardCheck },
  /* View-only: every final-approved transaction (23b-approved.jsx). */
  { key: "approved", label: "Approved Module", icon: CircleCheck },
];

/* Accounting's step of the approval chain (23c-accounting.jsx):
   ACCOUNTING_MODULE_EMAILS — Accounting and the System Superuser. */
const ACCOUNTING_MODULES = [
  { key: "acct-approval", label: "Accounting - Approval", icon: Landmark },
  { key: "acct-approved", label: "Accounting - Approved", icon: ShieldCheck },
];

/* Consolidated monitoring modules that span every plant in one shared view.
   The Liquidation Aging report lives here so it always covers ALL plants. */
const MONITORING_MODULES = [
  { key: "aging", label: "Liquidation Aging", icon: Clock },
  /* Cash position of every fund (26-pcf-analysis.jsx). */
  { key: "analysis", label: "PCF Analysis", icon: Wallet },
  /* Custodians' denomination cash count (27-cash-count.jsx). */
  { key: "cashcount", label: "Cash Count", icon: Banknote },
];

/* Encode / decode a plant-scoped tab key, e.g. "A1+::requests". */
const TAB_SEP = "::";
const plantTabKey = (plantCode, moduleKey) => plantCode + TAB_SEP + moduleKey;
const parseTab = (tab) => {
  const i = (tab || "").indexOf(TAB_SEP);
  if (i === -1) return { plant: null, module: tab };
  return { plant: tab.slice(0, i), module: tab.slice(i + TAB_SEP.length) };
};

/* The two company logos, consistently sized and spaced (see .pcp-brand-logos).
   For light backgrounds; on a dark one, wrap it in a light plate. */
function BrandLogos({ compact, all }) {
  return (
    <div className={"pcp-brand-logos" + (compact ? " compact" : "") + (all ? " all" : "")}>
      <img className="bl-a1" src={LOGO_A1_T} alt="A1+ Multinational Packaging, Inc" />
      <span className="bl-sep" aria-hidden="true" />
      <img className="bl-spi" src={LOGO_SPI_T} alt="Starkson Packaging, Inc." />
      {/* `all`: every company in the portal (sign-in page). */}
      {all && (<>
        <span className="bl-sep" aria-hidden="true" />
        <img className="bl-hamfi" src={REPORT_LOGO_HAMFI} alt="Happy Alliance Mono Film, Inc." onError={(e) => { e.currentTarget.style.display = "none"; }} />
        <span className="bl-sep" aria-hidden="true" />
        <img className="bl-rg" src={REPORT_LOGO_RG} alt="RG & Co. Property Management Corporation" />
      </>)}
    </div>
  );
}

/* Light / Dark / System switch for the sidebar. The preference is per browser
   (window.PCP_THEME in index.html owns storage and applies it to <html>). */
const THEME_OPTIONS = [
  { key: "light", label: "Light", icon: Sun },
  { key: "dark", label: "Dark", icon: Moon },
  { key: "system", label: "Match my computer", icon: Monitor },
];
function ThemeToggle() {
  const api = window.PCP_THEME;
  const [theme, setTheme] = useState(() => (api ? api.get() : "light"));
  useEffect(() => {
    const on = () => setTheme(api ? api.get() : "light");
    window.addEventListener("pcp-theme", on);
    return () => window.removeEventListener("pcp-theme", on);
  }, []);
  if (!api) return null;
  return (
    <div className="pcp-theme-toggle" role="radiogroup" aria-label="Display theme">
      {THEME_OPTIONS.map((o) => {
        const Icon = o.icon;
        return (
          <button key={o.key} type="button" role="radio" aria-checked={theme === o.key}
            className={theme === o.key ? "on" : ""} title={o.label} onClick={() => api.set(o.key)}>
            <Icon size={13} />
          </button>
        );
      })}
    </div>
  );
}

/* Login Successful pop-up (App, right after a real sign-in). Everything shown
   comes from `info` = { name, email, plants }. Closes by itself after 4 s, or
   on Continue / Escape / a click outside; Continue takes focus on open. */
function LoginSuccessModal({ info, onClose }) {
  const btnRef = useRef(null);
  const closeRef = useRef(onClose);
  closeRef.current = onClose;
  useEffect(() => {
    if (btnRef.current) btnRef.current.focus();
    const t = setTimeout(() => closeRef.current(), 4000);
    const onKey = (e) => { if (e.key === "Escape") closeRef.current(); };
    window.addEventListener("keydown", onKey);
    return () => { clearTimeout(t); window.removeEventListener("keydown", onKey); };
  }, []);
  if (!info) return null;
  return (
    <div className="pcp-loginpop-backdrop" onClick={() => closeRef.current()}>
      <div className="pcp-loginpop" role="alertdialog" aria-modal="true" aria-labelledby="pcp-loginpop-title"
        onClick={(e) => e.stopPropagation()}>
        <div className="pcp-loginpop-check" aria-hidden="true"><Check size={26} strokeWidth={3} /></div>
        <div className="pcp-loginpop-kicker" id="pcp-loginpop-title">✓ Login Successful</div>
        <div className="pcp-loginpop-hello">Welcome back, {info.name}!</div>
        <div className="pcp-loginpop-lead">You are now logged in to the PCF Portal.</div>
        <dl className="pcp-loginpop-details">
          <dt>Account</dt><dd>{info.email || "—"}</dd>
          <dt>Plant</dt><dd>{info.plants || "—"}</dd>
        </dl>
        <div className="pcp-loginpop-wish">Have a productive day! 😊</div>
        <button ref={btnRef} type="button" className="pcp-loginpop-btn" onClick={() => closeRef.current()}>
          <Check size={15} strokeWidth={3} /> Continue
        </button>
        <span className="pcp-loginpop-timer" aria-hidden="true" />
      </div>
    </div>
  );
}

/* Sidebar switch for the UI sounds (playSound in 02-helpers.jsx). Turning them
   on plays the chime once, so the user hears what they enabled. */
function SoundToggle() {
  const [on, setOn] = useState(soundsEnabled);
  useEffect(() => {
    const h = () => setOn(soundsEnabled());
    window.addEventListener(SOUND_EVENT, h);
    return () => window.removeEventListener(SOUND_EVENT, h);
  }, []);
  const toggle = () => {
    setSoundsEnabled(!on);
    if (!on) playSound("chime");
  };
  return (
    <button type="button" className="pcp-btn pcp-btn-sm pcp-btn-ghost" aria-pressed={on}
      style={{ color: "var(--sb-fg, #d9e8df)", width: "100%", justifyContent: "flex-start", marginTop: 2 }}
      onClick={toggle} title={on ? "Turn off notification sounds" : "Turn on notification sounds"}>
      {on ? <Volume2 size={13} /> : <VolumeX size={13} />} Sounds: {on ? "On" : "Off"}
    </button>
  );
}

function Sidebar({ tab, setTab, role, roleLabel, navGroups, userEmail, userName, financeCheckerNames, financeChecker, onFinanceChecker, checkerLabel, onSignOut, onChangePassword, onManageMfa }) {
  const groups = navGroups || [];
  return (
    <aside className="pcp-sidebar">
      <div className="pcp-brand-row">
        <div className="pcp-brand-mark"><Wallet size={18} /></div>
        <div>
          <div className="pcp-brand-title">Petty Cash System</div>
          <div className="pcp-brand-sub">Imprest Fund System</div>
        </div>
      </div>
      <nav className="pcp-nav">
        {groups.map((group) => (
          <div className="pcp-nav-group" key={group.key}>
            {group.label && <div className="pcp-nav-group-label">{group.label}</div>}
            {/* A small note under a heading, e.g. VIEW ONLY under APPROVALS - GRACE GAN. */}
            {group.note && <div className="pcp-nav-group-note" style={{ fontSize: 9.5, fontWeight: 800, letterSpacing: 0.6, textTransform: "uppercase", color: "#f5c518", margin: "-2px 0 4px 8px" }}>{group.note}</div>}
            {group.items.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.tabKey}
                  className={"pcp-nav-item" + (tab === item.tabKey ? " active" : "")}
                  onClick={() => setTab(item.tabKey)}
                >
                  <Icon size={16} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
        ))}
      </nav>
      <div className="pcp-sidebar-foot">
        {(userName || role) && (
          <div className="pcp-user-card" title="Signed-in user">
            {userName && <div className="pcp-user-name">{userName}</div>}
            {/* Finance Checker — who on the shared Finance account is checking
                (FINANCE_CHECKER_NAMES); stamped on every transaction they approve. */}
            {financeCheckerNames && financeCheckerNames.length > 0 && onFinanceChecker && (
              <label style={{ display: "block", marginTop: 6 }}>
                <span style={{ display: "block", fontSize: 10.5, color: "var(--sb-mut, #9fbcab)", marginBottom: 2 }}>{checkerLabel || "Finance Checker:"}</span>
                <select value={financeChecker || ""} onChange={(e) => onFinanceChecker(e.target.value)}
                  title="Select your name before checking transactions"
                  style={{ width: "100%", fontSize: 12, padding: "4px 6px", borderRadius: 6,
                    border: financeChecker ? "1px solid rgba(255,255,255,0.25)" : "1px solid #f0b429",
                    background: "#fff", color: "#1d2b23" }}>
                  <option value="">— Select Name —</option>
                  {financeCheckerNames.map((n) => <option key={n} value={n}>{n}</option>)}
                </select>
              </label>
            )}
            {role && <div className="pcp-role-badge" style={{ marginTop: 4 }}><UserCog size={13} /> <span>{roleLabel || (ROLES[role] ? ROLES[role].label : role)}</span></div>}
          </div>
        )}
        {userEmail && (
          <div className="pcp-user-row">
            <span className="pcp-user-email" title={userEmail}>{userEmail}</span>
            <button className="pcp-btn pcp-btn-sm pcp-btn-ghost" style={{ color: "var(--sb-fg, #d9e8df)" }} onClick={onSignOut} title="Sign out">
              <LogOut size={13} />
            </button>
          </div>
        )}
        {onChangePassword && (
          <button className="pcp-btn pcp-btn-sm pcp-btn-ghost" style={{ color: "var(--sb-fg, #d9e8df)", width: "100%", justifyContent: "flex-start", marginTop: 2 }} onClick={onChangePassword} title="Change your password">
            <KeyRound size={13} /> Change Password
          </button>
        )}
        {onManageMfa && (
          <button className="pcp-btn pcp-btn-sm pcp-btn-ghost" style={{ color: "var(--sb-fg, #d9e8df)", width: "100%", justifyContent: "flex-start", marginTop: 2 }} onClick={onManageMfa} title="Add or remove authenticator devices">
            <ShieldCheck size={13} /> Authenticator Devices
          </button>
        )}
        <ThemeToggle />
        <SoundToggle />
        <div className="pcp-logos-strip">
          <BrandLogos compact />
        </div>
        <div style={{ fontSize: 10.5, color: "var(--sb-mut, #9fbcab)", padding: "2px 6px" }}>
          A1+ Multinational Packaging, Inc · Starkson Packaging, Inc.
        </div>
      </div>
    </aside>
  );
}

/* TOTAL DOCUMENTS + TOTAL AMOUNT boxes — the same yellow boxes as the
   Approval Module header (.pcp-doc-total), shared so Liquidation and
   Reimbursement look identical. `amount` is the sum of the amounts on every
   uploaded document. Display only. */
function DocTotalBoxes({ count, amount, approved }) {
  return (
    <>
      <div className="pcp-liq-metric pcp-doc-total" title="Total uploaded supporting documents">
        <div className="pcp-kpi-label">Total Documents</div>
        <div className="pcp-doc-total-num"><Paperclip size={16} strokeWidth={2.6} /> {count}</div>
      </div>
      <div className="pcp-liq-metric pcp-doc-total"
        title={`Sum of the amounts on all ${count} uploaded documents${approved != null ? ` · approved: ${peso(approved)}` : ""}`}>
        <div className="pcp-kpi-label">Total Amount</div>
        <div className="pcp-doc-total-num">{pesoB(amount)}</div>
      </div>
    </>
  );
}

/* Upload status pop-ups (showToast in 02-helpers.jsx). Fixed at the top
   centre of the screen, above every modal, so the user sees the outcome
   without scrolling. Success closes itself after 5 s, a warning after 9 s, a
   failure after 12 s; each has a close button, and hovering pauses nothing —
   it simply stays until its time is up or it is closed. */
const TOAST_ICON = { success: CircleCheck, error: X, warning: AlertTriangle };
const TOAST_MS = { success: 5000, warning: 9000, error: 12000 };
function ToastHost() {
  const [items, setItems] = useState([]);
  useEffect(() => {
    const timers = new Set();
    const onToast = (e) => {
      const t = { id: uid("toast"), ...(e.detail || {}) };
      setItems((xs) => [...xs.slice(-3), t]);
      const h = setTimeout(() => { timers.delete(h); setItems((xs) => xs.filter((x) => x.id !== t.id)); }, TOAST_MS[t.type] || 6000);
      timers.add(h);
    };
    window.addEventListener(TOAST_EVENT, onToast);
    return () => { window.removeEventListener(TOAST_EVENT, onToast); timers.forEach(clearTimeout); };
  }, []);
  if (!items.length) return null;
  return (
    <div className="pcp-toasts" role="status" aria-live="polite">
      {items.map((t) => {
        const Icon = TOAST_ICON[t.type] || Bell;
        return (
          <div key={t.id} className={"pcp-toast pcp-toast-" + (t.type || "info")}>
            <span className="pcp-toast-icon"><Icon size={18} strokeWidth={2.6} /></span>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div className="pcp-toast-title">{t.title}</div>
              {t.detail && <div className="pcp-toast-detail">{t.detail}</div>}
            </div>
            <button type="button" className="pcp-toast-x" onClick={() => setItems((xs) => xs.filter((x) => x.id !== t.id))} title="Close"><X size={15} /></button>
          </div>
        );
      })}
    </div>
  );
}

/* ---- Upload status window (startUploadBatch in 02-helpers.jsx) ----
   Bottom-right, above every modal. One card per upload batch, one line per
   file: uploading → uploaded / failed with the reason. A batch where every
   file uploaded closes itself after 6 s; a batch with any failure stays until
   closed, so the files to upload again are never lost from view. Also stops
   the browser from opening a file dropped outside an upload area (which would
   navigate away from the portal and lose unsaved work). */
function UploadStatusHost() {
  const [batches, setBatches] = useState([]);
  useEffect(() => {
    const timers = new Set();
    const onEvent = (e) => {
      const d = (e && e.detail) || {};
      setBatches((bs) => {
        if (d.op === "start") {
          const b = { id: d.id, title: d.title, files: (d.files || []).map((f) => ({ ...f, status: "uploading", reason: "" })) };
          return [...bs.slice(-2), b];
        }
        return bs.map((b) => {
          if (b.id !== d.id) return b;
          const files = b.files.map((f, i) => (i === d.index ? { ...f, status: d.ok ? "ok" : "fail", reason: d.reason } : f));
          const finished = files.every((f) => f.status !== "uploading");
          if (finished && !b.finished) {
            const allOk = files.every((f) => f.status === "ok");
            playSound(allOk ? "chime" : "attention");
            if (allOk) {
              const h = setTimeout(() => { timers.delete(h); setBatches((xs) => xs.filter((x) => x.id !== b.id)); }, 6000);
              timers.add(h);
            }
          }
          return { ...b, files, finished };
        });
      });
    };
    /* A file dropped anywhere that is not an upload area does nothing. */
    const isFileDrag = (e) => Array.from((e.dataTransfer && e.dataTransfer.types) || []).includes("Files");
    const guard = (e) => { if (isFileDrag(e)) e.preventDefault(); };
    window.addEventListener(UPLOAD_STATUS_EVENT, onEvent);
    window.addEventListener("dragover", guard);
    window.addEventListener("drop", guard);
    return () => {
      window.removeEventListener(UPLOAD_STATUS_EVENT, onEvent);
      window.removeEventListener("dragover", guard);
      window.removeEventListener("drop", guard);
      timers.forEach(clearTimeout);
    };
  }, []);
  if (!batches.length) return null;
  return (
    <div className="pcp-upl-host" role="status" aria-live="polite">
      {batches.map((b) => {
        const ok = b.files.filter((f) => f.status === "ok").length;
        const failed = b.files.filter((f) => f.status === "fail").length;
        const busy = b.files.length - ok - failed;
        const tone = busy ? "busy" : failed ? "fail" : "ok";
        return (
          <div key={b.id} className={"pcp-upl pcp-upl-" + tone}>
            <div className="pcp-upl-head">
              <UploadCloud size={16} />
              <div style={{ flex: 1, minWidth: 0 }}>
                <div className="pcp-upl-title">
                  {busy ? `Uploading… ${ok + failed} of ${b.files.length} done`
                    : failed ? `${failed} of ${b.files.length} file${b.files.length === 1 ? "" : "s"} failed — upload ${failed === 1 ? "it" : "them"} again`
                      : `${ok} file${ok === 1 ? "" : "s"} uploaded successfully`}
                </div>
                {b.title && <div className="pcp-upl-sub">{b.title}</div>}
              </div>
              <button type="button" className="pcp-toast-x" title="Close" onClick={() => setBatches((xs) => xs.filter((x) => x.id !== b.id))}><X size={15} /></button>
            </div>
            <div className="pcp-upl-list">
              {b.files.map((f, i) => (
                <div key={i} className={"pcp-upl-row " + f.status}>
                  <span className="pcp-upl-ico">{f.status === "ok" ? <CircleCheck size={14} /> : f.status === "fail" ? <X size={14} /> : <RefreshCw size={13} className="pcp-spin" />}</span>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div className="pcp-upl-name" title={f.name}>{f.name}</div>
                    <div className="pcp-upl-state">
                      {f.status === "ok" ? "Uploaded" : f.status === "fail" ? `Failed${f.reason ? " — " + f.reason : ""}` : "Uploading…"}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}

/* ---- Drag-and-drop upload area (owner's instruction, Oct 2026) ----
   Wraps an upload area: files dragged over it show a "drop here" veil, and
   dropping hands them to onFiles exactly like the file picker does. Off
   while `disabled` (same rule as the Upload button it sits with). */
/* A wide table's horizontal scrollbar, pinned to the bottom of the screen
   (owner's instruction, Oct 2026): without it the scrollbar sits under the
   last row, so on a long list nobody can reach the right-hand columns
   without first scrolling to the end. Drop-in for <div className="pcp-table-wrap">;
   the bar shows only while the table is wider than its box, and it and the
   table scroll together. */
function StickyHScroll({ children, style }) {
  const wrapRef = useRef(null);
  const barRef = useRef(null);
  const [w, setW] = useState(0);
  const [show, setShow] = useState(false);
  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return undefined;
    /* At most one measurement per frame. A pending one is never cancelled, so
       a list that keeps changing can't starve it. */
    let raf = 0;
    const measure = () => { raf = 0; setW(el.scrollWidth); setShow(el.scrollWidth > el.clientWidth + 1); };
    const upd = () => { if (!raf) raf = requestAnimationFrame(measure); };
    measure();
    /* Re-measure when the box or the table resizes, and when rows or the
       table itself are swapped (filters, tabs, sorting). */
    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(upd) : null;
    const watch = () => { if (ro) { ro.disconnect(); ro.observe(el); Array.from(el.children).forEach((c) => ro.observe(c)); } };
    watch();
    const mo = typeof MutationObserver !== "undefined" ? new MutationObserver(() => { watch(); upd(); }) : null;
    if (mo) mo.observe(el, { childList: true, subtree: true });
    window.addEventListener("resize", upd);
    return () => { cancelAnimationFrame(raf); if (ro) ro.disconnect(); if (mo) mo.disconnect(); window.removeEventListener("resize", upd); };
  }, []);
  const sync = (from, to) => { if (to && to.scrollLeft !== from.scrollLeft) to.scrollLeft = from.scrollLeft; };
  return (
    <>
      <div ref={wrapRef} className="pcp-table-wrap" style={style} onScroll={(e) => sync(e.currentTarget, barRef.current)}>{children}</div>
      {show && (
        <div ref={barRef} className="pcp-hscroll-bar" onScroll={(e) => sync(e.currentTarget, wrapRef.current)} title="Scroll the table left / right">
          <div style={{ width: w, height: 1 }} />
        </div>
      )}
    </>
  );
}

function FileDropZone({ onFiles, disabled, label, children, style }) {
  const [over, setOver] = useState(false);
  const depth = useRef(0);
  const isFileDrag = (e) => Array.from((e.dataTransfer && e.dataTransfer.types) || []).includes("Files");
  const on = (e) => !disabled && !!onFiles && isFileDrag(e);
  const enter = (e) => { if (!on(e)) return; e.preventDefault(); depth.current += 1; setOver(true); };
  const overIt = (e) => { if (!on(e)) return; e.preventDefault(); e.dataTransfer.dropEffect = "copy"; };
  const leave = (e) => { if (!on(e)) return; depth.current = Math.max(0, depth.current - 1); if (!depth.current) setOver(false); };
  const drop = (e) => {
    if (!on(e)) return;
    e.preventDefault();
    depth.current = 0; setOver(false);
    const files = e.dataTransfer.files;
    if (files && files.length) onFiles(files);
  };
  return (
    <div className={"pcp-dropzone" + (over ? " over" : "")} style={style}
      onDragEnter={enter} onDragOver={overIt} onDragLeave={leave} onDrop={drop}>
      {children}
      {over && (
        <div className="pcp-dropzone-veil">
          <UploadCloud size={30} />
          <span>{label || "Drop files here to upload"}</span>
        </div>
      )}
    </div>
  );
}

/* Shared UI context so every tab's TopBar can render the global notification
   bell and role switcher without threading props through each component. */
const AppUI = React.createContext(null);

const NOTIF_ICON = { clip: ClipboardList, check: Check, x: X, alert: AlertTriangle, sheet: FileSpreadsheet, refresh: RefreshCw };

function NotificationBell() {
  const ui = useContext(AppUI);
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  useEffect(() => {
    const h = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    document.addEventListener("mousedown", h);
    return () => document.removeEventListener("mousedown", h);
  }, []);
  if (!ui) return null;
  const notes = ui.notifications || [];
  const count = notes.length;
  return (
    <div style={{ position: "relative" }} ref={ref}>
      <button className="pcp-btn pcp-btn-ghost" style={{ position: "relative", padding: "8px 10px" }} onClick={() => setOpen((o) => !o)} title="Notifications">
        <Bell size={16} />
        {count > 0 && <span className="pcp-notif-dot">{count > 9 ? "9+" : count}</span>}
      </button>
      {open && (
        <div className="pcp-notif-panel">
          <div className="pcp-notif-head">
            <strong>Notifications</strong>
            <span style={{ fontSize: 11, color: "var(--text-mut)" }}>{count} active</span>
          </div>
          <div className="pcp-notif-list">
            {notes.length ? notes.map((n) => {
              const Icon = NOTIF_ICON[n.icon] || Bell;
              const tint = n.type === "overdue" || n.type === "rejected" ? "var(--danger)"
                : n.type === "approved" || n.type === "replenished" ? "var(--green)"
                : n.type === "approval" ? "var(--amber)" : "var(--blue)";
              return (
                <div key={n.id} className="pcp-notif-item" onClick={() => { if (ui.onNotifClick) ui.onNotifClick(n); setOpen(false); }}>
                  <div className="pcp-notif-ic" style={{ background: tint + "18", color: tint }}><Icon size={14} /></div>
                  <div style={{ minWidth: 0 }}>
                    <div style={{ fontSize: 12, fontWeight: 600 }}>{n.title}</div>
                    <div style={{ fontSize: 11, color: "var(--text-mut)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{n.text}</div>
                    <div style={{ fontSize: 10, color: "#8fa397" }}>{fmtDate(n.date)}</div>
                  </div>
                </div>
              );
            }) : <div className="pcp-empty" style={{ padding: 24 }}>You're all caught up</div>}
          </div>
        </div>
      )}
    </div>
  );
}

/* Freeze panes, every module (owner's instruction, Oct 2026). The page header
   is sticky; under it the plant tabs (or a .pcp-freeze block) and each
   module's filter / search bar stay put while the list scrolls. The header
   publishes its own height (--topbar-h) and the height of the frozen block
   under it (--freeze-h) on <html>, re-measured whenever either changes size,
   and the CSS rules (.pcp-freeze, .pcp-content > .pcp-tabs,
   .pcp-content .pcp-filterbar) offset themselves by them. */
function useFreezeOffsets(barRef) {
  useEffect(() => {
    const bar = barRef.current;
    if (!bar) return undefined;
    const page = bar.parentElement;
    const root = document.documentElement;
    const measure = () => {
      root.style.setProperty("--topbar-h", (bar.offsetHeight || 68) + "px");
      const content = page && page.querySelector(":scope > .pcp-content");
      const top = content && (content.querySelector(":scope > .pcp-freeze") || content.querySelector(":scope > .pcp-tabs"));
      /* Tabs keep their 14px gap below (filled while stuck, see the CSS). */
      const h = top ? top.getBoundingClientRect().height + (top.classList.contains("pcp-tabs") ? 14 : 0) : 0;
      root.style.setProperty("--freeze-h", Math.round(h) + "px");
    };
    measure();
    if (typeof ResizeObserver === "undefined") {
      window.addEventListener("resize", measure);
      return () => window.removeEventListener("resize", measure);
    }
    const ro = new ResizeObserver(measure);
    ro.observe(bar);
    if (page) ro.observe(page);
    return () => ro.disconnect();
  }, [barRef]);
}

function TopBar({ title, sub, right }) {
  const barRef = useRef(null);
  useFreezeOffsets(barRef);
  return (
    <div className="pcp-topbar" ref={barRef}>
      <div>
        <h1>{title}</h1>
        {sub && <div className="pcp-topbar-sub">{sub}</div>}
      </div>
      <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
        {right}
        <LiquidationReminderBell />
        <LiquidationAlarmBell />
        <NotificationBell />
      </div>
    </div>
  );
}

/* The number a record carried before it was last renumbered — a plant move,
   Accounting's override, or the per-plant migration (the old number stays
   retired; it is never issued again) — shown
   under the current one so paper already issued under the old number can be
   matched to the record on sight. Falls back to the pre-per-plant request
   number. Renders nothing for a record that was never renumbered. */
function PrevNo({ rec, legacy }) {
  const h = (rec && rec.numberHistory) || [];
  const last = h.length ? h[h.length - 1] : null;
  const prev = last ? last.from : legacy;
  if (!prev) return null;
  const why = last ? [last.reason, last.user, last.ts && fmtDate(last.ts.slice(0, 10))].filter(Boolean).join(" · ") : "before the series became per-plant";
  return (
    <div style={{ fontSize: 10.5, color: "var(--text-mut)", marginTop: 1 }} title={`Previously numbered ${prev}${why ? ` — ${why}` : ""}`}>
      was {prev}
    </div>
  );
}

function Badge({ status }) {
  const map = {
    Pending: "amber", Approved: "green", Rejected: "red", "Returned to Custodian": "purple", Disbursed: "green", Overdue: "red", "For Review": "amber",
    Open: "blue", Closed: "gray",
    "Not Liquidated": "orange", "Partially Liquidated": "blue",
    "Fully Liquidated": "green", "Over-Liquidated": "red",
    Draft: "gray", Submitted: "amber", Verified: "blue", Completed: "green", Released: "green",
    "For Revision": "red", "Pending Approval": "amber", "Receipts Approved": "green", "No Receipts": "gray",
    /* Two-level liquidation approval stages (LIQ_STAGE in 02-helpers.jsx) */
    "For Custodian Review": "amber", "Needs Correction": "red", "Awaiting Settlement": "amber",
    "For Final Approval": "blue", "Fully Approved / Ready for Replenishment": "purple",
    Replenished: "green", "Approved (before two-level review)": "gray", Reverted: "gray",
    "FOR CUSTODIAN REVIEW": "amber", "FOR FINAL APPROVAL": "blue",
    /* Accounting review, between the custodian and the final approver */
    "For Accounting Check": "blue", "FOR ACCOUNTING CHECK": "blue", YES: "green",
    /* Cash-settlement / final liquidation states.
       PARTIALLY SETTLED and OVER-SETTLED exist so a cash variance somebody has
       to chase is never shown as plain "NOT YET LIQUIDATED", and
       "LIQUIDATED (SHORT)" marks one closed over an approved, unrecovered
       balance so it never reads as a clean full settlement. */
    LIQUIDATED: "green", "NOT YET LIQUIDATED": "orange", "Under Review": "red",
    SETTLED: "green", UNSETTLED: "amber",
    "PARTIALLY SETTLED": "amber", "OVER-SETTLED": "red", "LIQUIDATED (SHORT)": "blue",
    /* Reimbursement workflow states (Section 14) */
    DRAFT: "gray", SUBMITTED: "amber", "FOR REVIEW": "amber", "FOR APPROVAL": "amber",
    APPROVED: "green", "RETURNED FOR REVISION": "red", REJECTED: "red",
    /* Reverted by the custodian — back with the requestor (liquidation and
       reimbursement alike). */
    "FOR SUBMISSION": "orange",
    "FOR LIQUIDATION": "orange", "LIQUIDATION COMPLETED": "blue", "FOR PAYMENT": "amber",
    "UNDER REVIEW": "amber",
    PAID: "green", COMPLETED: "green",
    "FULLY APPROVED / READY FOR REPLENISHMENT": "purple", REPLENISHED: "green",
    /* Acumatica export states */
    "Not Yet Exported": "gray", "Ready for Acumatica": "amber", Exported: "blue",
    Posted: "green", "Posting Error": "red",
  };
  const cls = map[status] || "gray";
  return <span className={`pcp-badge pcp-badge-${cls}`}>{status}</span>;
}

/* ---------------------------------------------------------------------------
   Shared column sorting for the list tables.
   Every module's table behaves the way the Release Ledger established: click a
   header to sort by that column, click the same header again to flip the
   direction. Defined once here so the modules stay in step instead of each
   growing its own slightly different sort.
   --------------------------------------------------------------------------- */

/* Numbers compare numerically; everything else uses a numeric-aware collator so
   PCR-2026-0009 stays below PCR-2026-0010 even if the series ever outgrows its
   zero padding. Blanks sort last in ascending order rather than jumping to the
   top, since an empty approver or remark is not "before A". */
function sortCompare(a, b) {
  const aBlank = a === null || a === undefined || a === "" || a === "—";
  const bBlank = b === null || b === undefined || b === "" || b === "—";
  if (aBlank || bBlank) return aBlank && bBlank ? 0 : (aBlank ? 1 : -1);
  if (typeof a === "number" && typeof b === "number") return a - b;
  return String(a).localeCompare(String(b), undefined, { numeric: true });
}

/* `fields` maps a column key to the value that column sorts on. Rows are copied
   before sorting so the caller's array (often straight from state) is untouched. */
/* `tieKey` (optional) breaks ties on the series number in the same direction,
   so same-day transactions keep their series order — modules with a series
   number open on transaction date, latest first (owner's instruction, Oct 2026). */
function useTableSort(defaultKey, defaultDir, tieKey) {
  const [sortKey, setSortKey] = useState(defaultKey);
  const [sortDir, setSortDir] = useState(defaultDir || "asc");

  /* A new column starts ascending; re-clicking the active column flips it. */
  const toggleSort = (key) => {
    if (sortKey === key) setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    else { setSortKey(key); setSortDir("asc"); }
  };

  const sortRows = (rows, fields) => {
    const fn = fields && fields[sortKey];
    if (!fn) return rows;
    const tie = tieKey && tieKey !== sortKey && fields[tieKey];
    const isBlank = (v) => v === null || v === undefined || v === "" || v === "—";
    return rows.slice().sort((a, b) => {
      const va = fn(a), vb = fn(b);
      /* Blanks stay at the bottom in BOTH directions — an undated row must not
         head a latest-first list. */
      if (isBlank(va) || isBlank(vb)) return isBlank(va) && isBlank(vb) ? 0 : (isBlank(va) ? 1 : -1);
      const cmp = sortCompare(va, vb) || (tie ? sortCompare(tie(a), tie(b)) : 0);
      return sortDir === "asc" ? cmp : -cmp;
    });
  };

  return { sortKey, sortDir, toggleSort, sortRows };
}

/* Header cell for a sortable column. The arrow only shows on the active column,
   matching the Release Ledger. */
function SortTh({ field, sort, align, style, children, filter, cf }) {
  const active = sort.sortKey === field;
  /* cf (useTableColumnFilters) adds this column's header filter on its own,
     labelled with the header text, when the table has text for the field. */
  if (!filter && cf) filter = cf.col(field, typeof children === "string" ? children : field);
  return (
    <th
      className="pcp-sortable"
      style={{ ...(align ? { textAlign: align } : null), ...(style || null) }}
      onClick={() => sort.toggleSort(field)}
      title="Click to sort"
    >
      {children}{active ? <span className="pcp-sort-ind">{sort.sortDir === "asc" ? "▲" : "▼"}</span> : null}
      {filter && <ColFilterButton filter={filter} />}
    </th>
  );
}

/* ---- Per-column header filters (Excel-style) ----
   useColumnFilters keeps, per column key, the list of values ticked (absent =
   no filter). A column's getter turns a row into the text shown in its cell,
   so the filter lists exactly what the user sees. A column's value list is
   built from the rows passing every OTHER column filter, as in Excel.
   Read-only: filtering never changes a record. */
function colFilterSort(values) {
  const num = (v) => Number(String(v).replace(/[₱,\s]/g, ""));
  const allNum = values.every((v) => v === "—" || /^₱?\s?-?[\d,]+(\.\d+)?$/.test(String(v)));
  return values.slice().sort((a, b) => {
    if (a === "—") return -1;
    if (b === "—") return 1;
    return allNum ? num(a) - num(b) : String(a).localeCompare(String(b), undefined, { numeric: true, sensitivity: "base" });
  });
}
function useColumnFilters() {
  const [sel, setSel] = useState({});
  const keys = Object.keys(sel).filter((k) => Array.isArray(sel[k]));
  const pass = (row, getters, skip) => keys.every((k) => k === skip || !getters[k] || sel[k].includes(getters[k](row)));
  return {
    active: keys.length > 0,
    count: keys.length,
    apply: (rows, getters) => (keys.length ? rows.filter((r) => pass(r, getters)) : rows),
    /* Header props for one column; the value list is only built when opened. */
    props: (key, pool, getters, label) => ({
      label,
      selected: Array.isArray(sel[key]) ? sel[key] : null,
      onChange: (v) => setSel((s) => ({ ...s, [key]: v })),
      getOptions: () => colFilterSort([...new Set(pool.filter((r) => pass(r, getters, key)).map((r) => getters[key](r)))]),
    }),
    clear: () => setSel({}),
  };
}
/* One-line wiring for a list: give it the rows the other filters leave
   (pool) and each column's cell text by sort field; it returns the filtered
   rows, and <SortTh cf={cf}> picks up each column's filter by itself
   (owner's instruction, Oct 2026 — column filters in every module). */
function useTableColumnFilters(pool, text) {
  const cf = useColumnFilters();
  return {
    rows: cf.apply(pool, text),
    active: cf.active, count: cf.count, clear: cf.clear,
    col: (key, label) => (text[key] ? cf.props(key, pool, text, label) : undefined),
  };
}
/* "Clear column filters (n)" — only while a column filter is on. */
function ColFiltersClear({ cf }) {
  if (!cf || !cf.active) return null;
  return (
    <button type="button" className="pcp-btn pcp-btn-sm pcp-btn-ghost" onClick={cf.clear} title="Clear every column filter">
      <X size={12} /> Clear column filters ({cf.count})
    </button>
  );
}
/* ---- Petty Cash Request No. link (owner's instruction, Oct 2026) ----
   The request a voucher was released from, clickable in the Release Ledger
   and Liquidation lists: it opens Petty Cash Requests showing exactly that
   request (onOpen). Read-only; clicking never changes a record. */
const pcrNoOf = (disb, reqById) => {
  const req = disb && reqById ? reqById.get(disb.requestId) : null;
  return (req && req.requestNo) || (disb && disb.requestNo) || "";
};
function RequestNoLink({ disb, reqById, onOpen }) {
  const req = disb && reqById ? reqById.get(disb.requestId) : null;
  const no = pcrNoOf(disb, reqById);
  if (!no) return <span style={{ color: "var(--text-mut)" }}>—</span>;
  if (!req || !onOpen) return <span>{no}</span>;
  return (
    <button type="button" className="pcp-linkcell" title={`Open Petty Cash Request ${no}`}
      onClick={(e) => { e.stopPropagation(); onOpen(req); }}>
      {no}
    </button>
  );
}
/* Cell text for a column filter: empty becomes "—", as the cells show it. */
const cfText = (v) => (v == null || String(v).trim() === "" ? "—" : String(v).trim());
/* Header cell with a filter but no sorting. Plain <th> when no filter. */
function FilterTh({ filter, align, children }) {
  return <th style={align ? { textAlign: align } : undefined}>{children}{filter && <ColFilterButton filter={filter} />}</th>;
}
/* The funnel button and its pop-up list. Portalled to <body> so the table's
   scroll container cannot clip it; closes on outside click, Escape or scroll. */
function ColFilterButton({ filter }) {
  const { label, selected, onChange, getOptions } = filter;
  const [open, setOpen] = useState(false);
  const [pos, setPos] = useState(null);
  const [q, setQ] = useState("");
  const [options, setOptions] = useState([]);
  const btnRef = useRef(null);
  const popRef = useRef(null);
  const on = Array.isArray(selected);
  useEffect(() => {
    if (!open) return undefined;
    const inside = (t) => (popRef.current && popRef.current.contains(t)) || (btnRef.current && btnRef.current.contains(t));
    const onDown = (e) => { if (!inside(e.target)) setOpen(false); };
    const onKey = (e) => { if (e.key === "Escape") setOpen(false); };
    /* Scrolling or resizing (a phone keyboard opening for the search box
       does both) moves the list with its column instead of closing it. */
    const follow = (e) => { if (!(e && e.target && popRef.current && popRef.current.contains(e.target))) place(); };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    window.addEventListener("scroll", follow, true);
    window.addEventListener("resize", follow);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("scroll", follow, true);
      window.removeEventListener("resize", follow);
    };
  }, [open]); // eslint-disable-line
  const place = () => {
    if (!btnRef.current) return;
    const r = btnRef.current.getBoundingClientRect();
    const w = 260;
    setPos({ top: Math.min(r.bottom + 4, window.innerHeight - 120), left: Math.max(8, Math.min(window.innerWidth - w - 8, r.left - 8)) });
  };
  const toggleOpen = (e) => {
    e.stopPropagation();
    if (open) { setOpen(false); return; }
    place();
    setOptions(getOptions());
    setQ("");
    setOpen(true);
  };
  const qq = q.trim().toLowerCase();
  const shown = options.filter((o) => !qq || String(o).toLowerCase().includes(qq));
  const isOn = (o) => !on || selected.includes(o);
  /* Ticking every value is the same as no filter, so it clears itself. */
  const commit = (set) => {
    const next = options.filter((o) => set.has(o));
    onChange(next.length === options.length ? null : next);
  };
  const toggle = (o) => {
    const set = new Set(on ? selected : options);
    if (set.has(o)) set.delete(o); else set.add(o);
    commit(set);
  };
  const allShownOn = shown.length > 0 && shown.every(isOn);
  const toggleShown = () => {
    const set = new Set(on ? selected : options);
    shown.forEach((o) => (allShownOn ? set.delete(o) : set.add(o)));
    commit(set);
  };
  return (
    <>
      <button ref={btnRef} type="button" className={"pcp-colf-btn" + (on ? " on" : "")} onClick={toggleOpen}
        title={on ? `Filtered — ${selected.length} value(s) shown. Click to change.` : `Filter ${label || "this column"}`}>
        <FilterIcon size={11} />
      </button>
      {open && pos && createPortal(
        <div ref={popRef} className="pcp-colf-pop" style={{ top: pos.top, left: pos.left }}
          onClick={(e) => e.stopPropagation()} role="dialog" aria-label={`Filter ${label || ""}`}>
          <div className="pcp-colf-title">{label}</div>
          <input className="pcp-input" autoFocus placeholder="Search…" value={q} onChange={(e) => setQ(e.target.value)} />
          <label className="pcp-colf-item pcp-colf-all">
            <input type="checkbox" checked={allShownOn} onChange={toggleShown} /> <span>(Select all{qq ? " shown" : ""})</span>
          </label>
          <div className="pcp-colf-list">
            {shown.map((o) => (
              <label key={o} className="pcp-colf-item">
                <input type="checkbox" checked={isOn(o)} onChange={() => toggle(o)} /> <span>{o}</span>
              </label>
            ))}
            {!shown.length && <div className="pcp-colf-empty">No matches</div>}
          </div>
          <div className="pcp-colf-foot">
            <button type="button" className="pcp-btn pcp-btn-sm" disabled={!on} onClick={() => { onChange(null); setOpen(false); }}>Clear filter</button>
            <button type="button" className="pcp-btn pcp-btn-sm pcp-btn-primary" onClick={() => setOpen(false)}>Done</button>
          </div>
        </div>,
        document.body
      )}
    </>
  );
}

/* Collapsible/accordion section used to keep secondary Liquidation detail
   tucked away so the working area stays uncrowded (Section 25). */
function Collapsible({ title, subtitle, defaultOpen, right, children }) {
  const [open, setOpen] = useState(!!defaultOpen);
  return (
    <div className="pcp-collapse">
      <div className="pcp-collapse-head" onClick={() => setOpen((o) => !o)}>
        <span style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <ChevronRight size={15} style={{ transform: open ? "rotate(90deg)" : "none", transition: "transform 0.12s" }} />
          {title}
          {subtitle && <span style={{ fontWeight: 500, fontSize: 11, color: "var(--text-mut)" }}>{subtitle}</span>}
        </span>
        {right && <span onClick={(e) => e.stopPropagation()}>{right}</span>}
      </div>
      {open && <div className="pcp-collapse-body">{children}</div>}
    </div>
  );
}

/* ---------------------------------------------------------------------------
   SEARCHABLE DROPDOWN
   A drop-in replacement for a long <select>: same look, plus a search box over
   the option list so the master-data pickers (Plant / Branch, Department,
   Allowable Purpose, Expense Category, Tax Category) can be typed at instead of
   scrolled through.

   `options` accepts either a flat list of { value, label, hint } or a grouped
   list of { label, options: [...] }. The stored value is always one of the
   options — the search box only filters, it is never the value — so free text
   can never reach a record through one of these fields.
--------------------------------------------------------------------------- */
/* ---- Floating list position ----
   For a list drawn in a portal at fixed screen coordinates, so a scrolling
   table (the Reimbursement / Liquidation expense lines) or a modal can never
   clip it. While `active`, returns { left, width, top | bottom, listMax }:
   below the anchor, or above when there is more room there; listMax is the
   height left for the options (up to 420px) after `reserve` px of header.
   The anchor is first scrolled into view so the user always sees what they
   are typing, and the position follows scroll / resize. null when inactive. */
function useFixedPopPos(active, anchorRef, minWidth, reserve) {
  const [pos, setPos] = useState(null);
  useEffect(() => {
    if (!active) { setPos(null); return; }
    const el = anchorRef.current;
    if (el && el.scrollIntoView) el.scrollIntoView({ block: "nearest", inline: "nearest" });
    const place = () => {
      if (!anchorRef.current) return;
      const r = anchorRef.current.getBoundingClientRect();
      const vh = window.innerHeight, vw = window.innerWidth;
      const below = vh - r.bottom - 12, above = r.top - 12;
      const up = below < 300 && above > below;
      const room = Math.max(140, (up ? above : below) - (reserve || 0));
      const width = Math.min(Math.max(r.width, 240, Number(minWidth) || 0), vw - 16);
      const left = Math.min(Math.max(8, r.left), vw - width - 8);
      setPos({ left, width, listMax: Math.min(420, room), ...(up ? { bottom: vh - r.top + 4 } : { top: r.bottom + 4 }) });
    };
    place();
    window.addEventListener("resize", place);
    window.addEventListener("scroll", place, true);
    return () => { window.removeEventListener("resize", place); window.removeEventListener("scroll", place, true); };
  }, [active]); // eslint-disable-line react-hooks/exhaustive-deps
  return pos;
}
/* Inline style for a list placed by useFixedPopPos. */
const fixedPopStyle = (pos, extra) => ({
  ...extra, position: "fixed", left: pos.left, width: pos.width, minWidth: 0, right: "auto",
  top: pos.top != null ? pos.top : "auto", bottom: pos.bottom != null ? pos.bottom : "auto",
});

function SearchSelect({
  value, onChange, options, placeholder, searchPlaceholder, emptyOptionLabel,
  disabled, title, invalid, style, popStyle,
}) {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");

  /* Fixed, portalled list (below) — FIXED_DROPDOWN_EMAILS in 19-app.jsx only;
     everyone else keeps the list inside the field's own box (max 260px). */
  const fixedPop = !!(useContext(AppUI) || {}).fixedDropdowns;
  const placePop = (node) => (fixedPop ? createPortal(node, document.body) : node);
  const wrapRef = useRef(null);
  const popRef = useRef(null);

  /* Close on an outside click so an open list never sits over the next field.
     The list is portalled to <body>, so a click inside it counts as inside. */
  useEffect(() => {
    if (!open) return;
    const onDoc = (e) => {
      if (wrapRef.current && wrapRef.current.contains(e.target)) return;
      if (popRef.current && popRef.current.contains(e.target)) return;
      setOpen(false);
    };
    document.addEventListener("mousedown", onDoc);
    return () => document.removeEventListener("mousedown", onDoc);
  }, [open]);

  /* Where the open list goes — see useFixedPopPos. */
  const pos = useFixedPopPos(open && fixedPop, wrapRef, popStyle && popStyle.minWidth, 70);

  /* Normalize flat and grouped inputs to one grouped shape (a flat list becomes
     a single unlabelled group) so the render path below stays single. */
  const groups = useMemo(() => {
    const src = options || [];
    const isGrouped = !!(src.length && src[0] && Array.isArray(src[0].options));
    return isGrouped
      ? src.map((g) => ({ label: g.label, items: g.options || [] }))
      : [{ label: "", items: src }];
  }, [options]);

  const ql = q.trim().toLowerCase();
  const shown = groups
    .map((g) => ({
      label: g.label,
      items: g.items.filter((o) => !ql
        || String(o.label || "").toLowerCase().includes(ql)
        || String(o.value || "").toLowerCase().includes(ql)
        || String(o.hint || "").toLowerCase().includes(ql)),
    }))
    .filter((g) => g.items.length);
  const matchCount = shown.reduce((n, g) => n + g.items.length, 0);

  /* The label for the current value comes from the options, so a stored code
     always displays as its master-data name. A value no longer in the list (a
     category Accounting has since retired) still shows, unchanged. */
  const selected = groups.reduce(
    (found, g) => found || g.items.find((o) => o.value === value) || null, null);
  const shownLabel = selected ? selected.label : (value || "");

  const pick = (v) => { onChange(v); setOpen(false); setQ(""); };

  return (
    <div className="pcp-ss-wrap" ref={wrapRef} style={style}>
      <button
        type="button" disabled={disabled} title={title || shownLabel}
        className={"pcp-select pcp-ss-btn" + (shownLabel ? "" : " placeholder")}
        style={invalid ? { borderColor: "var(--danger)" } : undefined}
        onClick={() => { if (!disabled) { setOpen((o) => !o); setQ(""); } }}
        aria-haspopup="listbox" aria-expanded={open}
      >
        <span style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
          {shownLabel || placeholder || "— Select —"}
        </span>
        <ChevronRight
          size={14}
          style={{ transform: open ? "rotate(-90deg)" : "rotate(90deg)", flexShrink: 0, opacity: 0.6, transition: "transform 0.12s" }}
        />
      </button>
      {open && (!fixedPop || pos) && placePop(
        <div
          ref={popRef} className={"pcp-ss-pop" + (fixedPop ? " pcp-ss-pop-fixed" : "")}
          style={fixedPop
            ? fixedPopStyle(pos, popStyle)
            : popStyle}
        >
          <div style={{ position: "relative" }}>
            <Search size={13} style={{ position: "absolute", left: 9, top: 9, color: "#8fa397" }} />
            <input
              autoFocus className="pcp-input" style={{ paddingLeft: 27 }}
              placeholder={searchPlaceholder || "Search…"}
              value={q} onChange={(e) => setQ(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Escape") { setOpen(false); setQ(""); }
                /* Enter picks the only remaining match — the quickest path for
                   someone who already knows the code they are after. */
                if (e.key === "Enter" && matchCount === 1) {
                  e.preventDefault();
                  pick(shown[0].items[0].value);
                }
              }}
            />
          </div>
          <div style={{ maxHeight: fixedPop ? pos.listMax : 260, overflowY: "auto", marginTop: 6 }} role="listbox">
            {emptyOptionLabel && !ql && (
              <div
                role="option" aria-selected={!value}
                className={"pcp-ss-opt" + (!value ? " active" : "")}
                onClick={() => pick("")}
              >
                {emptyOptionLabel}
              </div>
            )}
            {matchCount ? shown.map((g, gi) => (
              <div key={g.label || gi}>
                {g.label && <div className="pcp-ss-group">{g.label}</div>}
                {g.items.map((o) => (
                  <div
                    key={o.value} role="option" aria-selected={o.value === value}
                    className={"pcp-ss-opt" + (o.value === value ? " active" : "")}
                    title={o.hint || o.label}
                    onClick={() => pick(o.value)}
                  >
                    {o.label}
                    {o.hint && <div className="pcp-ss-opt-hint">{o.hint}</div>}
                  </div>
                ))}
              </div>
            )) : (
              <div className="pcp-empty" style={{ padding: 12, fontSize: 12 }}>
                Nothing matches {JSON.stringify(q)}.
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

/* ---------------------------------------------------------------------------
   INLINE DOCUMENT PREVIEWS
   Checking and approving a claim means reading the receipt, so every uploaded
   file is rendered in place — images and PDFs inline, anything else as a
   labelled tile with Open / Download. Nobody has to click "View" file by file.
--------------------------------------------------------------------------- */
/* One tile. Its own component because useFileUrl is a hook and a hook cannot
   be called from inside a .map callback. */
/* Zoom steps for large previews; 100 = fit to the frame. Display only. */
const DOC_ZOOM_STEPS = [50, 75, 100, 125, 150, 200, 300];

/* PDF viewer parameters (Chrome / Edge): hide the page-thumbnail sidebar so
   the page gets the whole frame, keep the toolbar, then fit or zoom. */
const pdfViewSrc = (src, zoom) => (src && !src.includes("#")
  ? src + "#navpanes=0&toolbar=1&" + (!zoom || zoom === 100 ? "view=FitH" : "zoom=" + zoom)
  : src);

function AttachmentTile({ att, renderFooter, renderActions, large, onExpand }) {
  const src = useFileUrl(att);
  const [zoom, setZoom] = useState(100);
  const zi = DOC_ZOOM_STEPS.indexOf(zoom);
  const stepZoom = (d) => setZoom(DOC_ZOOM_STEPS[Math.min(DOC_ZOOM_STEPS.length - 1, Math.max(0, zi + d))]);
  const name = att.name || "document";
  const type = String(att.type || "");
  const ext = String(name).split(".").pop().toLowerCase();
  const isImage = type.startsWith("image") || ["png", "jpg", "jpeg", "gif", "webp", "bmp"].includes(ext);
  const isPdf = type.includes("pdf") || ext === "pdf";
  /* Bytes exist but the signed URL has not come back yet — say "loading",
     never render a broken image or a dead download link. */
  const pending = !src && hasFileBytes(att);
  return (
    <div className="pcp-doc-tile">
      <div className="pcp-doc-tile-head">
        <Paperclip size={12} color="#2054a3" style={{ flexShrink: 0 }} />
        <span className="pcp-doc-tile-name" title={name}>{name}</span>
        {att.docType && <span className="pcp-badge pcp-badge-gray">{att.docType}</span>}
        {large && src && (isImage || isPdf) && (
          <span className="pcp-doc-zoombar" aria-label="Zoom">
            <button type="button" onClick={() => stepZoom(-1)} disabled={zi <= 0} title="Zoom out"><ZoomOut size={12} /></button>
            <span className="pcp-doc-zoomval">{zoom === 100 ? "Fit" : zoom + "%"}</span>
            <button type="button" onClick={() => stepZoom(1)} disabled={zi >= DOC_ZOOM_STEPS.length - 1} title="Zoom in"><ZoomIn size={12} /></button>
            {zoom !== 100 && <button type="button" onClick={() => setZoom(100)} title="Fit to frame">Fit</button>}
          </span>
        )}
        {onExpand && <button type="button" className="pcp-iconbtn" onClick={onExpand} title="View full screen (← → to move between documents)"><Maximize2 size={13} /></button>}
        {src && <a className="pcp-iconbtn" href={src} target="_blank" rel="noopener noreferrer" title="Open in a new tab"><Search size={13} /></a>}
        {src && <button type="button" className="pcp-iconbtn" onClick={() => saveFileAs(src, name)} title="Download original file"><Download size={13} /></button>}
        {renderActions && renderActions(att)}
      </div>
      <div className={"pcp-doc-frame" + (large && isImage && zoom !== 100 ? " zoomed" : "")}>
        {isImage && src ? (
          zoom === 100
            ? <a href={src} target="_blank" rel="noopener noreferrer" title="Click to open full size"><img src={src} alt={name} /></a>
            : <img src={src} alt={name} style={{ width: zoom + "%" }} />
        ) : isPdf && src ? (
          /* The PDF viewer reads the zoom from the URL fragment; the key
             reloads it when the zoom changes. Its own toolbar also zooms. */
          <iframe key={large ? zoom : "pdf"} title={name} src={pdfViewSrc(src, large ? zoom : 100)} />
        ) : (
          <div className="pcp-doc-none">
            {pending
              ? "Loading…"
              : `No in-browser preview for ${ext ? ext.toUpperCase() : "this"} files — use Open or Download.`}
          </div>
        )}
      </div>
      {renderFooter && renderFooter(att)}
    </div>
  );
}

/* `large`: bigger tiles and previews (Reimbursement module), so receipts can
   be read without opening each one. Click an image to open it full size. */
/* large="xl": larger still — the Approval Module, where documents are checked
   before approval. Large tiles get zoom in / out / fit controls. */
/* Large galleries get a layout switch (1 or 2 documents per row, remembered
   in this browser) and a full-screen viewer (DocLightbox). Display only. */
const DOC_COLS_KEY = "pcp.docColumns";
function AttachmentGallery({ attachments, emptyLabel, renderFooter, renderActions, large }) {
  const list = attachments || [];
  const [cols, setColsRaw] = useState(() => { try { return localStorage.getItem(DOC_COLS_KEY) || "1"; } catch (e) { return "1"; } });
  const setCols = (v) => { setColsRaw(v); try { localStorage.setItem(DOC_COLS_KEY, v); } catch (e) { /* storage unavailable */ } };
  const [viewing, setViewing] = useState(-1);
  if (!list.length) {
    return <div style={{ fontSize: 12, color: "var(--text-mut)" }}>{emptyLabel || "No documents attached."}</div>;
  }
  const oneCol = !!large && cols === "1";
  return (
    <>
      {large && (
        <div className="pcp-doc-gallery-bar">
          <span>{list.length} document{list.length === 1 ? "" : "s"}</span>
          <span className="pcp-doc-seg" role="group" aria-label="Documents per row">
            <button type="button" className={cols === "1" ? "on" : ""} onClick={() => setCols("1")}>1 per row</button>
            <button type="button" className={cols === "2" ? "on" : ""} onClick={() => setCols("2")}>2 per row</button>
          </span>
          <button type="button" className="pcp-btn pcp-btn-sm" onClick={() => setViewing(0)} title="Go through every document full screen">
            <Maximize2 size={12} /> View all full screen
          </button>
        </div>
      )}
      <div className={"pcp-doc-gallery" + (large ? " pcp-doc-gallery-lg" : "") + (large === "xl" ? " pcp-doc-gallery-xl" : "")}
        style={oneCol ? { gridTemplateColumns: "minmax(0, 1fr)" } : undefined}>
        {list.map((a, i) => (
          <AttachmentTile key={a.id || (a.name || "document") + i} att={a} renderFooter={renderFooter} renderActions={renderActions} large={large}
            onExpand={() => setViewing(i)} />
        ))}
      </div>
      {viewing >= 0 && viewing < list.length && (
        <DocLightbox list={list} index={viewing} setIndex={setViewing} onClose={() => setViewing(-1)} renderFooter={renderFooter} />
      )}
    </>
  );
}

/* Full-screen document viewer: one document at a time, Previous / Next (and
   the arrow keys), zoom for images, the PDF viewer's own toolbar for PDFs,
   and the tile's own footer (status, receipt no., decisions) underneath. */
function DocLightbox({ list, index, setIndex, onClose, renderFooter }) {
  const att = list[index];
  const n = list.length;
  const go = useCallback((d) => setIndex((i) => Math.min(n - 1, Math.max(0, i + d))), [n, setIndex]);
  useEffect(() => {
    const key = (e) => {
      if (e.target && /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) return;
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowRight") go(1);
      else if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", key);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", key); document.body.style.overflow = prev; };
  }, [go, onClose]);
  return (
    <div className="pcp-lightbox" role="dialog" aria-label={`Document ${index + 1} of ${n}`} onClick={onClose}>
      <div className="pcp-lightbox-panel" onClick={(e) => e.stopPropagation()}>
        <div className="pcp-lightbox-head">
          <Paperclip size={14} />
          <span className="pcp-lightbox-name" title={att.name}>{att.name || "document"}</span>
          {att.docType && <span className="pcp-badge pcp-badge-gray">{att.docType}</span>}
          <span className="pcp-lightbox-count">{index + 1} / {n}</span>
          <button type="button" className="pcp-btn pcp-btn-sm" onClick={() => go(-1)} disabled={index === 0} title="Previous (←)"><ChevronLeft size={14} /> Prev</button>
          <button type="button" className="pcp-btn pcp-btn-sm" onClick={() => go(1)} disabled={index === n - 1} title="Next (→)">Next <ChevronRight size={14} /></button>
          <button type="button" className="pcp-btn pcp-btn-sm pcp-btn-ghost" onClick={onClose} title="Close (Esc)"><X size={15} /></button>
        </div>
        <LightboxDoc key={att.id || index} att={att} />
        {renderFooter && <div className="pcp-lightbox-foot">{renderFooter(att)}</div>}
      </div>
    </div>
  );
}

function LightboxDoc({ att }) {
  const src = useFileUrl(att);
  const [zoom, setZoom] = useState(100);
  const name = att.name || "document";
  const type = String(att.type || "");
  const ext = String(name).split(".").pop().toLowerCase();
  const isImage = type.startsWith("image") || ["png", "jpg", "jpeg", "gif", "webp", "bmp"].includes(ext);
  const isPdf = type.includes("pdf") || ext === "pdf";
  const zi = DOC_ZOOM_STEPS.indexOf(zoom);
  const step = (d) => setZoom(DOC_ZOOM_STEPS[Math.min(DOC_ZOOM_STEPS.length - 1, Math.max(0, zi + d))]);
  return (
    <div className="pcp-lightbox-body">
      {src && (
        <div className="pcp-lightbox-tools">
          {isImage && (<>
            <button type="button" className="pcp-btn pcp-btn-sm" onClick={() => step(-1)} disabled={zi <= 0} title="Zoom out"><ZoomOut size={13} /></button>
            <span style={{ fontSize: 11.5, minWidth: 40, textAlign: "center" }}>{zoom === 100 ? "Fit" : zoom + "%"}</span>
            <button type="button" className="pcp-btn pcp-btn-sm" onClick={() => step(1)} disabled={zi >= DOC_ZOOM_STEPS.length - 1} title="Zoom in"><ZoomIn size={13} /></button>
            {zoom !== 100 && <button type="button" className="pcp-btn pcp-btn-sm" onClick={() => setZoom(100)}>Fit</button>}
          </>)}
          <a className="pcp-btn pcp-btn-sm" href={src} target="_blank" rel="noopener noreferrer"><Search size={12} /> Open in new tab</a>
          <button type="button" className="pcp-btn pcp-btn-sm" onClick={() => saveFileAs(src, name)}><Download size={12} /> Download</button>
        </div>
      )}
      <div className={"pcp-lightbox-stage" + (isImage && zoom !== 100 ? " zoomed" : "")}>
        {!src ? (
          <div className="pcp-lightbox-msg">{hasFileBytes(att) ? "Loading…" : "No file stored for this document."}</div>
        ) : isImage ? (
          <img src={src} alt={name} style={zoom === 100 ? undefined : { width: zoom + "%", maxWidth: "none", maxHeight: "none" }} />
        ) : isPdf ? (
          <iframe title={name} src={pdfViewSrc(src, 100)} />
        ) : (
          <div className="pcp-lightbox-msg">No in-browser preview for {ext ? ext.toUpperCase() : "this"} files — use Open in new tab or Download.</div>
        )}
      </div>
    </div>
  );
}
