/* =========================== PCF ANALYSIS ===========================
   Cash position of every petty cash fund (owner's request, Dec 2026):

     Fund Amount − For Liquidation − Liquidation in Process = Cash on Hand

   per fund (one per plant, which also gives the per-custodian view) and in
   total, with Cash on Hand as a % of the fund. A fund under 25% is flagged
   for replenishment. Each fund also shows its last cash count: the date, the
   cash counted, what the portal expected at that moment and the variance.

   Definitions (all per plant FAMILY, so sub-branches roll up to their fund):
     For Liquidation — cash still in employees' hands: every live voucher whose
       liquidation has not been submitted (none yet, draft, returned to the
       requestor, rejected), plus the unspent part of a submitted liquidation
       whose difference has not been settled yet.
     Liquidation in Process — cash already spent and accounted for, not yet
       replenished: submitted liquidations' expense lines, plus reimbursements
       from custodian approval onward, less every COMPLETED replenishment.
       Netting against completed replenishments (not item by item) keeps it in
       step with the dashboard's Available Balance and handles old
       replenishments that were never linked to their items.
     Cash on Hand — what is left; it should equal the cash in the box.

   Cash counts are their own records (collection "cashCounts"), one per count,
   never edited: the expected Cash on Hand is frozen when the count is saved,
   so the variance stays what it was on the day.
--------------------------------------------------------------------------- */

const PCF_COH_FLAG_PCT = 0.25;

/* Reimbursement statuses where the cash has not left the fund yet. */
const PCF_REIMB_NOT_PAID = () => [
  REIMB_STATUS.DRAFT, REIMB_STATUS.RETURNED, REIMB_STATUS.FOR_SUBMISSION, REIMB_STATUS.REJECTED,
  ...REIMB_CUSTODIAN_REVIEW_STATUSES,
];

/* One fund's cash position. Pure: reads the records, writes nothing. */
function pcfFundPosition(fund, disbursements, liquidations, reimbursements, replenishments) {
  const plant = plantOfBranch(fund.branchCode);
  const inFund = (code) => plantOfBranch(code) === plant;
  let forLiq = 0, forLiqCount = 0, liqSpent = 0, reimbPaid = 0;

  (disbursements || []).forEach((d) => {
    if (isVoucherCancelled(d) || !inFund(d.branchCode)) return;
    const amount = Number(d.amount) || 0;
    const liq = liquidationFor(d.id, liquidations || []);
    const rv = liqReview(liq);
    const submitted = !!liq && ((liq.submissionStatus || "Draft") === "Submitted" || rv.final || rv.legacy);
    if (!submitted) { forLiq += amount; forLiqCount++; return; }
    const spent = liquidatedTotal(liq);
    liqSpent += spent;
    /* Change the employee still holds until it is returned / settled. */
    if (spent < amount && !settlementStateFor(d, liq).settled) { forLiq += amount - spent; forLiqCount++; }
  });

  const notPaid = PCF_REIMB_NOT_PAID();
  (reimbursements || []).forEach((r) => {
    if (!inFund(r.branchCode) || notPaid.includes(r.status)) return;
    reimbPaid += reimbTotal(r);
  });

  const replenished = (replenishments || [])
    .filter((r) => r.status === "Completed" && inFund(r.branchCode))
    .reduce((s, r) => s + (Number(r.amount) || 0), 0);

  const fundAmount = Number(fund.beginningBalance) || 0;
  const inProcess = Math.max(0, round2(liqSpent + reimbPaid - replenished));
  forLiq = round2(forLiq);
  const coh = round2(fundAmount - forLiq - inProcess);
  const pct = fundAmount > 0 ? coh / fundAmount : 0;
  return {
    fundAmount, forLiq, forLiqCount, inProcess, coh, pct,
    liqSpent: round2(liqSpent), reimbPaid: round2(reimbPaid), replenished: round2(replenished),
    flagged: fundAmount > 0 && pct < PCF_COH_FLAG_PCT,
  };
}

/* The latest cash count of a fund (by count date, then when it was saved). */
function lastCashCount(cashCounts, fund) {
  const plant = plantOfBranch(fund.branchCode);
  return (cashCounts || [])
    .filter((c) => plantOfBranch(c.branchCode) === plant)
    .sort((a, b) => String(b.date).localeCompare(String(a.date)) || String(b.createdAt).localeCompare(String(a.createdAt)))[0] || null;
}

const pctText = (p) => (Math.round(p * 1000) / 10).toFixed(1) + "%";
const varianceColor = (v) => (Math.abs(v) < 0.005 ? "#15803d" : "var(--danger)");
const signedPeso = (v) => (v > 0 ? "+" : v < 0 ? "−" : "") + peso(Math.abs(v));

function CashCountModal({ fund, position, onClose, onSave }) {
  const [date, setDate] = useState(todayISO());
  const [amount, setAmount] = useState("");
  const [countedBy, setCountedBy] = useState("");
  const [remarks, setRemarks] = useState("");
  const counted = Number(amount);
  const valid = !!date && amount !== "" && counted >= 0 && countedBy.trim();
  const variance = round2((Number(amount) || 0) - position.coh);
  return (
    <div className="pcp-modal-backdrop" onClick={onClose}>
      <div className="pcp-modal" style={{ maxWidth: 480 }} onClick={(e) => e.stopPropagation()}>
        <div className="pcp-modal-head">
          <h3>Record Cash Count — {fund.label || plantLabel(fund.branchCode)}</h3>
          <button className="pcp-btn pcp-btn-ghost pcp-btn-sm" onClick={onClose}><X size={15} /></button>
        </div>
        <div className="pcp-modal-body">
          <div style={{ background: "var(--paper)", borderRadius: 8, padding: 12, marginBottom: 14, fontSize: 12.5 }}>
            <div>Custodian: <strong>{fund.custodian || "—"}</strong></div>
            <div style={{ color: "var(--text-mut)", marginTop: 3 }}>Expected Cash on Hand now: <strong>{peso(position.coh)}</strong></div>
          </div>
          <div className="pcp-field-row">
            <div className="pcp-field pcp-req">
              <label>Count Date</label>
              <input type="date" className="pcp-input" value={date} max={todayISO()} onChange={(e) => setDate(e.target.value)} />
            </div>
            <div className="pcp-field pcp-req">
              <label>Cash Counted (₱)</label>
              <input type="number" min="0" step="0.01" className="pcp-input" autoFocus value={amount} onChange={(e) => setAmount(e.target.value)} placeholder="0.00" />
            </div>
          </div>
          <div className="pcp-field pcp-req">
            <label>Counted By</label>
            <input className="pcp-input" value={countedBy} onChange={(e) => setCountedBy(e.target.value)} placeholder="Name of the person who counted" />
          </div>
          <div className="pcp-field">
            <label>Remarks</label>
            <input className="pcp-input" value={remarks} onChange={(e) => setRemarks(e.target.value)} placeholder="Optional — e.g. witnessed by, reason for variance" />
          </div>
          {amount !== "" && (
            <div style={{ fontSize: 12.5, marginTop: 4 }}>
              Variance: <strong style={{ color: varianceColor(variance) }}>{signedPeso(variance)}</strong>
              <span style={{ color: "var(--text-mut)" }}> (cash counted − expected Cash on Hand)</span>
            </div>
          )}
          <div className="pcp-hint" style={{ fontSize: 12, marginTop: 8 }}>
            The expected Cash on Hand is saved with the count, so its variance stays as of today. A saved count cannot be edited; record a new one instead.
          </div>
        </div>
        <div className="pcp-modal-foot">
          <button className="pcp-btn" onClick={onClose}>Cancel</button>
          <button className="pcp-btn pcp-btn-primary" disabled={!valid}
            onClick={() => onSave({ date, countedAmount: round2(counted), countedBy: countedBy.trim(), remarks: remarks.trim(), expectedCoh: position.coh })}>
            <Check size={13} /> Save Count
          </button>
        </div>
      </div>
    </div>
  );
}

function PcfAnalysisTab({ funds, disbursements, liquidations, reimbursements, replenishments, cashCounts, canRecordCount, onRecordCount }) {
  const [counting, setCounting] = useState(null);

  const rows = useMemo(() => (funds || [])
    .filter((f) => (Number(f.beginningBalance) || 0) > 0 || f.custodian)
    .map((f) => ({ fund: f, pos: pcfFundPosition(f, disbursements, liquidations, reimbursements, replenishments), count: lastCashCount(cashCounts, f) }))
    .sort((a, b) => a.pos.pct - b.pos.pct),
  [funds, disbursements, liquidations, reimbursements, replenishments, cashCounts]);

  const total = rows.reduce((t, r) => ({
    fundAmount: t.fundAmount + r.pos.fundAmount, forLiq: t.forLiq + r.pos.forLiq,
    inProcess: t.inProcess + r.pos.inProcess, coh: t.coh + r.pos.coh,
  }), { fundAmount: 0, forLiq: 0, inProcess: 0, coh: 0 });
  const totalPct = total.fundAmount > 0 ? total.coh / total.fundAmount : 0;
  const flagged = rows.filter((r) => r.pos.flagged);

  /* Per custodian: one custodian may hold several funds (e.g. Disney and RG). */
  const byCustodian = useMemo(() => {
    const m = new Map();
    rows.forEach((r) => {
      const name = String(r.fund.custodian || "—").trim();
      const cur = m.get(name) || { name, funds: [], fundAmount: 0, forLiq: 0, inProcess: 0, coh: 0 };
      cur.funds.push(r.fund.label || plantLabel(r.fund.branchCode));
      cur.fundAmount += r.pos.fundAmount; cur.forLiq += r.pos.forLiq; cur.inProcess += r.pos.inProcess; cur.coh += r.pos.coh;
      m.set(name, cur);
    });
    return [...m.values()].map((c) => ({ ...c, pct: c.fundAmount > 0 ? c.coh / c.fundAmount : 0 }))
      .sort((a, b) => a.pct - b.pct);
  }, [rows]);

  const exportExcel = () => {
    const out = rows.map((r) => ({
      "Fund / Plant": r.fund.label || plantLabel(r.fund.branchCode),
      "Custodian": r.fund.custodian || "",
      "Fund Amount": r.pos.fundAmount,
      "For Liquidation": r.pos.forLiq,
      "Liquidation in Process": r.pos.inProcess,
      "Cash on Hand": r.pos.coh,
      "COH %": Math.round(r.pos.pct * 1000) / 10,
      "For Replenishment (COH < 25%)": r.pos.flagged ? "YES" : "",
      "Last Cash Count Date": r.count ? r.count.date : "",
      "Cash Counted": r.count ? r.count.countedAmount : "",
      "Expected at Count": r.count ? r.count.expectedCoh : "",
      "Variance": r.count ? round2(r.count.countedAmount - r.count.expectedCoh) : "",
      "Counted By": r.count ? r.count.countedBy : "",
    }));
    out.push({
      "Fund / Plant": "TOTAL", "Fund Amount": round2(total.fundAmount), "For Liquidation": round2(total.forLiq),
      "Liquidation in Process": round2(total.inProcess), "Cash on Hand": round2(total.coh), "COH %": Math.round(totalPct * 1000) / 10,
    });
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(out), "PCF Analysis");
    downloadWorkbook(wb, `PCF_Analysis_${todayISO()}.xlsx`);
  };

  const mut = { fontSize: 10.5, color: "var(--text-mut)" };
  const cohCell = (coh, pct, flag) => (
    <td className="pcp-num" style={{ textAlign: "right" }}>
      <div style={{ fontWeight: 800, color: flag ? "var(--danger)" : "inherit" }}>{pesoB(coh)}</div>
    </td>
  );
  const pctCell = (pct, flag) => (
    <td style={{ textAlign: "right", whiteSpace: "nowrap" }}>
      <span className={"pcp-badge " + (flag ? "pcp-badge-red" : pct < 0.5 ? "pcp-badge-amber" : "pcp-badge-green")}>{pctText(pct)}</span>
    </td>
  );

  return (
    <div>
      <TopBar title="PCF Analysis"
        sub="Cash position of every petty cash fund: Fund Amount − For Liquidation − Liquidation in Process = Cash on Hand"
        right={<button className="pcp-btn pcp-btn-primary" onClick={exportExcel} disabled={!rows.length}><FileSpreadsheet size={14} /> Export to Excel</button>} />
      <div className="pcp-content">
        <div className="pcp-kpi-grid" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(180px,1fr))", gap: 12, marginBottom: 14 }}>
          <KpiCard label="Fund Amount" value={pesoB(total.fundAmount)} icon={Landmark} tint="#2054a3" foot={`${rows.length} fund(s)`} />
          <KpiCard label="For Liquidation" value={pesoB(total.forLiq)} icon={Banknote} tint="#b9790a" foot="Cash still with employees" />
          <KpiCard label="Liquidation in Process" value={pesoB(total.inProcess)} icon={Clock} tint="#6a4fb8" foot="Spent, not yet replenished" />
          <KpiCard label="Cash on Hand" value={pesoB(total.coh)} icon={Wallet} tint={totalPct < PCF_COH_FLAG_PCT ? "#b42318" : "#15803d"} foot={`${pctText(totalPct)} of the funds`} />
          <KpiCard label="For Replenishment" value={flagged.length} icon={AlertTriangle} tint={flagged.length ? "#b42318" : "#15803d"} foot="Funds with COH below 25%" />
        </div>

        {flagged.length > 0 && (
          <div className="pcp-card pcp-card-pad" style={{ marginBottom: 14, borderLeft: "4px solid var(--danger)" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, fontWeight: 700, color: "var(--danger)" }}>
              <AlertTriangle size={16} /> For replenishment — Cash on Hand below 25% of the fund
            </div>
            <div style={{ fontSize: 12.5, marginTop: 6 }}>
              {flagged.map((r) => `${r.fund.label || plantLabel(r.fund.branchCode)} (${r.fund.custodian || "—"}) · ${peso(r.pos.coh)} · ${pctText(r.pos.pct)}`).join("   |   ")}
            </div>
          </div>
        )}

        <div className="pcp-card" style={{ marginBottom: 14 }}>
          <div className="pcp-section-title" style={{ padding: "14px 18px 0" }}><Landmark size={15} /> Per Fund</div>
          <StickyHScroll>
            <table className="pcp-table">
              <thead>
                <tr>
                  <th>Fund / Plant</th><th>Custodian</th>
                  <th style={{ textAlign: "right" }}>Fund Amount</th>
                  <th style={{ textAlign: "right" }}>For Liquidation</th>
                  <th style={{ textAlign: "right" }}>Liquidation in Process</th>
                  <th style={{ textAlign: "right" }}>Cash on Hand</th>
                  <th style={{ textAlign: "right" }}>COH %</th>
                  <th>Last Cash Count</th>
                  <th style={{ textAlign: "right" }}>Variance</th>
                  {canRecordCount && <th></th>}
                </tr>
              </thead>
              <tbody>
                {rows.length ? rows.map((r) => {
                  const v = r.count ? round2(r.count.countedAmount - r.count.expectedCoh) : null;
                  return (
                    <tr key={r.fund.id || r.fund.branchCode}>
                      <td>
                        <strong>{r.fund.label || plantLabel(r.fund.branchCode)}</strong>
                        {r.pos.flagged && <div><span className="pcp-badge pcp-badge-red" style={{ whiteSpace: "nowrap" }}>For Replenishment</span></div>}
                      </td>
                      <td style={{ fontSize: 12 }}>{r.fund.custodian || "—"}</td>
                      <td className="pcp-num" style={{ textAlign: "right" }}>{pesoB(r.pos.fundAmount)}</td>
                      <td className="pcp-num" style={{ textAlign: "right" }}>
                        {pesoB(r.pos.forLiq)}
                        <div style={mut}>{r.pos.forLiqCount} advance(s)</div>
                      </td>
                      <td className="pcp-num" style={{ textAlign: "right" }}
                        title={`Liquidations ${peso(r.pos.liqSpent)} + reimbursements ${peso(r.pos.reimbPaid)} − completed replenishments ${peso(r.pos.replenished)}`}>
                        {pesoB(r.pos.inProcess)}
                      </td>
                      {cohCell(r.pos.coh, r.pos.pct, r.pos.flagged)}
                      {pctCell(r.pos.pct, r.pos.flagged)}
                      <td style={{ whiteSpace: "nowrap" }}>
                        {r.count ? (
                          <>
                            <div style={{ fontWeight: 700 }}>{fmtDate(r.count.date)}</div>
                            <div style={mut}>{peso(r.count.countedAmount)} counted · {r.count.countedBy}</div>
                            <div style={mut}>{acctDaysSince(r.count.date + " 00:00")} day(s) ago</div>
                          </>
                        ) : <span style={{ color: "var(--text-mut)" }}>No count recorded</span>}
                      </td>
                      <td className="pcp-num" style={{ textAlign: "right" }}>
                        {v == null ? "—" : (
                          <>
                            <div style={{ fontWeight: 700, color: varianceColor(v) }}>{signedPeso(v)}</div>
                            <div style={mut}>vs {peso(r.count.expectedCoh)} expected</div>
                          </>
                        )}
                      </td>
                      {canRecordCount && (
                        <td>
                          <button className="pcp-btn pcp-btn-sm" onClick={() => setCounting(r)} title="Record a cash count for this fund">
                            <Plus size={12} /> Cash Count
                          </button>
                        </td>
                      )}
                    </tr>
                  );
                }) : <tr><td colSpan={canRecordCount ? 10 : 9} className="pcp-empty">No funds to show</td></tr>}
              </tbody>
              {rows.length > 0 && (
                <tfoot>
                  <tr style={{ fontWeight: 800 }}>
                    <td colSpan={2}>TOTAL</td>
                    <td className="pcp-num" style={{ textAlign: "right" }}>{pesoB(total.fundAmount)}</td>
                    <td className="pcp-num" style={{ textAlign: "right" }}>{pesoB(total.forLiq)}</td>
                    <td className="pcp-num" style={{ textAlign: "right" }}>{pesoB(total.inProcess)}</td>
                    {cohCell(total.coh, totalPct, totalPct < PCF_COH_FLAG_PCT)}
                    {pctCell(totalPct, totalPct < PCF_COH_FLAG_PCT)}
                    <td colSpan={canRecordCount ? 3 : 2}></td>
                  </tr>
                </tfoot>
              )}
            </table>
          </StickyHScroll>
        </div>

        <div className="pcp-card" style={{ marginBottom: 14 }}>
          <div className="pcp-section-title" style={{ padding: "14px 18px 0" }}><Users size={15} /> Per Custodian</div>
          <StickyHScroll>
            <table className="pcp-table">
              <thead>
                <tr>
                  <th>Custodian</th><th>Fund(s)</th>
                  <th style={{ textAlign: "right" }}>Fund Amount</th>
                  <th style={{ textAlign: "right" }}>For Liquidation</th>
                  <th style={{ textAlign: "right" }}>Liquidation in Process</th>
                  <th style={{ textAlign: "right" }}>Cash on Hand</th>
                  <th style={{ textAlign: "right" }}>COH %</th>
                </tr>
              </thead>
              <tbody>
                {byCustodian.map((c) => {
                  const flag = c.fundAmount > 0 && c.pct < PCF_COH_FLAG_PCT;
                  return (
                    <tr key={c.name}>
                      <td><strong>{c.name}</strong></td>
                      <td style={{ fontSize: 12 }}>{c.funds.join(", ")}</td>
                      <td className="pcp-num" style={{ textAlign: "right" }}>{pesoB(c.fundAmount)}</td>
                      <td className="pcp-num" style={{ textAlign: "right" }}>{pesoB(c.forLiq)}</td>
                      <td className="pcp-num" style={{ textAlign: "right" }}>{pesoB(c.inProcess)}</td>
                      {cohCell(c.coh, c.pct, flag)}
                      {pctCell(c.pct, flag)}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </StickyHScroll>
        </div>

        <div className="pcp-hint" style={{ fontSize: 11.5, lineHeight: 1.5 }}>
          <b>For Liquidation</b> — cash released on vouchers whose liquidation has not been submitted, plus unreturned change on submitted ones.{" "}
          <b>Liquidation in Process</b> — submitted liquidations and custodian-approved reimbursements, less completed replenishments.{" "}
          <b>Cash on Hand</b> — Fund Amount − For Liquidation − Liquidation in Process; it should match the cash counted.
        </div>
      </div>

      {counting && (
        <CashCountModal fund={counting.fund} position={counting.pos} onClose={() => setCounting(null)}
          onSave={(c) => { onRecordCount(counting.fund, c); setCounting(null); }} />
      )}
    </div>
  );
}
