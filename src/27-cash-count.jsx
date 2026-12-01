/* ============================ CASH COUNT ============================
   Custodians' cash count with a denomination breakdown (owner's request,
   Dec 2026). An internal verification tool ONLY: a count is its own record
   (collection "cashCounts") and never changes the PCF ledger, a fund's
   balance or any transaction. Adjustments stay with Accounting's usual review.

   Who (by email, see 19-app.jsx):
     CASH_COUNT_SUBMIT_EMAILS — create and submit counts for their own funds,
       and see the history of the counts THEY submitted;
     CASH_COUNT_MONITOR_EMAILS — Accounting / Admin: see every custodian's
       counts and reconciliation results (view only);
     everyone else — no module.

   Reconciliation, frozen at submission so a count always reads as it did:
     System PCF Balance — the fund's Cash on Hand as PCF Analysis computes it
       (Fund Amount − For Liquidation − Liquidation in Process);
     Actual Cash on Hand — the denomination breakdown's grand total;
     Variance — Actual − System: below zero is a SHORTAGE, above an OVERAGE,
       zero BALANCED.
   A submitted count has no edit or delete anywhere in the portal; a new count
   is recorded instead. Each submission is written to the Audit Trail.
--------------------------------------------------------------------------- */

const CASH_DENOMINATIONS = [
  { key: "1000", value: 1000, label: "₱1,000", kind: "Bill" },
  { key: "500", value: 500, label: "₱500", kind: "Bill" },
  { key: "200", value: 200, label: "₱200", kind: "Bill" },
  { key: "100", value: 100, label: "₱100", kind: "Bill" },
  { key: "50", value: 50, label: "₱50", kind: "Bill" },
  { key: "20", value: 20, label: "₱20", kind: "Bill / Coin" },
  { key: "10", value: 10, label: "₱10", kind: "Coin" },
  { key: "5", value: 5, label: "₱5", kind: "Coin" },
  { key: "1", value: 1, label: "₱1", kind: "Coin" },
  { key: "0.25", value: 0.25, label: "₱0.25", kind: "Coin" },
  { key: "0.10", value: 0.1, label: "₱0.10", kind: "Coin" },
  { key: "0.05", value: 0.05, label: "₱0.05", kind: "Coin" },
];

/* Grand total of a breakdown {denomKey: quantity}, in centavos then pesos so
   0.10 × 3 is exactly 0.30. */
const cashDenomTotal = (denoms) => CASH_DENOMINATIONS.reduce(
  (s, d) => s + Math.round(d.value * 100) * (parseInt((denoms || {})[d.key], 10) || 0), 0) / 100;

const cashCountStatus = (variance) => (Math.abs(variance) < 0.005 ? "BALANCED" : variance < 0 ? "SHORTAGE" : "OVERAGE");
const CASH_STATUS_BADGE = { BALANCED: "pcp-badge-green", SHORTAGE: "pcp-badge-red", OVERAGE: "pcp-badge-amber" };

/* "Now" in Philippine time, as date and HH:MM for the count's inputs. */
const manilaNowParts = () => {
  const d = new Date(Date.now() + 8 * 3600000).toISOString();
  return { date: d.slice(0, 10), time: d.slice(11, 16) };
};
const fmtCountTime = (hm) => {
  if (!hm) return "";
  const [h, m] = String(hm).split(":").map(Number);
  return `${((h + 11) % 12) + 1}:${String(m).padStart(2, "0")} ${h < 12 ? "AM" : "PM"}`;
};

function CashCountDenomTable({ denoms, onChange, readOnly }) {
  const total = cashDenomTotal(denoms);
  return (
    <table className="pcp-table" style={{ fontSize: 12.5 }}>
      <thead>
        <tr>
          <th>Cash Denomination</th>
          <th style={{ textAlign: "right", width: 130 }}>Quantity</th>
          <th style={{ textAlign: "right" }}>Total Amount</th>
        </tr>
      </thead>
      <tbody>
        {CASH_DENOMINATIONS.map((d) => {
          const qty = parseInt((denoms || {})[d.key], 10) || 0;
          return (
            <tr key={d.key}>
              <td><strong>{d.label}</strong> <span style={{ fontSize: 10.5, color: "var(--text-mut)" }}>{d.kind}</span></td>
              <td style={{ textAlign: "right" }}>
                {readOnly ? qty : (
                  <input type="number" min="0" step="1" inputMode="numeric" className="pcp-input"
                    style={{ width: 110, textAlign: "right", padding: "4px 8px" }}
                    value={(denoms || {})[d.key] ?? ""} placeholder="0"
                    onChange={(e) => {
                      const v = e.target.value.replace(/[^0-9]/g, "");
                      onChange({ ...denoms, [d.key]: v });
                    }} />
                )}
              </td>
              <td className="pcp-num" style={{ textAlign: "right", color: qty ? "inherit" : "var(--text-mut)" }}>
                {peso(Math.round(d.value * 100) * qty / 100)}
              </td>
            </tr>
          );
        })}
      </tbody>
      <tfoot>
        <tr style={{ fontWeight: 800 }}>
          <td colSpan={2}>GRAND TOTAL (Actual Cash on Hand)</td>
          <td className="pcp-num" style={{ textAlign: "right" }}>{pesoB(total)}</td>
        </tr>
      </tfoot>
    </table>
  );
}

function CashCountReconciliation({ system, actual }) {
  const variance = round2(actual - system);
  const status = cashCountStatus(variance);
  const color = status === "BALANCED" ? "#15803d" : status === "SHORTAGE" ? "var(--danger)" : "#b9790a";
  const box = { background: "var(--paper)", borderRadius: 8, padding: "10px 12px" };
  const lbl = { fontSize: 10.5, fontWeight: 700, textTransform: "uppercase", color: "var(--text-mut)" };
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(150px,1fr))", gap: 10 }}>
      <div style={box}><div style={lbl}>System PCF Balance</div><div style={{ fontSize: 17, fontWeight: 800 }}>{pesoB(system)}</div></div>
      <div style={box}><div style={lbl}>Actual Cash on Hand</div><div style={{ fontSize: 17, fontWeight: 800 }}>{pesoB(actual)}</div></div>
      <div style={box}><div style={lbl}>Cash Variance</div><div style={{ fontSize: 17, fontWeight: 800, color }}>{signedPeso(variance)}</div></div>
      <div style={{ ...box, borderLeft: `4px solid ${color}` }}>
        <div style={lbl}>Shortage / Overage</div>
        <div style={{ fontSize: 17, fontWeight: 800, color }}>{status}</div>
      </div>
    </div>
  );
}

function CashCountTab({ funds, disbursements, liquidations, reimbursements, replenishments, cashCounts, canSubmit, canMonitor, userEmail, userName, onSubmit }) {
  const me = (userEmail || "").trim().toLowerCase();
  const fundOptions = useMemo(() => (funds || []).filter((f) => (Number(f.beginningBalance) || 0) > 0 || f.custodian), [funds]);
  const [fundId, setFundId] = useState("");
  const fund = fundOptions.find((f) => (f.id || f.branchCode) === fundId) || (fundOptions.length === 1 ? fundOptions[0] : null);
  const now = manilaNowParts();
  const [date, setDate] = useState(now.date);
  const [time, setTime] = useState(now.time);
  const [denoms, setDenoms] = useState({});
  const [remarks, setRemarks] = useState("");
  const [confirming, setConfirming] = useState(false);
  const [viewing, setViewing] = useState(null);
  const [histFund, setHistFund] = useState("ALL");
  const [histStatus, setHistStatus] = useState("ALL");

  const position = useMemo(() => (fund ? pcfFundPosition(fund, disbursements, liquidations, reimbursements, replenishments) : null),
    [fund, disbursements, liquidations, reimbursements, replenishments]);
  const actual = cashDenomTotal(denoms);
  const anyQty = CASH_DENOMINATIONS.some((d) => (parseInt(denoms[d.key], 10) || 0) > 0);
  const variance = position ? round2(actual - position.coh) : 0;
  const status = cashCountStatus(variance);
  const needsRemarks = position && status !== "BALANCED";
  const valid = !!fund && !!date && !!time && anyQty && (!needsRemarks || remarks.trim());

  const reset = () => { const n = manilaNowParts(); setDate(n.date); setTime(n.time); setDenoms({}); setRemarks(""); };
  const submit = () => {
    const clean = {};
    CASH_DENOMINATIONS.forEach((d) => { const q = parseInt(denoms[d.key], 10) || 0; if (q) clean[d.key] = q; });
    onSubmit(fund, { date, time, denominations: clean, countedAmount: actual, expectedCoh: position.coh, remarks: remarks.trim() });
    setConfirming(false);
    reset();
  };

  /* History: a custodian sees only the counts they submitted; Accounting /
     Admin see every count in their scope. Newest first. */
  const history = useMemo(() => (cashCounts || [])
    .filter((c) => canMonitor || String(c.createdByEmail || "").toLowerCase() === me)
    .map((c) => ({ ...c, status: c.status || cashCountStatus(round2((c.countedAmount || 0) - (c.expectedCoh || 0))) }))
    .sort((a, b) => String(b.date + (b.time || "")).localeCompare(String(a.date + (a.time || ""))) || String(b.createdAt).localeCompare(String(a.createdAt))),
  [cashCounts, canMonitor, me]);
  const fundName = (code) => {
    const f = (funds || []).find((x) => plantOfBranch(x.branchCode) === plantOfBranch(code));
    return f ? (f.label || plantLabel(f.branchCode)) : plantLabel(code);
  };
  const histFunds = [...new Set(history.map((c) => plantOfBranch(c.branchCode)))];
  const shown = history.filter((c) => (histFund === "ALL" || plantOfBranch(c.branchCode) === histFund)
    && (histStatus === "ALL" || c.status === histStatus));

  const exportExcel = () => {
    const out = shown.map((c) => {
      const row = {
        "Count Date": c.date, "Count Time": fmtCountTime(c.time), "Fund / Plant": fundName(c.branchCode),
        "Submitted By": c.countedBy || c.createdBy || "", "Account": c.createdByEmail || "",
        "Submitted At": fmtApprovalStamp(c.createdAt),
        "System PCF Balance": c.expectedCoh, "Actual Cash on Hand": c.countedAmount,
        "Variance": round2((c.countedAmount || 0) - (c.expectedCoh || 0)), "Result": c.status, "Remarks": c.remarks || "",
      };
      CASH_DENOMINATIONS.forEach((d) => { row[`${d.label} qty`] = (c.denominations || {})[d.key] || 0; });
      return row;
    });
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(out), "Cash Counts");
    downloadWorkbook(wb, `Cash_Counts_${todayISO()}.xlsx`);
  };

  const mut = { fontSize: 10.5, color: "var(--text-mut)" };
  return (
    <div>
      <TopBar title="Cash Count"
        sub={canSubmit ? "Count the cash in your petty cash fund by denomination and reconcile it with the system balance"
          : "All custodians' cash counts and reconciliation results (view only)"}
        right={<button className="pcp-btn pcp-btn-primary" onClick={exportExcel} disabled={!shown.length}><FileSpreadsheet size={14} /> Export to Excel</button>} />
      <div className="pcp-content">
        {canSubmit && (
          <div className="pcp-card pcp-card-pad" style={{ marginBottom: 14 }}>
            <div className="pcp-section-title" style={{ marginBottom: 10 }}><Banknote size={15} /> New Cash Count</div>
            <div className="pcp-field-row">
              <div className="pcp-field pcp-req">
                <label>Fund / Plant</label>
                {fundOptions.length === 1 ? (
                  <input className="pcp-input" readOnly value={`${fundOptions[0].label || plantLabel(fundOptions[0].branchCode)} — ${fundOptions[0].custodian || ""}`} />
                ) : (
                  <select className="pcp-input" value={fundId} onChange={(e) => setFundId(e.target.value)}>
                    <option value="">— Select fund —</option>
                    {fundOptions.map((f) => <option key={f.id || f.branchCode} value={f.id || f.branchCode}>{f.label || plantLabel(f.branchCode)} — {f.custodian || ""}</option>)}
                  </select>
                )}
              </div>
              <div className="pcp-field pcp-req">
                <label>Count Date</label>
                <input type="date" className="pcp-input" value={date} max={now.date} onChange={(e) => setDate(e.target.value)} />
              </div>
              <div className="pcp-field pcp-req">
                <label>Count Time</label>
                <input type="time" className="pcp-input" value={time} onChange={(e) => setTime(e.target.value)} />
              </div>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "minmax(320px,1.1fr) minmax(280px,1fr)", gap: 16, alignItems: "start" }}>
              <div className="pcp-card" style={{ boxShadow: "none", border: "1px solid var(--line)" }}>
                <CashCountDenomTable denoms={denoms} onChange={setDenoms} />
              </div>
              <div>
                <div className="pcp-section-title" style={{ marginBottom: 8 }}><ShieldCheck size={15} /> Cash Reconciliation</div>
                {position ? <CashCountReconciliation system={position.coh} actual={actual} />
                  : <div className="pcp-hint">Select the fund to see its system balance.</div>}
                <div className="pcp-field" style={{ marginTop: 12 }}>
                  <label>Remarks{needsRemarks ? " (required — explain the " + status.toLowerCase() + ")" : ""}</label>
                  <textarea className="pcp-input" rows={3} value={remarks} onChange={(e) => setRemarks(e.target.value)}
                    placeholder="Explain any shortage or overage, e.g. unreturned change, receipts not yet liquidated" />
                </div>
                <div className="pcp-hint" style={{ fontSize: 11.5, marginBottom: 10 }}>
                  Submitting records this count only. It does not change the PCF ledger or the fund balance, and it cannot be edited or deleted afterwards.
                </div>
                <div style={{ display: "flex", gap: 8, justifyContent: "flex-end" }}>
                  <button className="pcp-btn" onClick={reset}>Clear</button>
                  <button className="pcp-btn pcp-btn-primary" disabled={!valid} onClick={() => setConfirming(true)}>
                    <Check size={13} /> Submit Cash Count
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        <div className="pcp-card" style={{ marginBottom: 14 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "14px 18px 6px", flexWrap: "wrap" }}>
            <div className="pcp-section-title" style={{ margin: 0 }}><History size={15} /> {canMonitor ? "Cash Count History — all custodians" : "My Cash Count History"}</div>
            <div style={{ flex: 1 }} />
            {histFunds.length > 1 && (
              <select className="pcp-input" style={{ width: "auto" }} value={histFund} onChange={(e) => setHistFund(e.target.value)}>
                <option value="ALL">All funds</option>
                {histFunds.map((p) => <option key={p} value={p}>{fundName(p)}</option>)}
              </select>
            )}
            <select className="pcp-input" style={{ width: "auto" }} value={histStatus} onChange={(e) => setHistStatus(e.target.value)}>
              <option value="ALL">All results</option>
              <option value="BALANCED">Balanced</option>
              <option value="SHORTAGE">Shortage</option>
              <option value="OVERAGE">Overage</option>
            </select>
          </div>
          <StickyHScroll>
            <table className="pcp-table">
              <thead>
                <tr>
                  <th>Count Date / Time</th><th>Fund / Plant</th><th>Submitted By</th>
                  <th style={{ textAlign: "right" }}>System PCF Balance</th>
                  <th style={{ textAlign: "right" }}>Actual Cash on Hand</th>
                  <th style={{ textAlign: "right" }}>Variance</th>
                  <th>Result</th><th>Remarks</th><th></th>
                </tr>
              </thead>
              <tbody>
                {shown.length ? shown.map((c) => {
                  const v = round2((c.countedAmount || 0) - (c.expectedCoh || 0));
                  return (
                    <tr key={c.id}>
                      <td style={{ whiteSpace: "nowrap" }}><strong>{fmtDate(c.date)}</strong><div style={mut}>{fmtCountTime(c.time)}</div></td>
                      <td>{fundName(c.branchCode)}</td>
                      <td style={{ fontSize: 12 }}>
                        {c.countedBy || c.createdBy || "—"}
                        <div style={mut}>{c.createdByEmail || ""}</div>
                        <div style={mut}>Submitted {fmtApprovalStamp(c.createdAt)}</div>
                      </td>
                      <td className="pcp-num" style={{ textAlign: "right" }}>{peso(c.expectedCoh || 0)}</td>
                      <td className="pcp-num" style={{ textAlign: "right", fontWeight: 700 }}>{peso(c.countedAmount || 0)}</td>
                      <td className="pcp-num" style={{ textAlign: "right", fontWeight: 700, color: varianceColor(v) }}>{signedPeso(v)}</td>
                      <td><span className={"pcp-badge " + CASH_STATUS_BADGE[c.status]}>{c.status}</span></td>
                      <td style={{ fontSize: 12, maxWidth: 260 }}>{c.remarks || "—"}</td>
                      <td>
                        {c.denominations && (
                          <button className="pcp-btn pcp-btn-sm" onClick={() => setViewing(c)}><Eye size={12} /> Breakdown</button>
                        )}
                      </td>
                    </tr>
                  );
                }) : <tr><td colSpan={9} className="pcp-empty">No cash counts yet</td></tr>}
              </tbody>
            </table>
          </StickyHScroll>
        </div>
      </div>

      {confirming && (
        <div className="pcp-modal-backdrop" onClick={() => setConfirming(false)}>
          <div className="pcp-modal" style={{ maxWidth: 520 }} onClick={(e) => e.stopPropagation()}>
            <div className="pcp-modal-head">
              <h3>Submit Cash Count — {fund.label || plantLabel(fund.branchCode)}</h3>
              <button className="pcp-btn pcp-btn-ghost pcp-btn-sm" onClick={() => setConfirming(false)}><X size={15} /></button>
            </div>
            <div className="pcp-modal-body">
              <div style={{ fontSize: 12.5, marginBottom: 10 }}>{fmtDate(date)} · {fmtCountTime(time)} · {userName || userEmail}</div>
              <CashCountReconciliation system={position.coh} actual={actual} />
              <div className="pcp-hint" style={{ fontSize: 12, marginTop: 12 }}>
                Once submitted, this count cannot be edited or deleted. It does not change the PCF ledger or the fund balance.
              </div>
            </div>
            <div className="pcp-modal-foot">
              <button className="pcp-btn" onClick={() => setConfirming(false)}>Back</button>
              <button className="pcp-btn pcp-btn-primary" onClick={submit}><Check size={13} /> Submit</button>
            </div>
          </div>
        </div>
      )}

      {viewing && (
        <div className="pcp-modal-backdrop" onClick={() => setViewing(null)}>
          <div className="pcp-modal" style={{ maxWidth: 560 }} onClick={(e) => e.stopPropagation()}>
            <div className="pcp-modal-head">
              <h3>Cash Count — {fundName(viewing.branchCode)} · {fmtDate(viewing.date)} {fmtCountTime(viewing.time)}</h3>
              <button className="pcp-btn pcp-btn-ghost pcp-btn-sm" onClick={() => setViewing(null)}><X size={15} /></button>
            </div>
            <div className="pcp-modal-body">
              <div style={{ fontSize: 12, color: "var(--text-mut)", marginBottom: 10 }}>
                Submitted by {viewing.countedBy || viewing.createdBy} ({viewing.createdByEmail || "—"}) · {fmtApprovalStamp(viewing.createdAt)}
              </div>
              <CashCountDenomTable denoms={viewing.denominations} readOnly />
              <div style={{ marginTop: 12 }}><CashCountReconciliation system={viewing.expectedCoh || 0} actual={viewing.countedAmount || 0} /></div>
              {viewing.remarks && <div style={{ fontSize: 12.5, marginTop: 10 }}><b>Remarks:</b> {viewing.remarks}</div>}
            </div>
            <div className="pcp-modal-foot">
              <button className="pcp-btn" onClick={() => setViewing(null)}>Close</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
