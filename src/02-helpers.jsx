/* ============================= HELPERS ============================= */

const peso = (n) => {
  const v = Number(n) || 0;
  return "₱" + v.toLocaleString("en-PH", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
};

const shortPeso = (n) => {
  const v = Number(n) || 0;
  if (Math.abs(v) >= 1000000) return "₱" + (v / 1000000).toFixed(2) + "M";
  if (Math.abs(v) >= 1000) return "₱" + (v / 1000).toFixed(1) + "K";
  return "₱" + v.toFixed(0);
};

/* Amounts shown on screen are bold (pcp-amt); plain peso() stays for text, titles and exports. */
const pesoB = (n) => <b className="pcp-amt">{peso(n)}</b>;
const shortPesoB = (n) => <b className="pcp-amt">{shortPeso(n)}</b>;

const todayISO = () => new Date().toISOString().slice(0, 10);

const fmtDate = (iso) => {
  if (!iso) return "—";
  const d = new Date(iso + "T00:00:00");
  if (isNaN(d.getTime())) return iso;
  return d.toLocaleDateString("en-PH", { year: "numeric", month: "short", day: "2-digit" });
};

/* ---- Modal backdrop close ----
   Close only when the click both starts and ends on the backdrop, so releasing
   a resize-drag (.pcp-modal-resizable) outside the box doesn't close the form.
   Usage: <div className="pcp-modal-backdrop" {...backdropCloseProps(onClose)}> */
const backdropCloseProps = (onClose) => ({
  onMouseDown: (e) => { e.currentTarget.dataset.downOnBackdrop = e.target === e.currentTarget ? "1" : ""; },
  onClick: (e) => { if (e.target === e.currentTarget && e.currentTarget.dataset.downOnBackdrop === "1") onClose(); },
});

/* ---- Modal resize grip ----
   Drop <ModalResizeGrip /> as the last child of a .pcp-modal-resizable box to
   get a visible drag handle in its bottom-right corner. (CSS `resize` was
   tried first, but the rounded, overflow-hidden corner clips the browser's own
   handle so nobody could grab it.) The modal is horizontally centred, so width
   changes by twice the pointer move to keep the right edge under the cursor. */
function ModalResizeGrip() {
  const onPointerDown = (e) => {
    const modal = e.currentTarget.closest(".pcp-modal");
    if (!modal) return;
    e.preventDefault();
    e.stopPropagation();
    const start = modal.getBoundingClientRect();
    const sx = e.clientX, sy = e.clientY;
    const move = (ev) => {
      const w = Math.min(window.innerWidth - 16, Math.max(360, start.width + 2 * (ev.clientX - sx)));
      const h = Math.min(window.innerHeight - start.top - 8, Math.max(300, start.height + (ev.clientY - sy)));
      modal.style.width = w + "px";
      modal.style.height = h + "px";
    };
    const up = () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      document.body.style.userSelect = "";
    };
    document.body.style.userSelect = "none";
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
  };
  return (
    <div className="pcp-modal-grip" onPointerDown={onPointerDown} title="Drag to resize">
      <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
        <path d="M11 1L1 11M11 5L5 11M11 9L9 11" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      </svg>
    </div>
  );
}

/* ---- Movable pop-ups ----
   Every pop-up (.pcp-modal) can be dragged by its title bar (.pcp-modal-head),
   for every user. One document-level listener instead of a hook in each of
   the ~20 modals: it moves the box with a CSS translate, which React never
   touches (the modals only set width/height inline), so the position holds
   while the pop-up stays open and a newly opened pop-up starts centred again.
   Buttons and fields in the title bar keep working. The box is kept on screen:
   its title bar can never be dragged above the top edge or fully off a side. */
(function installModalDrag() {
  if (typeof document === "undefined" || window.__pcpModalDrag) return;
  window.__pcpModalDrag = true;
  document.addEventListener("pointerdown", (e) => {
    if (e.button !== 0 || !e.target.closest) return;
    const head = e.target.closest(".pcp-modal-head");
    if (!head || e.target.closest("button, a, input, select, textarea, label, [role='button'], .pcp-ss-wrap")) return;
    const modal = head.closest(".pcp-modal");
    if (!modal) return;
    const m = /translate\((-?[\d.]+)px,\s*(-?[\d.]+)px\)/.exec(modal.style.transform || "");
    const ox = m ? Number(m[1]) : 0, oy = m ? Number(m[2]) : 0;
    const r = modal.getBoundingClientRect();
    const baseL = r.left - ox, baseT = r.top - oy;
    const sx = e.clientX, sy = e.clientY;
    const move = (ev) => {
      const x = Math.min(window.innerWidth - 80 - baseL, Math.max(80 - r.width - baseL, ox + ev.clientX - sx));
      const y = Math.min(window.innerHeight - 40 - baseT, Math.max(-baseT, oy + ev.clientY - sy));
      modal.style.transform = `translate(${x}px, ${y}px)`;
    };
    const up = () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      document.body.style.userSelect = "";
    };
    document.body.style.userSelect = "none";
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
  });
})();

const uid = (prefix) => prefix + "-" + Math.random().toString(36).slice(2, 9).toUpperCase();

/* ---- Matching a person by name ----
   Employee is FREE TEXT on the request form (09-requests.jsx, "Full name"), so
   the same person arrives spelled several ways: "Elsa Miranda", "ELSA MIRANDA",
   "elsa miranda", " Elsa  Miranda ". To a plain === comparison those are four
   different people, which is how the outstanding-advance policy came to be
   bypassed simply by typing the name with different capitalisation.

   Case, leading/trailing space and repeated inner spaces are all ignored. A
   blank name never matches anything, so two requests with the employee left
   empty are not treated as the same person. */
const normalizePerson = (s) => String(s || "").trim().toLowerCase().replace(/\s+/g, " ");
const samePerson = (a, b) => {
  const x = normalizePerson(a);
  return !!x && x === normalizePerson(b);
};

/* Next number in a document series (e.g. "PCR-2026-" + 0007).

   Derived from the HIGHEST sequence already in use — never from the record
   count. Counting records hands out a duplicate the moment one is deleted
   (5 records → "0006", delete one → 4 records → "0005", which already exists)
   or the moment a number is set by hand. The final loop then steps past any
   number that is still taken, which also covers hand-typed numbers that don't
   parse as a plain sequence. Comparison is case/space insensitive.

   `existing` is the list of numbers already used in that series. Pass the FULL
   list, not a plant-scoped slice, or two plants will collide. */
function nextSeriesNo(prefix, existing, width) {
  const w = width || 4;
  const pre = String(prefix || "").toUpperCase();
  const used = new Set();
  (existing || []).forEach((v) => { const k = String(v || "").trim().toUpperCase(); if (k) used.add(k); });
  let max = 0;
  used.forEach((v) => {
    if (v.indexOf(pre) !== 0) return;
    const n = parseInt(v.slice(pre.length), 10);
    if (!isNaN(n) && n > max) max = n;
  });
  let n = max + 1;
  let candidate = prefix + String(n).padStart(w, "0");
  while (used.has(candidate.toUpperCase())) {
    n++;
    candidate = prefix + String(n).padStart(w, "0");
  }
  return candidate;
}

/* The number a New form will most likely be saved under, shown before
   submitting. Asks the database (read-only — nothing is reserved); in local
   mode numbers from `localNos`. "" while loading or when the database can't
   say, so the form falls back to its "Auto-generated on submit" label. The
   real number is still issued on save and may differ if someone saves first. */
function useNextSeriesNo(prefix, localNos, enabled) {
  const [no, setNo] = useState("");
  useEffect(() => {
    setNo("");
    if (!enabled || !prefix) return undefined;
    let live = true;
    const api = window.storage && window.storage.series;
    const ask = api && api.peek ? api.peek(prefix) : Promise.resolve(null);
    ask.then((v) => { if (live) setNo(v === null ? nextSeriesNo(prefix, localNos) : (v || "")); })
      .catch(() => { if (live) setNo(""); });
    return () => { live = false; };
  }, [prefix, enabled]); // eslint-disable-line
  return no;
}

/* The Request No. prefix is no longer a single constant: each plant runs its
   own series. See requestNoPrefix in 05-master-data.jsx, which is where the
   plant families it depends on are defined. This file loads before that one,
   so the prefix cannot live here. */

/* ---- Series numbers are issued once and never reused ----
   In the cloud, numbers come from the DATABASE (window.storage.series,
   backed by supabase-series-guard.sql): a counter per series that only ever
   goes up, and a registry of every number ever issued. A deleted, rejected
   or renumbered record's number is retired, never handed to anything else,
   so a delete leaves a permanent gap by design. nextSeriesNo below is only
   the fallback for single-user local mode, which has no database.

   A record's number changed (moved to another plant, or Accounting's
   override). The old one stays retired and is kept on the record, so
   paperwork already issued under it still leads back here. */
function withRenumber(rec, key, to, stamp) {
  return {
    ...rec, [key]: to,
    numberHistory: [...(rec.numberHistory || []), { from: rec[key], to, ...stamp }],
  };
}

/* Details written onto a record's tombstone row when it is deleted: who, when,
   which plant and why. Filled by the delete handlers immediately before they
   remove the record, drained by diffSync when it writes the tombstone, so the
   deleted row in pcp_records explains itself without the audit trail. */
const TOMBSTONE_META = new Map();

const branchByCode = (code) => BRANCHES.find((b) => b.code === code);
const companyOfBranch = (code) => branchByCode(code)?.company || "—";
const subaccountLabel = (code) => {
  const s = SUBACCOUNTS.find((x) => x.code === code);
  if (!s) return code || "—";
  return s.desc ? `${s.code} — ${s.desc}` : s.code;
};
/* Department description only — no code number (used for report line descriptions). */
const deptDesc = (code) => {
  const s = SUBACCOUNTS.find((x) => x.code === code);
  return (s && s.desc) ? s.desc : (code || "");
};

const branchesForCompany = (company) => BRANCHES.filter((b) => b.company === company);

/* The expense description shown against a released voucher. Disburse Cash
   Advance now captures free text ("Expense"); vouchers released before that
   change stored a picked Expense Category, so fall back to it and history keeps
   reading correctly. */
const disbExpense = (d) => String((d && (d.expense || d.expenseCategory)) || "");

/* ============================= SEED DATA ============================= */

/* The petty cash funds, built straight from the PLANTS master (05-master-data)
   so the plant, branch, custodian and beginning balance are defined once.

   This seeds a FRESH database only. Once a fund row exists it is the app's to
   maintain — balances are changed through Dashboard -> Edit Beginning Balances,
   never by editing this list, because an existing database is never re-seeded. */
const seedFunds = () => PLANTS.map((p) => ({
  id: p.fundId,
  branchCode: p.code,
  label: p.label,
  custodian: p.custodian,
  beginningBalance: p.beginningBalance,
}));

const STORAGE_KEY = "petty-cash-portal-state";
/* Schema tag written into every saved blob. This is now ONLY metadata: a
   version mismatch NEVER discards transactions — historical financial records
   are always preserved and migrated forward (see migrateState). */
const DATA_VERSION = "2026-clean-1";

/* ---- Recovery ----
   The app no longer keeps its own rolling snapshots. It used to write a
   timestamped copy of the whole database on every page load, to both the cloud
   and localStorage, and auto-restore the richest one whenever the live state
   loaded empty. That machinery caused more harm than it prevented: a single
   browser holding a stale snapshot would silently re-seed the database for
   everybody, which is how intentionally deleted records kept reappearing.

   Recovery is now Supabase's job — daily backups with 7-day retention on the
   Pro plan, restored from the Supabase dashboard. Point-in-time recovery is a
   paid add-on if a finer recovery point is ever needed. */

/* The transaction stores whose loss would destroy financial history. Used to
   tell a real database from an empty one when deciding whether the legacy blob
   still needs migrating into pcp_records. */
const TXN_KEYS = ["requests", "disbursements", "liquidations", "replenishments", "documents", "reimbursements"];

function txnCount(state) {
  if (!state || typeof state !== "object") return 0;
  return TXN_KEYS.reduce((n, k) => n + (Array.isArray(state[k]) ? state[k].length : 0), 0);
}

/* ---- File payload stripping ----
   Uploaded files are stored as base64 data URLs INSIDE their transaction
   record: liquidations and reimbursements keep them in `attachments[].data`,
   PCF documents in `dataUrl`. A single scanned receipt is multiple megabytes,
   which is why a handful of rows accounts for almost all of the database.
   Returns a copy with the bytes blanked, leaving every other field (name, size,
   type, receipt no., amount, approval history) untouched. */
function stripFileBytes(rec) {
  if (!rec || typeof rec !== "object") return rec;
  let out = rec;
  if (Array.isArray(rec.attachments) && rec.attachments.some((a) => a && a.data)) {
    out = { ...out, attachments: rec.attachments.map((a) => (a && a.data ? { ...a, data: "" } : a)) };
  }
  if (out.dataUrl) out = { ...out, dataUrl: "" };
  return out;
}

/* ---- Where a file's bytes actually live ----
   Three places, and every one of them is resolved here so that no record is
   ever stranded by where its bytes happen to sit:

     inline  attachments[].data / dataUrl — how receipts were stored
             originally. Read-only legacy; nothing writes here any more.
     fileId  a row in pcp_files — the legacy receipts, moved out of the
             records by SQL. Read-only too.
     path    an object in the Storage bucket — every NEW upload.

   Resolution order is inline → path → fileId. Inline wins because during the
   migration a record briefly holds both, and the inline copy is the one
   already proven to render. A record never carries both path and fileId: a
   path means it was uploaded after the change, a fileId means it was migrated
   before it. Replacing a legacy document clears the old pointers explicitly
   so a stale copy cannot outrank the new one. */
function fileRefOf(att) {
  if (!att) return { inline: "", path: "", fileId: "" };
  return {
    inline: att.data || att.dataUrl || "",
    path: att.path || "",
    fileId: att.fileId || "",
  };
}

/* Fetched bytes are cached for the session so that re-rendering a gallery does
   not re-fetch every tile. Capped, because these are multi-megabyte strings
   and an uncapped cache would slowly rebuild the memory problem this whole
   change exists to remove. Oldest entry is evicted first. */
const FILE_CACHE_MAX = 12;
const _fileCache = new Map();
function _cacheFile(id, data) {
  if (!id || !data) return;
  if (_fileCache.has(id)) _fileCache.delete(id);
  _fileCache.set(id, data);
  while (_fileCache.size > FILE_CACHE_MAX) _fileCache.delete(_fileCache.keys().next().value);
}

/* Resolves an attachment (or PCF document) to something usable as an <img>
   src or an <a> href. Returns "" while the bytes are still being fetched, so
   callers should render a placeholder rather than a broken image. */
function useFileUrl(att) {
  const { inline, path, fileId } = fileRefOf(att);
  const key = path || fileId;
  const [url, setUrl] = useState(() => inline || _fileCache.get(key) || "");
  useEffect(() => {
    if (inline) { setUrl(inline); return undefined; }
    if (!key) { setUrl(""); return undefined; }
    const cached = _fileCache.get(key);
    if (cached) { setUrl(cached); return undefined; }
    const files = window.storage && window.storage.files;
    if (!files) { setUrl(""); return undefined; }
    /* A bucket object resolves to a signed URL (the browser then fetches the
       image itself, over the CDN); a pcp_files row resolves to the data URL
       itself. Either way the caller just gets something it can put in a src. */
    const fetching = path
      ? (files.signedUrl ? files.signedUrl(path) : Promise.resolve(""))
      : (files.get ? files.get(fileId) : Promise.resolve(""));
    let active = true;
    fetching.then((d) => {
      if (!active) return;
      _cacheFile(key, d);
      setUrl(d || "");
    }).catch(() => { if (active) setUrl(""); });
    return () => { active = false; };
  }, [inline, path, fileId, key]);
  return url;
}

/* Save the ORIGINAL file under its own name. A plain <a download> is ignored
   by browsers when the link is on another origin (a signed Storage URL), which
   just opened the file instead, so the bytes are fetched and saved as a blob.
   Read-only: the stored file is never changed. Falls back to opening it. */
async function saveFileAs(href, name) {
  if (!href) return false;
  const click = (url) => {
    const a = document.createElement("a");
    a.href = url; a.download = name || "document";
    document.body.appendChild(a); a.click(); document.body.removeChild(a);
  };
  if (/^(data|blob):/i.test(href)) { click(href); return true; }
  try {
    const res = await fetch(href);
    if (!res.ok) throw new Error("HTTP " + res.status);
    const url = URL.createObjectURL(await res.blob());
    click(url);
    setTimeout(() => URL.revokeObjectURL(url), 30000);
    return true;
  } catch (e) {
    window.open(href, "_blank", "noopener");
    return false;
  }
}

/* True when a file has bytes SOMEWHERE — inline, in the bucket, or in
   pcp_files. Distinct from "have they arrived yet", which is what useFileUrl
   reports. */
function hasFileBytes(att) {
  const { inline, path, fileId } = fileRefOf(att);
  return !!(inline || path || fileId);
}

/* The file store, or null when this page cannot reach it.
   Guarding matters during a deploy: index.html is served with its own cache
   lifetime, but the src/*.jsx files are fetched fresh under the new version
   string — so for a few minutes a browser can run NEW module code against an
   OLD index.html that has no storage.files at all. Without this check that
   combination throws on the first upload; with it, the user is told to
   reload. Nothing is written either way. */
function fileStore() {
  const f = window.storage && window.storage.files;
  return (f && typeof f.upload === "function") ? f : null;
}
const STALE_PAGE_NOTE = "This page is out of date — reload it (Ctrl+Shift+R) before uploading.";

/* ---- Upload size limit: 3 MB per file, every upload in the portal ----
   Checked when the file is picked, before anything is sent to the bucket, so
   an oversized file is never stored. storeFile repeats the check as a safety
   net, and the bucket itself carries the same limit (supabase-upload-limit.sql). */
const MAX_UPLOAD_MB = 3;
const MAX_UPLOAD_BYTES = MAX_UPLOAD_MB * 1024 * 1024;
const isTooLargeToUpload = (file) => !!file && file.size > MAX_UPLOAD_BYTES;
const UPLOAD_TOO_LARGE_MSG = `File upload failed. The maximum allowed file size is ${MAX_UPLOAD_MB} MB per file. Please compress the file and try again.`;
/* Splits a pick into files that may upload and the message for the rest
   ("" when every file is within the limit). */
function splitBySizeLimit(files) {
  const ok = [], tooBig = [];
  (files || []).forEach((f) => (isTooLargeToUpload(f) ? tooBig : ok).push(f));
  const note = tooBig.length
    ? `${UPLOAD_TOO_LARGE_MSG} (${tooBig.map((f) => `"${f.name}" — ${(f.size / 1048576).toFixed(1)} MB`).join(", ")})`
    : "";
  return { ok, tooBig, note };
}

/* Object path for a newly uploaded file. The attachment id is already unique
   (uid("att") / uid("ratt") / uid("doc")), so it alone prevents collisions;
   the file name rides along only so the bucket stays browsable by a human.
   Anything that could confuse a path separator is flattened. */
function storagePathFor(attId, fileName) {
  const safe = String(fileName || "file")
    .replace(/[^\w.\-]+/g, "_")
    .replace(/_{2,}/g, "_")
    .slice(-80);
  return "receipts/" + attId + "/" + safe;
}

/* ---- Upload status pop-up (toast) ----
   Every upload reports its outcome in a pop-up fixed at the top of the screen
   (<ToastHost /> in 07-styles.jsx, mounted once in 19-app.jsx), so the user
   sees it wherever they are scrolled. storeFile reports success / failure for
   every upload in the portal; the pick handlers report files refused before
   uploading (too large, wrong type, page out of date). */
/* ---- UI sounds (Web Audio, no sound files) ----
   Three short bells, each under half a second, synthesised in the browser so
   nothing is downloaded:
     chime   — "Micro-Chime": one crisp glass tap. A receipt uploaded, an
               expense approved, a record submitted.
     desk    — "Desk Bell": a soft service bell. A reimbursement paid /
               completed.
     attention — "Double-Tone": two quick rising notes. Something needs the
               user's attention (rejected, returned, upload failed, new alarm,
               sign-in failed).
     welcome — three soft rising notes on the login page, at the visitor's
               first click or key press (browsers allow no sound before it).
     coin / confirm — the landing splash's cash-movement tick and approval
               tone (PcfSplash in 20-auth-gate.jsx).
   Sounds that fire together (a batch approval, an upload that also logs) play
   once. Each user can switch them off from the sidebar (SoundToggle); the
   choice is kept in this browser only. */
const SOUND_PREF_KEY = "pcp.sounds";
const SOUND_EVENT = "pcp-sounds";
let soundCtx = null;
let soundLastAt = 0;
function soundsEnabled() {
  try { return localStorage.getItem(SOUND_PREF_KEY) !== "off"; } catch (e) { return true; }
}
function setSoundsEnabled(on) {
  try { localStorage.setItem(SOUND_PREF_KEY, on ? "on" : "off"); } catch (e) { /* storage unavailable */ }
  try { window.dispatchEvent(new CustomEvent(SOUND_EVENT)); } catch (e) { /* no window */ }
}
/* One bell partial: a sine that strikes fast and dies away exponentially. */
function soundTone(ctx, out, freq, start, dur, gain, type) {
  const osc = ctx.createOscillator();
  const g = ctx.createGain();
  osc.type = type || "sine";
  osc.frequency.setValueAtTime(freq, start);
  g.gain.setValueAtTime(0.0001, start);
  g.gain.exponentialRampToValueAtTime(gain, start + 0.006);
  g.gain.exponentialRampToValueAtTime(0.0001, start + dur);
  osc.connect(g); g.connect(out);
  osc.start(start); osc.stop(start + dur + 0.02);
}
function playSound(kind) {
  if (!kind || !soundsEnabled()) return;
  const now = Date.now();
  if (now - soundLastAt < 600) return;
  soundLastAt = now;
  try {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    if (!soundCtx) soundCtx = new AC();
    const ctx = soundCtx;
    if (ctx.state === "suspended") ctx.resume();
    const t = ctx.currentTime + 0.01;
    const out = ctx.createGain();
    out.gain.value = 0.22;
    out.connect(ctx.destination);
    if (kind === "desk") {
      /* Service bell: inharmonic partials, softened by a low-pass. */
      const lp = ctx.createBiquadFilter();
      lp.type = "lowpass"; lp.frequency.value = 3200;
      lp.connect(out);
      soundTone(ctx, lp, 1318.5, t, 0.48, 0.55);
      soundTone(ctx, lp, 1318.5 * 2.32, t, 0.28, 0.16);
      soundTone(ctx, lp, 1318.5 * 4.25, t, 0.12, 0.06);
      soundTone(ctx, lp, 659.25, t, 0.4, 0.12);
    } else if (kind === "welcome") {
      /* Login page greeting: a soft rising C-E-G arpeggio, under a second. */
      [1046.5, 1318.5, 1568].forEach((f, i) => soundTone(ctx, out, f, t + i * 0.09, 0.5 - i * 0.05, 0.32));
    } else if (kind === "coin") {
      /* Cash moving: two tiny, quiet metallic ticks — never a cash register. */
      soundTone(ctx, out, 2637, t, 0.07, 0.12);
      soundTone(ctx, out, 3951, t + 0.06, 0.08, 0.08);
    } else if (kind === "confirm") {
      /* Soft confirmation: a gentle rising fifth. */
      soundTone(ctx, out, 659.25, t, 0.22, 0.3);
      soundTone(ctx, out, 987.77, t + 0.07, 0.3, 0.3);
    } else if (kind === "attention") {
      soundTone(ctx, out, 784, t, 0.14, 0.45, "triangle");
      soundTone(ctx, out, 1046.5, t + 0.13, 0.2, 0.45, "triangle");
    } else {
      /* Glass tap: a bright fundamental with a faint inharmonic shimmer. */
      soundTone(ctx, out, 1760, t, 0.35, 0.5);
      soundTone(ctx, out, 1760 * 2.76, t, 0.12, 0.08);
    }
  } catch (e) { /* audio unavailable: stay silent */ }
}
/* Which sound an audit-trail action earns, if any. */
function soundForAction(action) {
  const a = String(action || "");
  if (/^Reimbursement (Paid|Completed)$/.test(a)) return "desk";
  if (/Reject|Returned|Reverted|Voided/.test(a)) return "attention";
  if (/Approved|Submitted|Released|Liquidated|Request Created|Accounting Checked|Uploaded|Replenished|Settlement Recorded/.test(a)) return "chime";
  return "";
}

/* ---- "Just signed in" marker ----
   The sign-in screen sets it when a sign-in succeeds; the app takes it once
   (and clears it) to show the login ring and the Login Successful pop-up.
   So the greeting follows a real sign-in only — never a module change or a
   page reload with a session that was already open. */
const JUST_SIGNED_IN_KEY = "pcp.justSignedIn";
function markJustSignedIn() {
  try { sessionStorage.setItem(JUST_SIGNED_IN_KEY, "1"); } catch (e) { /* storage unavailable */ }
}
function takeJustSignedIn() {
  try {
    const v = sessionStorage.getItem(JUST_SIGNED_IN_KEY) === "1";
    sessionStorage.removeItem(JUST_SIGNED_IN_KEY);
    return v;
  } catch (e) { return false; }
}

const TOAST_EVENT = "pcp-toast";
function showToast(type, title, detail) {
  playSound(type === "success" ? "chime" : type === "error" || type === "warning" ? "attention" : "");
  try { window.dispatchEvent(new CustomEvent(TOAST_EVENT, { detail: { type, title, detail: detail || "" } })); } catch (e) { /* no window */ }
}
const toastUploadOk = (name) => showToast("success", "File uploaded successfully.", name ? `"${name}" was accepted and stored by the PCF Portal.` : "");
const toastUploadFailed = (name, reason) => showToast("error", "File upload failed. Please try again.",
  `${name ? `"${name}" was not uploaded.` : "The file was not uploaded."}${reason ? ` Reason: ${reason}` : ""}`);
const toastUploadRefused = (reason) => showToast("warning", "File was not uploaded. Please check the file and try again.", reason);

/* ---- Upload status, file by file (owner's instruction, Oct 2026) ----
   Every upload area reports each picked or dropped file on its own line in
   the upload status window (<UploadStatusHost /> in 07-styles.jsx): uploading,
   uploaded, or failed with the reason. The window stays open while anything
   failed, so the user can see exactly which files to upload again — the
   four-item toast stack could push an early failure out of sight.
   startUploadBatch(files, title) opens a batch; call .done(index, ok, reason)
   once per file, in any order. */
const UPLOAD_STATUS_EVENT = "pcp-upload-status";
function startUploadBatch(files, title) {
  const id = uid("upl");
  const send = (d) => {
    try { window.dispatchEvent(new CustomEvent(UPLOAD_STATUS_EVENT, { detail: { id, ...d } })); } catch (e) { /* no window */ }
  };
  send({ op: "start", title: title || "", files: (files || []).map((f) => ({ name: (f && f.name) || "file", size: (f && f.size) || 0 })) });
  return { done: (index, ok, reason) => send({ op: "done", index, ok: !!ok, reason: ok ? "" : String(reason || "") }) };
}
/* Why one file was refused before uploading: too large, else not given. */
const sizeRefusalFor = (file) => (isTooLargeToUpload(file) ? `larger than the ${MAX_UPLOAD_MB} MB limit (${(file.size / 1048576).toFixed(1)} MB).` : "");

/* Plain-language reason for a failed upload. */
function uploadFailReason() {
  if (typeof navigator !== "undefined" && navigator.onLine === false) return "you appear to be offline. Check your internet connection.";
  const raw = String(window.__pcpLastUploadError || "");
  window.__pcpLastUploadError = "";
  if (/size|too large|exceed/i.test(raw)) return `the file is larger than the ${MAX_UPLOAD_MB} MB limit.`;
  if (/jwt|auth|permission|policy|denied|unauthor/i.test(raw)) return "your sign-in has expired or is not allowed to upload. Reload the page and sign in again.";
  return raw ? `the server did not accept the file (${raw}).` : "the connection to the server failed.";
}

/* Uploads a picked File to the bucket and resolves its object path, or ""
   if anything failed. The raw File goes up as-is — no base64 — so nothing is
   inflated by a third on the way. Callers MUST treat "" as a hard failure and
   record nothing: an attachment pointing at bytes that were never stored is
   worse than no attachment, because it looks liquidated. */
/* Pass { quiet: true } to skip the pop-up (the caller reports the outcome
   itself, e.g. a batch upload that shows one summary). */
function storeFile(attId, file, opts) {
  const quiet = !!(opts && opts.quiet);
  const name = file && file.name;
  const store = fileStore();
  if (!store) { if (!quiet) toastUploadRefused(STALE_PAGE_NOTE); return Promise.resolve(""); }
  if (isTooLargeToUpload(file)) { if (!quiet) toastUploadRefused(splitBySizeLimit([file]).note); return Promise.resolve(""); }
  const path = storagePathFor(attId, name);
  return store.upload(path, file)
    .then((ok) => (ok ? path : ""))
    .catch(() => "")
    .then((p) => {
      if (!quiet) { if (p) toastUploadOk(name); else toastUploadFailed(name, uploadFailReason()); }
      return p;
    });
}

/* ---- Save a rotated document ----
   Builds a NEW file with the orientation turned by `deg` (90 / 180 / 270,
   clockwise) from the document's current bytes at `src`. Images are redrawn
   on a canvas; PDFs keep their content and get each page's rotation set
   (pdf-lib, loaded only when first needed). The caller uploads the result to
   its own path — the original upload is never overwritten. */
async function rotateFileBytes(src, att, deg) {
  const res = await fetch(src);
  if (!res.ok) throw new Error("Could not read the file (" + res.status + ").");
  const blob = await res.blob();
  const name = (att && att.name) || "document";
  const type = String((att && att.type) || blob.type || "").toLowerCase();
  const turn = ((deg % 360) + 360) % 360;
  if (type.includes("pdf") || /\.pdf$/i.test(name)) {
    const { PDFDocument, degrees } = await import("pdf-lib");
    const pdf = await PDFDocument.load(await blob.arrayBuffer(), { ignoreEncryption: true });
    pdf.getPages().forEach((p) => p.setRotation(degrees((p.getRotation().angle + turn) % 360)));
    const bytes = await pdf.save();
    return new File([bytes], name, { type: "application/pdf" });
  }
  const bmp = await createImageBitmap(blob);
  const sideways = turn % 180 !== 0;
  const canvas = document.createElement("canvas");
  canvas.width = sideways ? bmp.height : bmp.width;
  canvas.height = sideways ? bmp.width : bmp.height;
  const ctx = canvas.getContext("2d");
  ctx.translate(canvas.width / 2, canvas.height / 2);
  ctx.rotate((turn * Math.PI) / 180);
  ctx.drawImage(bmp, -bmp.width / 2, -bmp.height / 2);
  const norm = type === "image/jpg" ? "image/jpeg" : type;
  const outType = ["image/jpeg", "image/png", "image/webp"].includes(norm) ? norm : "image/png";
  const out = await new Promise((resolve) => canvas.toBlob(resolve, outType, 0.92));
  if (!out) throw new Error("The browser could not encode the rotated image.");
  /* A format the canvas cannot write (GIF, BMP…) is saved as PNG — rename to match. */
  const outName = outType === norm ? name : name.replace(/\.[^.]+$/, "") + ".png";
  return new File([out], outName, { type: outType });
}

/* ---- Legacy whole-state blob: READ ONLY, and only to migrate ----
   pcp_records is the store. This reads the old pcp_state blob for exactly one
   purpose: seeding pcp_records on a project that predates it (see the load
   effect in 19-app.jsx, which only calls this when pcp_records is empty).

   Nothing writes the blob any more. The `false` makes the read CLOUD-ONLY —
   the browser's leftover copy is never consulted, because reading a stale
   local blob as truth is precisely what used to resurrect deleted records. */
async function loadLegacyBlob() {
  try {
    const res = await window.storage.get(STORAGE_KEY, false);
    if (res && res.value) return JSON.parse(res.value);
  } catch (e) { /* not found or storage unavailable */ }
  return null;
}

/* ---- Forward-only migration ----
   Normalizes any previously-saved blob (regardless of its dataVersion) into the
   current shape WITHOUT dropping a single transaction. Missing arrays default to
   empty; existing arrays are carried over verbatim so IDs, reference numbers and
   relationships are preserved exactly. */
function migrateState(saved) {
  const arr = (v) => (Array.isArray(v) ? v : []);
  const out = {
    dataVersion: DATA_VERSION,
    funds: arr(saved && saved.funds),
    requests: arr(saved && saved.requests),
    disbursements: arr(saved && saved.disbursements),
    liquidations: arr(saved && saved.liquidations),
    replenishments: arr(saved && saved.replenishments),
    auditLog: arr(saved && saved.auditLog),
    documents: arr(saved && saved.documents),
    reimbursements: arr(saved && saved.reimbursements),
  };
  out._prevVersion = (saved && saved.dataVersion) || null;
  out._migrated = !!saved && saved.dataVersion !== DATA_VERSION;
  return out;
}

/* ---- Per-record cloud sync (concurrency-safe) ----
   The transaction stores that must not clobber each other when multiple users
   are online. Each record is synced to its own row in the pcp_records table
   (keyed by id), so two people editing different records never overwrite one
   another — the root cause of the shared-blob data loss. */
const SYNC_COLLECTIONS = [
  "funds", "requests", "disbursements", "liquidations",
  "replenishments", "auditLog", "documents", "reimbursements",
  /* Home page announcements, managed in the portal by Accounting / admins. */
  "announcements",
  /* Petty cash fund counts, one record per count (PCF Analysis, 26-pcf-analysis.jsx). */
  "cashCounts",
];

/* Loads every per-record row from the cloud (empty array when unavailable). */
async function loadRecords() {
  try {
    if (window.storage && window.storage.records) return (await window.storage.records.getAll()) || [];
  } catch (e) { /* offline / not configured */ }
  return [];
}

/* Overlays per-record rows on top of a blob-derived state. Records win by id and
   soft-deleted rows (deleted === true) drop the id, so the merged result is the
   richest, most up-to-date view even if a blob write was clobbered. */
function mergeRecordsIntoState(blobState, rows) {
  const cols = {};
  SYNC_COLLECTIONS.forEach((c) => {
    const map = new Map();
    (Array.isArray(blobState && blobState[c]) ? blobState[c] : []).forEach((r) => { if (r && r.id != null) map.set(r.id, r); });
    cols[c] = map;
  });
  (rows || []).forEach((row) => {
    if (!row || !row.collection || row.id == null) return;
    const map = cols[row.collection];
    if (!map) return;
    if (row.deleted) map.delete(row.id);
    else map.set(row.id, row.data);
  });
  const out = { dataVersion: DATA_VERSION };
  SYNC_COLLECTIONS.forEach((c) => { out[c] = Array.from(cols[c].values()); });
  out.auditLog = out.auditLog || [];
  return out;
}

/* Builds the whole application state from the per-record rows alone — the
   normal load path now that pcp_records is the single source of truth. Rows
   marked deleted are dropped, so a deletion made by anyone is a deletion for
   everyone, with no second store able to contradict it. */
function stateFromRecords(rows) {
  return mergeRecordsIntoState({}, rows);
}

/* Applies ONE live change streamed from the database to a state-setter map.
   `change` is { id, collection, data, deleted } as delivered by
   window.storage.records.subscribe.

   A hard DELETE arrives with only the primary key, so `collection` is null and
   the id is removed from every collection. Record ids are prefixed per type
   (req-, dv-, liq-, aud-, …) and unique across collections, so that cannot
   touch the wrong record.

   Each updater returns the SAME array reference when the incoming value is one
   we already hold. That matters twice over: React skips the re-render, and the
   save effect's diff sees no change, so an echo of our own write is not sent
   straight back to the database. */
function applyLiveChange(change, setters) {
  if (!change || change.id == null) return;
  const targets = change.collection
    ? (setters[change.collection] ? [change.collection] : [])
    : Object.keys(setters);
  targets.forEach((c) => {
    setters[c]((list) => {
      const arr = Array.isArray(list) ? list : [];
      const at = arr.findIndex((r) => r && r.id === change.id);
      if (change.deleted) return at < 0 ? arr : arr.filter((r) => !r || r.id !== change.id);
      if (!change.data) return arr;
      if (at >= 0 && JSON.stringify(arr[at]) === JSON.stringify(change.data)) return arr;
      if (at >= 0) { const copy = arr.slice(); copy[at] = change.data; return copy; }
      return [...arr, change.data];
    });
  });
}

/* Records a live change in the last-synced snapshot, so the save effect's diff
   treats it as already-synced rather than as a local edit. Without this, every
   record another user creates would be echoed straight back to the database by
   every open tab — harmless in content, but an endless write loop. */
function noteLiveChangeSynced(snap, change) {
  if (!snap || !change || change.id == null) return;
  const cols = change.collection ? [change.collection] : Object.keys(snap);
  cols.forEach((c) => {
    const map = snap[c];
    if (!map) return;
    if (change.deleted) map.delete(change.id);
    else if (change.data) map.set(change.id, JSON.stringify(change.data));
  });
}

/* Snapshots a state into { collection: Map(id -> JSON) } for change detection. */
function snapshotSync(state) {
  const snap = {};
  SYNC_COLLECTIONS.forEach((c) => {
    const map = new Map();
    (Array.isArray(state && state[c]) ? state[c] : []).forEach((r) => { if (r && r.id != null) map.set(r.id, JSON.stringify(r)); });
    snap[c] = map;
  });
  return snap;
}

/* Diffs the current state against the last-synced snapshot and returns the rows
   that changed: adds/edits as { deleted:false }, removals as tombstones
   ({ deleted:true }). The snapshot is advanced in place so the next diff only
   sees fresh changes. Edits always clear the deleted flag so a later edit wins
   over a concurrent delete (records are preserved for audit). */
function diffSync(snap, state) {
  const rows = [];
  const nowIso = new Date().toISOString();
  SYNC_COLLECTIONS.forEach((c) => {
    const prev = snap[c] || new Map();
    const next = new Map();
    (Array.isArray(state && state[c]) ? state[c] : []).forEach((r) => { if (r && r.id != null) next.set(r.id, r); });
    next.forEach((rec, id) => {
      const js = JSON.stringify(rec);
      if (prev.get(id) !== js) rows.push({ id, collection: c, data: rec, deleted: false, updated_at: nowIso });
    });
    prev.forEach((js, id) => {
      if (!next.has(id)) {
        let data = {};
        try { data = JSON.parse(js); } catch (e) { /* keep empty */ }
        /* Keep the deleted record's fields for audit, but drop the base64 file
           payloads. Tombstones are never pruned, so a deleted receipt would
           otherwise occupy the database forever; the metadata an audit actually
           needs (name, size, who uploaded it, when) is all retained. */
        data = stripFileBytes(data);
        if (TOMBSTONE_META.has(id)) { data = { ...data, ...TOMBSTONE_META.get(id) }; TOMBSTONE_META.delete(id); }
        rows.push({ id, collection: c, data, deleted: true, updated_at: nowIso });
      }
    });
    const advanced = new Map();
    next.forEach((rec, id) => advanced.set(id, JSON.stringify(rec)));
    snap[c] = advanced;
  });
  return rows;
}

/* Queues changed records for their per-record cloud upsert (no-op when the
   per-record store is unavailable). */
function syncRecords(rows) {
  if (!rows || !rows.length) return;
  try { if (window.storage && window.storage.records) window.storage.records.put(rows); }
  catch (e) { /* best effort — the keepalive flush on pagehide is the backstop */ }
}

/* ---- Cross-module integrity / reconciliation ----
   Walks the Request → Release → Liquidation → Replenishment chain and reports
   completeness, orphans and duplicates. Pure function — safe to unit test. */
function buildIntegrityReport(requests, disbursements, liquidations, replenishments) {
  const reqs = requests || [], disbs = disbursements || [], liqs = liquidations || [], reps = replenishments || [];
  const disbByReq = new Map();
  disbs.forEach((d) => { if (d.requestId) { if (!disbByReq.has(d.requestId)) disbByReq.set(d.requestId, []); disbByReq.get(d.requestId).push(d); } });
  const liqByDisb = new Map();
  liqs.forEach((l) => { if (l.disbursementId) { if (!liqByDisb.has(l.disbursementId)) liqByDisb.set(l.disbursementId, []); liqByDisb.get(l.disbursementId).push(l); } });
  const repByBranch = new Map();
  reps.forEach((r) => { const b = r.branchCode || "—"; repByBranch.set(b, (repByBranch.get(b) || 0) + 1); });

  const rows = reqs.map((r) => {
    const ds = disbByReq.get(r.id) || [];
    const hasRelease = ds.length > 0;
    const hasLiquidation = ds.some((d) => (liqByDisb.get(d.id) || []).length > 0);
    const hasReplenishment = ds.some((d) => repByBranch.has(d.branchCode)) || repByBranch.has(r.branchCode);
    let status;
    if (!hasRelease) status = "Missing Release";
    else if (!hasLiquidation) status = "Missing Liquidation";
    else status = "Complete";
    return {
      ref: r.requestNo || r.id, request: true, release: hasRelease,
      liquidation: hasLiquidation, replenishment: hasReplenishment, status,
    };
  });

  const reqIds = new Set(reqs.map((r) => r.id));
  const disbIds = new Set(disbs.map((d) => d.id));
  const orphanDisbursements = disbs.filter((d) => !d.requestId || !reqIds.has(d.requestId)).map((d) => d.voucherNo || d.id);
  const orphanLiquidations = liqs.filter((l) => !l.disbursementId || !disbIds.has(l.disbursementId)).map((l) => l.id);

  const dup = (list, key) => {
    const seen = new Map();
    list.forEach((x) => { const k = x[key]; if (k) seen.set(k, (seen.get(k) || 0) + 1); });
    return Array.from(seen.entries()).filter(([, n]) => n > 1).map(([k]) => k);
  };
  const duplicateRequestNos = dup(reqs, "requestNo");
  const duplicateVoucherNos = dup(disbs, "voucherNo");
  const duplicateReplenishmentNos = dup(reps, "replenishmentNo");

  const multiLiquidations = Array.from(liqByDisb.entries()).filter(([, arr]) => arr.length > 1).map(([id]) => id);

  return {
    rows,
    counts: {
      requests: reqs.length, disbursements: disbs.length, liquidations: liqs.length, replenishments: reps.length,
      complete: rows.filter((r) => r.status === "Complete").length,
      missingRelease: rows.filter((r) => r.status === "Missing Release").length,
      missingLiquidation: rows.filter((r) => r.status === "Missing Liquidation").length,
    },
    orphanDisbursements, orphanLiquidations,
    duplicateRequestNos, duplicateVoucherNos, duplicateReplenishmentNos,
    duplicateLiquidations: multiLiquidations,
    healthy: orphanDisbursements.length === 0 && orphanLiquidations.length === 0
      && duplicateRequestNos.length === 0 && duplicateVoucherNos.length === 0
      && duplicateReplenishmentNos.length === 0 && multiLiquidations.length === 0,
  };
}

/* ============================= DERIVED METRICS ============================= */

function liquidationFor(disbursementId, liquidations) {
  return liquidations.find((l) => l.disbursementId === disbursementId) || null;
}

function liquidatedTotal(liq) {
  if (!liq) return 0;
  return liq.lines.reduce((s, l) => s + (Number(l.amount) || 0), 0);
}

/* How much of the released cash has been accounted for.

   The encoded expense lines alone cannot answer that: an employee who spent
   ₱4,200 of a ₱5,000 advance and handed back ₱800 has lines of ₱4,200, and
   judged on lines alone that advance read "Partially Liquidated" forever —
   in the Liquidation module, the Release Ledger, the dashboards, the reports
   and the Aging report, where it also stayed overdue. So once every receipt
   amount is captured and approved and the cash difference has actually been
   settled (refund returned, reimbursement paid, or a shortage formally
   closed), the whole release is accounted for. Before that, the lines decide
   as they always have. This measures the CASH; where the liquidation is in
   the approval chain is liqApprovalStage / liqFinalStatus. */
function liqCashAccounted(disb, liq) {
  if (!liq) return false;
  const summary = receiptAmountSummary(liq);
  return summary.complete && receiptApprovalSummary(liq).allApproved && settlementStateFor(disb, liq).settled;
}

/* A voucher Accounting rejected from the Release Ledger: the release is
   cancelled. It stays in the ledger as a record, and nowhere else — no
   liquidation, aging, alarm, dashboard total or fund balance counts it. */
const isVoucherRejected = (d) => !!d && d.status === "Rejected";
/* A voucher whose cash the employee handed back, unspent, to the custodian
   (Release Ledger "Return"). Kept as a record exactly like a rejected one. */
const VOUCHER_RETURNED = "Returned to Custodian";
const isVoucherReturned = (d) => !!d && d.status === VOUCHER_RETURNED;
/* Rejected or returned: the release no longer stands. */
const isVoucherCancelled = (d) => isVoucherRejected(d) || isVoucherReturned(d);
/* The request a voucher was released from: by its link, else by the request
   number the voucher carries (older vouchers may lack the link). */
const requestOfVoucher = (d, requests) => (!d ? null
  : (requests || []).find((r) => r.id === d.requestId)
    || (d.requestNo ? (requests || []).find((r) => r.requestNo === d.requestNo) : null)
    || null);

function liqStatusFor(disb, liquidations) {
  const liq = liquidationFor(disb.id, liquidations);
  const total = liquidatedTotal(liq);
  if (liqCashAccounted(disb, liq)) {
    return receiptAmountSummary(liq).approvedTotal > round2(disb.amount) ? "Over-Liquidated" : "Fully Liquidated";
  }
  if (total === 0) return "Not Liquidated";
  if (total < disb.amount) return "Partially Liquidated";
  if (total === disb.amount) return "Fully Liquidated";
  return "Over-Liquidated";
}

/* ---- Receipt (Official Receipt / Sales Invoice) approval helpers ----
   Every uploaded receipt carries its own approvalStatus (Pending/Approved/
   Rejected). These derive the roll-up used to gate final liquidation submission
   and to drive dashboard widgets. */
function receiptApprovalSummary(liq) {
  const atts = (liq && liq.attachments) || [];
  let approved = 0, rejected = 0, pending = 0;
  atts.forEach((a) => {
    const s = a.approvalStatus || "Pending";
    if (s === "Approved") approved++;
    else if (s === "Rejected") rejected++;
    else pending++;
  });
  const total = atts.length;
  return {
    total, approved, rejected, pending,
    allApproved: total > 0 && approved === total,
    anyRejected: rejected > 0,
  };
}

/* Overall approval state of a liquidation's receipts. */
function liqApprovalStatus(liq) {
  const s = receiptApprovalSummary(liq);
  if (s.total === 0) return "No Receipts";
  if (s.anyRejected) return "For Revision";
  if (s.allApproved) return "Receipts Approved";
  return "Pending Approval";
}

/* ---- Standardized liquidation rejection reasons ----
   When the authorized Liquidation Approver (Grace Gan) rejects a liquidation
   she must pick ONE of these controlled reasons. The reason is the official
   classification of why the liquidation was rejected; the Reviewer Comment is
   an optional free-text explanation stored separately. */
const LIQUIDATION_REJECTION_REASONS = [
  { group: "Receipt / Documentation", reasons: [
    "Missing Receipt",
    "Invalid Receipt",
    "Unreadable Receipt",
    "Incomplete Receipt Details",
    "Duplicate Receipt",
    "Receipt Does Not Match Expense",
    "Missing Required Supporting Document",
    "Unsupported Expense Documentation",
  ] },
  { group: "Requestor", reasons: [
    "Incorrect PCF Requestor",
    "PCF Requestor Information Incomplete",
    "Incorrect Reimbursement Requestor",
    "Reimbursement Requestor Information Incomplete",
    "Requestor Clarification Required",
  ] },
  { group: "Expense", reasons: [
    "Non-Allowable Expense",
    "Incorrect Expense Classification",
    "Expense Not Related to Company Business",
    "Expense Outside PCF Policy",
    "Expense Requires Additional Approval",
  ] },
  { group: "Amount / Transaction", reasons: [
    "Incorrect Amount",
    "Overclaimed Amount",
    "Duplicate Reimbursement",
    "Incorrect Transaction Reference",
  ] },
  { group: "Approval / Process", reasons: [
    "Missing Required Approval",
    "Incorrect Approval",
    "Liquidation Submitted Incorrectly",
    "Liquidation Requires Correction",
  ] },
  { group: "Other", reasons: [
    "Insufficient Supporting Information",
    "Other Accounting/Finance Review Finding",
  ] },
];
const LIQUIDATION_REJECTION_REASON_SET = new Set(
  LIQUIDATION_REJECTION_REASONS.reduce((acc, g) => acc.concat(g.reasons), [])
);
/* Backend-side validation: the rejection reason must be one of the approved
   values above, so an unauthorized or malformed rejection is refused. */
const isValidLiquidationRejectionReason = (reason) =>
  LIQUIDATION_REJECTION_REASON_SET.has(String(reason || "").trim());

/* Every rejection kept as its own record — the ordered rejection history. */
const liqRejections = (liq) => ((liq && liq.rejections) || []);
const liqIsRejected = (liq) => ((liq && liq.submissionStatus) || "Draft") === "Rejected";

/* ---- Receipt amounts at the SUPPORTING DOCUMENT level ----
   Each uploaded document carries its own receiptAmount, so the liquidation
   total is always recalculated from the individual documents rather than being
   stored as a standalone figure. This keeps every receipt independently
   auditable and lets totals be re-derived at any time. */

/* Document classifications available for each supporting document. */
const RECEIPT_DOC_TYPES = [
  "Official Receipt",
  "Sales Invoice",
  "Cash Invoice",
  "Acknowledgement Receipt",
  "Delivery Receipt",
  "Provisional Receipt",
  "Billing Statement",
  "Topsheet",
  "Other Supporting Document",
];
const DEFAULT_DOC_TYPE = "Official Receipt";

/* Document types that merely SUPPORT the liquidation and carry no peso amount
   of their own (approval sheets, permits, photos, correspondence…). Their
   Receipt Amount is optional — still counted if one is entered, but never
   required and never a reason to block submission. Add a type here to exempt
   it. */
/* Topsheet (Oct 2026): a summary of the receipts uploaded alongside it, so
   it has no amount of its own — entering its total would count it twice. */
const NON_AMOUNT_DOC_TYPES = ["Other Supporting Document", "Topsheet"];
const docRequiresAmount = (a) => !NON_AMOUNT_DOC_TYPES.includes((a && a.docType) || DEFAULT_DOC_TYPE);

/* Peso amounts are held to centavos so comparisons never fail on float dust. */
const round2 = (n) => Math.round((Number(n) || 0) * 100) / 100;

/* Only approved documents count toward the final liquidation total — pending,
   rejected and voided documents are excluded from the computation. */
function isCountableReceipt(a) {
  return !!a && (a.approvalStatus || "Pending") === "Approved";
}

function receiptAmountOf(a) {
  const n = Number(a && a.receiptAmount);
  return Number.isFinite(n) && n > 0 ? round2(n) : 0;
}

/* Roll-up of the per-document receipt amounts. `approvedTotal` is the figure
   used for reconciliation; `missing` counts documents still awaiting an amount.
   Rejected documents are exempt because they never enter the total, and so are
   the non-amount supporting types (see NON_AMOUNT_DOC_TYPES). */
function receiptAmountSummary(liq) {
  const atts = (liq && liq.attachments) || [];
  let approvedTotal = 0, allTotal = 0, missing = 0, approvedCount = 0, amountBearing = 0, exemptByType = 0;
  atts.forEach((a) => {
    const amt = receiptAmountOf(a);
    allTotal += amt;
    if (!docRequiresAmount(a)) exemptByType++;
    const needsAmount = (a.approvalStatus || "Pending") !== "Rejected" && docRequiresAmount(a);
    if (needsAmount) {
      amountBearing++;
      if (!(Number(a.receiptAmount) > 0)) missing++;
    }
    if (isCountableReceipt(a)) { approvedTotal += amt; approvedCount++; }
  });
  return {
    docCount: atts.length, approvedCount, amountBearing, exemptByType,
    approvedTotal: round2(approvedTotal), allTotal: round2(allTotal),
    missing, complete: atts.length > 0 && missing === 0,
  };
}

/* Variance between the cash released and the approved receipt total.
     difference > 0 → requestor holds excess cash to return
     difference < 0 → requestor spent more and must be reimbursed
     difference = 0 → nothing to settle */
function reconcileReceipts(released, receiptTotal) {
  const rel = round2(released), rec = round2(receiptTotal);
  const difference = round2(rel - rec);
  let type, expected;
  if (difference > 0) { type = "excess"; expected = difference; }
  else if (difference < 0) { type = "reimburse"; expected = round2(-difference); }
  else { type = "exact"; expected = 0; }
  return { released: rel, receiptTotal: rec, difference, type, expected };
}

/* ---- Cash movements against a settlement ----
   The cash rarely arrives in one piece. A requestor who owes ₱1,000 back may
   hand over ₱600 today and the balance next week, and both have to stay on the
   record with their own date, amount and who took them in.

   Settlements used to hold a single `actualAmount` that was OVERWRITTEN on each
   save, so the only way to close a part-paid settlement was to type the full
   figure over the partial one — which erased the fact that it came in two
   parts, on two dates, and left the outstanding balance recorded nowhere at
   all. Entries replace that.

   Records written before entries existed carry the old single figure, so they
   are presented here as one entry. Every consumer below therefore only has to
   understand one shape, and no historical settlement has to be migrated. */
function settlementEntries(liq) {
  const s = (liq && liq.settlement) || null;
  if (!s) return [];
  if (Array.isArray(s.entries)) return s.entries;
  if (s.completed && round2(s.actualAmount) !== 0) {
    return [{
      id: "legacy", amount: round2(s.actualAmount),
      date: String(s.recordedAt || "").slice(0, 10),
      recordedBy: s.recordedBy || "", recordedAt: s.recordedAt || "",
      reason: "", legacy: true,
    }];
  }
  return [];
}

/* Full cash-settlement state for a liquidation. Two different variances live
   here and must not be confused:

     receipt variance  (rec.type)  — released vs approved receipts. Decides
                                     WHAT must happen: return cash, be
                                     reimbursed, or nothing at all.
     settlement variance (variance) — expected vs what actually moved. Decides
                                     WHETHER it happened: in full, short, or
                                     over.

   `settled` means the cash has ACTUALLY moved, not that someone intends to move
   it. A shortage settles only when an authorised approver closes it, which
   records the outstanding balance as a receivable rather than letting the
   liquidation sit blocked forever with the missing amount stored nowhere.
   Over-liquidation additionally needs a reviewer's acknowledgement so it can
   never settle automatically. */
function settlementStateFor(disb, liq) {
  const summary = receiptAmountSummary(liq);
  const rec = reconcileReceipts(disb ? disb.amount : 0, summary.approvedTotal);
  const s = (liq && liq.settlement) || null;
  const entries = settlementEntries(liq);
  const actual = round2(entries.reduce((t, e) => t + (Number(e.amount) || 0), 0));
  /* Signed: > 0 still to come in, < 0 more moved than was due. */
  const remaining = round2(rec.expected - actual);
  const closure = (s && s.closure && s.closure.closedBy) ? s.closure : null;
  const closed = !!closure;
  const needsReview = rec.type === "reimburse";
  const reviewed = !!(s && s.reviewedBy);

  let variance;
  if (rec.type === "exact") variance = "none";
  else if (!entries.length) variance = "unsettled";
  else if (remaining > 0) variance = "short";
  else if (remaining < 0) variance = "over";
  else variance = "full";

  const matches = rec.type === "exact" ? true : variance === "full";
  const settled = rec.type === "exact"
    ? true
    : ((matches || closed) && (!needsReview || reviewed));

  return {
    ...rec, summary, settlement: s, entries, actual, remaining, variance,
    closure, closed, matches, needsReview, reviewed, settled,
    /* Kept for the UI, which switches between "show the figure" and "show the
       input" on whether anything has been recorded yet. */
    completed: entries.length > 0,
  };
}

/* Final liquidation status under the cash-settlement rule: a liquidation is
   LIQUIDATED once every receipt amount is captured and approved and any
   resulting refund or reimbursement has actually been completed.

   A part-paid or short settlement gets its OWN status. It used to report
   "NOT YET LIQUIDATED", the same string as a liquidation whose receipts simply
   had not been captured yet — so a ₱400 cash shortage somebody had to chase was
   indistinguishable, in every list and report, from routine unfinished
   encoding. */
function liqFinalStatus(disb, liq) {
  if (!liq || !((liq.attachments || []).length)) return "Not Liquidated";
  /* A standing rejection takes precedence until the requestor corrects and
     resubmits (which flips submissionStatus back to Submitted). */
  if ((liq.submissionStatus || "Draft") === "Rejected") return "REJECTED";
  /* Reverted to the requestor: waiting on them until they resubmit. */
  if (liq.submissionStatus === LIQ_FOR_SUBMISSION) return "FOR SUBMISSION";
  const approval = receiptApprovalSummary(liq);
  const st = settlementStateFor(disb, liq);
  const rv = liqReview(liq);
  if (approval.anyRejected) return "For Revision";
  if (!st.summary.complete) return "NOT YET LIQUIDATED";
  /* Submitted and waiting on the custodian: every receipt approved AND the
     liquidation itself approved. Before submission there is nothing to review. */
  if (!approval.allApproved || !rv.checked) {
    return (liq.submissionStatus || "Draft") === "Submitted" ? "FOR CUSTODIAN REVIEW" : "NOT YET LIQUIDATED";
  }
  if (st.needsReview && !st.reviewed) return "Under Review";
  if (st.settled) {
    /* Settled cash is what makes it eligible for Grace Gan's final approval;
       only her approval makes it LIQUIDATED. Closed over an unrecovered
       balance is still complete but never reads as a clean one. */
    if (!rv.final) return passesAccountingGate(rv) ? "FOR FINAL APPROVAL" : "FOR ACCOUNTING CHECK";
    return (st.closed && st.remaining > 0) ? "LIQUIDATED (SHORT)" : "LIQUIDATED";
  }
  if (st.variance === "short") return "PARTIALLY SETTLED";
  if (st.variance === "over") return "OVER-SETTLED";
  return "NOT YET LIQUIDATED";
}

/* ---- Two-level liquidation approval ----
     Requestor submits → Custodian checks and approves → cash settled →
     Grace Gan's final approval → ready for replenishment.

   The stamps live on liq.review. A liquidation filed before this workflow
   existed has no `workflow` flag: its receipts were approved by Grace Gan
   herself under the old single-level flow, so a fully approved legacy
   liquidation counts as both checked and finally approved. That keeps every
   completed historical liquidation completed, instead of dropping hundreds of
   them back into a review queue.
   Legacy approvals are never offered for replenishment — they may already
   have been replenished under the old, unlinked process. */
/* ---- Funds shared by several custodians (owner's instruction, Nov 2026) ----
   A fund's custodian field may name more than one person ("Ayessa Milosantos,
   Mary Queen Ecat" for Manila); report filters list each person separately. */
function custodianNames(s) {
  return String(s || "").split(/\s*(?:,|\/|&|\band\b)\s*/i).map((t) => t.trim()).filter(Boolean);
}
/* Whether a transaction counts for the one custodian picked in a report's
   Custodian filter. On a shared fund it is the custodian who gave its
   custodian approval (checkedBy, or the Finance Checker named on it); one not
   yet custodian-approved, or approved by someone not named on the fund,
   counts for each of them. */
function txnForCustodian(fundCustodian, rv, name) {
  if (!name) return true;
  const names = custodianNames(fundCustodian);
  if (!names.includes(name)) return false;
  if (names.length < 2) return true;
  const who = `${(rv && rv.checkedBy) || ""} ${(rv && rv.financeChecker) || ""}`.toLowerCase();
  const matched = names.filter((n) => who.includes(n.toLowerCase()));
  return !matched.length || matched.includes(name);
}

function liqReview(liq) {
  if (!liq) return { checked: false, final: false, legacy: false, history: [] };
  if (!liq.workflow) {
    /* Legacy means FINISHED under the old flow: every receipt approved AND
       every receipt amount captured. An old draft that is still missing an
       amount was never complete — counting it as approved labelled it
       "Approved (before two-level review)" while it read NOT YET LIQUIDATED,
       and left it with no way forward. It now goes through the two-level
       review like any new liquidation. */
    const legacy = receiptApprovalSummary(liq).allApproved && receiptAmountSummary(liq).complete;
    /* Accounting stamps are read even here: Accounting may check and batch an
       old liquidation after the fact (liqAcctMode), which only adds fields. */
    return { checked: legacy, final: legacy, legacy, history: [], ...acctStamps(liq.review) };
  }
  const r = liq.review || {};
  return {
    checked: !!r.checkedBy, checkedBy: r.checkedBy || "", checkedAt: r.checkedAt || "", checkRemarks: r.checkRemarks || "",
    financeChecker: r.financeChecker || "",
    final: !!r.finalBy, finalBy: r.finalBy || "", finalAt: r.finalAt || "", finalRemarks: r.finalRemarks || "",
    legacy: false, history: r.history || [],
    /* Set by a one-step-back revert (escalationRevert in 19-app.jsx). */
    revertedTo: r.revertedTo || null,
    ...acctStamps(r),
  };
}

/* ---- Accounting review (between custodian approval and final approval) ----
     Custodian approves → Accounting reviews, assigns a Batch Number and marks
     it checked → Grace Gan final-approves, batch by batch.

   The stamps live on the same `review` object as the custodian and final
   stamps, so every path that voids a review (clearReview: reopen, rejection,
   resubmission, receipts changed) voids the Accounting check with it.
   Nothing is written to existing records: a transaction final-approved before
   this step existed simply has no Accounting stamps and stays approved, and
   one awaiting final approval now waits for Accounting first. */
function acctStamps(r) {
  const x = r || {};
  return {
    acctChecked: !!x.acctCheckedBy, acctCheckedBy: x.acctCheckedBy || "", acctCheckedByName: x.acctCheckedByName || "",
    acctCheckedAt: x.acctCheckedAt || "", acctRemarks: x.acctRemarks || "",
    /* The named Accounting Checker picked at Mark as Checked (empty on checks
       made before the dropdown existed). */
    acctChecker: x.acctChecker || "",
    batchNo: String(x.batchNo || "").trim(),
    /* Checked after the transaction was already approved (see liqAcctMode). */
    acctRetro: !!x.acctRetro,
    /* Last Accounting change (who / when) and the permanent Accounting log —
       every batch assignment, check, undo and revert, oldest first. */
    acctModifiedBy: x.acctModifiedBy || "", acctModifiedAt: x.acctModifiedAt || "",
    acctLog: Array.isArray(x.acctLog) ? x.acctLog : [],
  };
}

/* Which Accounting review a liquidation is open to, if any:
     "flow"  — custodian approved, awaiting final approval: the gate itself.
     "retro" — an OLD transaction already approved (final-approved, or legacy
               under the pre-two-level process). Accounting may still check it
               and assign a Batch Number so every record carries them; the
               approval and status are never touched.
     null    — nothing for Accounting to do yet. */
function liqAcctMode(liq) {
  if (!liq) return null;
  const rv = liqReview(liq);
  if (rv.final || rv.legacy) return "retro";
  if (liq.workflow && (liq.submissionStatus || "Draft") === "Submitted" && rv.checked) return "flow";
  return null;
}

const ACCOUNTING_GATE_MESSAGE = "Cannot approve this transaction. The transaction must first be checked and assigned a Batch Number by Accounting.";

/* The one rule every final-approval path goes through:
   Custodian Approved AND Accounting Checked AND a Batch Number. */
function passesAccountingGate(rv) {
  return !!(rv && rv.checked && rv.acctChecked && rv.batchNo);
}

/* Batch numbers are compared and stored in one canonical form, so "batch-001 "
   and "BATCH-001" are the same batch. */
function normalizeBatchNo(v) {
  return String(v || "").trim().replace(/\s+/g, "-").toUpperCase();
}

/* The next unused BATCH-### number, from every batch already assigned. */
function nextBatchNumber(batchNos) {
  let max = 0;
  (batchNos || []).forEach((b) => {
    const m = /^BATCH-(\d+)$/.exec(String(b || ""));
    if (m) max = Math.max(max, Number(m[1]));
  });
  return "BATCH-" + String(max + 1).padStart(3, "0");
}

/* Review stamps are never silently lost: clearing them (reopen, rejection,
   resubmission, receipts changed after approval) moves the old stamps into
   review.history first. */
function clearReview(liq, actor, ts, note) {
  const r = (liq && liq.review) || {};
  const had = !!(r.checkedBy || r.finalBy || r.acctCheckedBy || r.batchNo);
  return {
    /* The Accounting log is never cleared with the review. */
    ...(Array.isArray(r.acctLog) && r.acctLog.length ? { acctLog: r.acctLog, acctModifiedBy: r.acctModifiedBy || "", acctModifiedAt: r.acctModifiedAt || "" } : {}),
    history: (r.history || []).concat(had ? [{
      action: note, user: actor, ts,
      checkedBy: r.checkedBy || "", financeChecker: r.financeChecker || "", checkedAt: r.checkedAt || "",
      acctCheckedBy: r.acctCheckedBy || "", acctChecker: r.acctChecker || "", acctCheckedAt: r.acctCheckedAt || "", batchNo: r.batchNo || "",
      finalBy: r.finalBy || "", finalAt: r.finalAt || "",
    }] : []),
  };
}

/* Where a liquidation stands in the approval chain — the question an approver
   asks ("is a decision owed, and by whom?"), as distinct from liqFinalStatus,
   which answers "is it finished". */
const LIQ_STAGE = {
  DRAFT: "Draft",
  FOR_CHECK: "For Custodian Review",
  FOR_ACCOUNTING: "For Accounting Check",
  NEEDS_CORRECTION: "Needs Correction",
  AWAITING_SETTLEMENT: "Awaiting Settlement",
  FOR_FINAL: "For Final Approval",
  READY: "Fully Approved / Ready for Replenishment",
  REPLENISHED: "Replenished",
  LEGACY: "Approved (before two-level review)",
  REJECTED: "Rejected",
};

function liqApprovalStage(disb, liq, replenishedIds) {
  if (!liq) return LIQ_STAGE.DRAFT;
  const sub = liq.submissionStatus || "Draft";
  if (sub === "Rejected") return LIQ_STAGE.REJECTED;
  const rv = liqReview(liq);
  if (rv.legacy) return LIQ_STAGE.LEGACY;
  if (rv.final) return (replenishedIds && replenishedIds.has(liq.id)) ? LIQ_STAGE.REPLENISHED : LIQ_STAGE.READY;
  if (sub === "Draft" || sub === LIQ_FOR_SUBMISSION) return LIQ_STAGE.DRAFT;
  if (receiptApprovalSummary(liq).anyRejected) return LIQ_STAGE.NEEDS_CORRECTION;
  if (!rv.checked) return LIQ_STAGE.FOR_CHECK;
  /* Straight after the custodian: Accounting may check it while the cash is
     still being settled, and Grace Gan sees it only once both are done. */
  if (!passesAccountingGate(rv)) return LIQ_STAGE.FOR_ACCOUNTING;
  if (!settlementStateFor(disb, liq).settled) return LIQ_STAGE.AWAITING_SETTLEMENT;
  return LIQ_STAGE.FOR_FINAL;
}

/* The one-step-back revert a liquidation is CURRENTLY under, or null:
   { to: "ACCOUNTING" | "CUSTODIAN", by, at, reason } while it still sits at
   the step it was sent back to. Once that step is done again (or the
   liquidation goes back to the requestor) it no longer applies. */
function liqEscalationRevert(disb, liq) {
  const rv = liqReview(liq);
  const m = rv.revertedTo;
  if (!m || !disb || !liq) return null;
  const stage = liqApprovalStage(disb, liq);
  if (m.to === "CUSTODIAN" && stage === LIQ_STAGE.FOR_CHECK) return m;
  if (m.to === "ACCOUNTING" && stage === LIQ_STAGE.FOR_ACCOUNTING) return m;
  return null;
}

/* Liquidation ids already claimed by a replenishment (pending or completed),
   so the same approved expense is never replenished twice. */
function replenishedLiquidationIds(replenishments, exceptReplenishmentId) {
  const ids = new Set();
  (replenishments || []).forEach((r) => {
    if (!r || r.id === exceptReplenishmentId) return;
    (r.liquidationIds || []).forEach((id) => ids.add(id));
  });
  return ids;
}

/* Grace Gan-approved liquidations not yet claimed by any replenishment. The
   amount is the approved receipt total — what the fund actually spent once the
   cash difference has been settled (released − returned + reimbursed). */
function liquidationsReadyForReplenishment(disbursements, liquidations, replenishments, exceptReplenishmentId) {
  const claimed = replenishedLiquidationIds(replenishments, exceptReplenishmentId);
  const out = [];
  (disbursements || []).forEach((d) => {
    const liq = liquidationFor(d.id, liquidations || []);
    if (!liq || claimed.has(liq.id)) return;
    if (liqApprovalStage(d, liq, claimed) !== LIQ_STAGE.READY) return;
    out.push({ disb: d, liq, amount: receiptAmountSummary(liq).approvedTotal });
  });
  return out;
}

/* Is this final status a FINISHED liquidation? One closed over an approved,
   unrecovered balance reports LIQUIDATED (SHORT), which is still finished — the
   voucher must drop off the worklist and read as complete in the approvals
   view. Every caller goes through this rather than comparing to the literal
   "LIQUIDATED", which would silently leave short-closed vouchers sitting on the
   worklist forever. */
function liqIsComplete(finalStatus) {
  return finalStatus === "LIQUIDATED" || finalStatus === "LIQUIDATED (SHORT)";
}

/* A liquidation is editable by its requestor while still in Draft, or after a
   rejection so the requestor can correct it and resubmit. */
function liqIsDraft(liq) {
  const s = (liq && liq.submissionStatus) || "Draft";
  return !liq || s === "Draft" || s === "Rejected" || s === LIQ_FOR_SUBMISSION;
}

/* ---- Revert to Requestor ----
   A custodian (REVERT_EMAILS in 19-app.jsx) sends a submitted liquidation back
   with a reason — missing attachments, wrong details. It becomes FOR
   SUBMISSION: editable by the requestor exactly like a draft, then resubmitted
   through the normal Submit. Same record, same voucher number; each revert is
   kept in liq.reverts. */
const LIQ_FOR_SUBMISSION = "For Submission";
const liqIsReverted = (liq) => ((liq && liq.submissionStatus) || "Draft") === LIQ_FOR_SUBMISSION;
const liqReverts = (liq) => (liq && Array.isArray(liq.reverts) ? liq.reverts : []);

/* ---- Duplicate supporting-document detection ----
   Checks the candidate against the documents on this liquidation and on every
   other liquidation, using whichever identifying information is available:
   receipt number + document type, file name, or an identical amount/size pair.
   Returns the matches so the UI can warn before the user proceeds. */
function findDuplicateReceipts(candidate, currentAttachments, liquidations, currentDisbursementId) {
  const hits = [];
  const name = String(candidate.name || "").trim().toLowerCase();
  const rno = String(candidate.receiptNo || "").trim().toLowerCase();
  const amt = receiptAmountOf(candidate);
  const check = (a, disbursementId) => {
    if (!a || a.id === candidate.id) return;
    const aName = String(a.name || "").trim().toLowerCase();
    const aRno = String(a.receiptNo || "").trim().toLowerCase();
    let reason = "";
    if (rno && aRno && rno === aRno && (a.docType || "") === (candidate.docType || "")) {
      reason = `same receipt no. (${a.receiptNo}) and document type`;
    } else if (name && aName === name) {
      reason = "same file name";
    } else if (amt > 0 && receiptAmountOf(a) === amt && a.size && candidate.size && a.size === candidate.size) {
      reason = "same amount and identical file size";
    }
    if (reason) hits.push({ doc: a, disbursementId, reason });
  };
  (currentAttachments || []).forEach((a) => check(a, currentDisbursementId));
  (liquidations || []).forEach((l) => {
    if (l.disbursementId === currentDisbursementId) return;
    (l.attachments || []).forEach((a) => check(a, l.disbursementId));
  });
  return hits;
}

function computeMetrics(funds, requests, disbursements, liquidations, replenishments) {
  const reps = replenishments || [];
  const totalFund = funds.reduce((s, f) => s + (Number(f.beginningBalance) || 0), 0);
  const totalDisbursed = disbursements.reduce((s, d) => s + (Number(d.amount) || 0), 0);
  const totalLiquidated = liquidations.reduce((s, l) => s + liquidatedTotal(l), 0);
  const totalReplenished = reps
    .filter((r) => r.status === "Completed")
    .reduce((s, r) => s + (Number(r.amount) || 0), 0);

  let outstanding = 0;
  const activeEmployees = new Set();
  disbursements.forEach((d) => {
    const status = liqStatusFor(d, liquidations);
    if (status !== "Fully Liquidated") {
      const already = liquidatedTotal(liquidationFor(d.id, liquidations));
      outstanding += Math.max(0, d.amount - already);
      activeEmployees.add(d.employee);
    }
  });

  const availableBalance = totalFund - totalLiquidated - outstanding + totalReplenished;
  const pendingRequests = requests.filter((r) => r.status === "Pending").length;
  const approvedRequests = requests.filter((r) => r.status === "Approved").length;
  const pendingLiquidationCount = disbursements.filter((d) => liqStatusFor(d, liquidations) !== "Fully Liquidated").length;
  const pendingReplenishments = reps.filter((r) => r.status !== "Completed" && r.status !== "Reverted").length;
  const completedBilled = disbursements.filter((d) => d.billed).length;

  const nowMonth = todayISO().slice(0, 7);
  const monthlyExpenses = liquidations.reduce((s, l) =>
    s + l.lines.reduce((ls, ln) => ls + ((ln.date || "").slice(0, 7) === nowMonth ? (Number(ln.amount) || 0) : 0), 0), 0);

  return {
    totalFund, totalDisbursed, totalLiquidated, totalReplenished, outstanding, availableBalance,
    pendingRequests, approvedRequests, pendingLiquidationCount, pendingReplenishments,
    monthlyExpenses, completedBilled,
    activeEmployeeCount: activeEmployees.size,
  };
}

/* Per-fund PCF monitoring — disbursed, liquidated, outstanding and available
   balance scoped to one fund's branch. Mirrors computeMetrics' logic. */
function monitoringForFund(fund, disbursements, liquidations, replenishments) {
  const reps = replenishments || [];
  const disb = disbursements.filter((d) => d.branchCode === fund.branchCode);
  let disbursed = 0, liquidated = 0, outstanding = 0;
  disb.forEach((d) => {
    disbursed += Number(d.amount) || 0;
    const already = liquidatedTotal(liquidationFor(d.id, liquidations));
    liquidated += already;
    if (liqStatusFor(d, liquidations) !== "Fully Liquidated") {
      outstanding += Math.max(0, (Number(d.amount) || 0) - already);
    }
  });
  const replenished = reps
    .filter((r) => r.branchCode === fund.branchCode && r.status === "Completed")
    .reduce((s, r) => s + (Number(r.amount) || 0), 0);
  const beginning = Number(fund.beginningBalance) || 0;
  const available = beginning - liquidated - outstanding + replenished;
  return { beginning, disbursed, liquidated, outstanding, replenished, available };
}

function downloadWorkbook(wb, filename) {
  const wbout = XLSX.write(wb, { bookType: "xlsx", type: "array" });
  const blob = new Blob([wbout], { type: "application/octet-stream" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url; a.download = (window.PCP_TEST_MODE ? "TEST_" : "") + filename;
  document.body.appendChild(a); a.click(); document.body.removeChild(a);
  URL.revokeObjectURL(url);
}


/* Number of records this tab could NOT save because the session expired
   (the storage adapter in index.html parks them and fires pcp-save-blocked).
   0 when saving normally. They save by themselves once the user signs in. */
function useBlockedSaves() {
  const read = () => (window.PCP_SAVE_BLOCKED && window.storage && window.storage.unsavedCount)
    ? window.storage.unsavedCount() : 0;
  const [count, setCount] = useState(read);
  useEffect(() => {
    const on = () => setCount(read());
    window.addEventListener("pcp-save-blocked", on);
    on();
    return () => window.removeEventListener("pcp-save-blocked", on);
  }, []);
  return count;
}
