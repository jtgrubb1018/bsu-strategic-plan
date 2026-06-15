import { useState, useEffect, useRef } from "react";

const TACTICS = {
  "SP 1 — Grow Enrollment": [
    "1.1 — Coaches & alumni as recruitment ambassadors",
    "1.1 — Coaches as external recruiting partners",
    "1.1 — Hire/train additional recruiters (local & international)",
    "1.1 — Staff training on outreach, engagement, CRM",
    "1.1 — Multimedia recruitment campaigns",
    "1.2 — Dual enrollment / high school partnerships (Level Up WV)",
    "1.2 — K–12 counselor workshops & CE credits",
    "1.2 — International agency partnerships & visa support",
    "1.2 — K–12 pipeline programs (Junior Nurses model)",
    "1.2 — BSU Ambassadors program at WV high schools",
    "1.2 — Strengthen K–12 & community partner relationships",
    "1.3 — Market flexible offerings; employer/workforce partnerships",
    "1.3 — Online/hybrid programs; micro-credentials for non-traditional learners",
    "1.3 — Re-admissions outreach with tailored pathways",
    "1.3 — Articulation agreements with community colleges",
    "1.4 — CRM implementation — track, automate, customize messaging",
    "1.4 — Financial aid communication for prospects",
    "1.4 — Hire VP of Admissions",
    "1.4 — Virtual tours, testimonial videos, digital campaigns",
  ],
  "SP 2 — Strengthen Student Retention & Success": [
    "2 — Regular assessment of enrollment trends & barriers",
    "2 — Attendance policy analysis & impact on success",
    "2 — Scholarship eligibility education (students, staff, coaches)",
    "2.1 — Increase advisor touchpoints; identify issues early",
    "2.1 — Early alert system with proactive tutoring (D/F at midterms)",
    "2.1 — One-Stop Shop (Advising, Registration, FA, Student Accounts)",
    "2.1 — Orientation & peer mentoring program",
    "2.2 — Comprehensive needs assessment — barriers to completion",
    "2.3 — Student orgs, cultural events, housing/dining/mental health",
    "2.4 — Athlete transfer portal counseling & retention",
  ],
  "SP 3 — Enhance the Student Experience": [
    "3 — CRM for current student communications",
    "3 — Faculty achievement spotlights (profiles, videos, Q&As)",
    "3.1 — Expand clubs, Greek life, leadership; Engagement Fairs",
    "3.2 — Micro-credentials, GIS, internships, 3-yr bachelor's pilot",
    "3.2 — CE credits, workforce-aligned programs",
    "3.3 — Alumni mentor program",
    "3.3 — Business partnerships, internships, job-readiness workshops",
    "3.3 — Expand internship & career services",
    "3.4 — Lifecycle communication — inquiry through graduation",
    "3.4 — CRM for current student tailored communications",
    "3.4 — Process audit & online self-service tools",
  ],
  "SP 4 — Ensure Financial Sustainability": [
    "4 — FA staff training; student/prospect FA education",
    "4 — Emergency Operations & Disaster Recovery plans",
    "4 — EOP training, simulations, cross-dept coordination",
    "4 — Campus development master plan (facilities)",
    "4 — Facilities audit; phased timelines; P3/donor/grant pursuit",
    "4.2 — Legislator & community relations; advocacy forums",
    "4.2 — Graduate outcomes web section (employment, salaries)",
    "4.2 — Corporate sponsorships, internships, event collaborations",
    "4.2 — Pledge/donation fulfillment tracking (AR-style report)",
    "4.2 — Annual giving, capital campaigns, donor recognition",
    "4.3 — Federal/state grants & industry partnerships",
    "4.4 — Reserve fund — contribution/withdrawal policies",
    "4.4 — Multi-year financial plan & health assessments",
  ],
  "SP 5 — Advance Academic Excellence": [
    "5 — Faculty PD; classroom dynamics; disciplinary protocols",
    "5 — Four-year master schedule; demand forecasting",
    "5 — Data-driven learning outcomes assessment; standardized rubrics",
    "5 — OER adoption; repository; faculty development",
    "5 — Teaching & Learning Lab/Center",
    "5.2 — Industry/alumni advisory boards; curriculum mapping",
    "5.2 — Faculty PD workshops, mentorship, conference support",
    "5.4 — Accreditation task force; internal audits/mock reviews",
  ],
  "SP 6 — Invest in Faculty & Staff Development": [
    "6.1 — Promote staff development for talent attraction/retention",
    "6.1 — Organizational agility; trend integration into policy",
    "6.2 — Workshops, certifications, mentorship, ed-tech training",
    "6.3 — Faculty/staff publications, presentations, collaboration",
    "6.4 — Emerging leader development; coaching & rotational assignments",
  ],
  "SP 7 — Elevate Athletics": [
    "7 — Sport-specific benchmarks; recruit/retain top coaches; CIAA presence",
    "7.1 — Eligibility Committee; early-grade reporting; GPA targets; athlete retention",
    "7.2 — Fundraising growth ($500k–$750k/yr); NIL fund; game-day experience",
    "7.3 — Unified branding; digital campaigns; media partnerships",
    "7.3 — Alumni Association; pre-season events; youth clinics",
  ],
};

const STATUS_OPTIONS = [
  { value: "not_started", label: "Not Started", color: "#E5E7EB", text: "#374151" },
  { value: "in_progress", label: "In Progress", color: "#DBEAFE", text: "#1D4ED8" },
  { value: "completed",   label: "Completed",   color: "#D1FAE5", text: "#065F46" },
  { value: "at_risk",     label: "At Risk",      color: "#FEE2E2", text: "#991B1B" },
  { value: "na",          label: "N/A",          color: "#F3F4F6", text: "#9CA3AF" },
];

const PROMPTS = [
  "What has actually been done — any concrete actions, decisions, or hires?",
  "Is there documentation we can point to? (plan, contract, data, email, meeting notes)",
  "What is the next milestone and when?",
  "Any blockers — resources, personnel, or dependencies?",
  "Who else should own part of this tactic?",
];

const TIMER_SEGMENTS = [
  { label: "Opening & Context",  minutes: 5,  color: "#1F3864" },
  { label: "Tactic Review",      minutes: 40, color: "#2E5FA3" },
  { label: "26–27 Planning",     minutes: 10, color: "#C9A84C" },
  { label: "Annual SIP Intro",   minutes: 5,  color: "#065F46" },
];

export default function App() {
  const [unit, setUnit]               = useState("");
  const [date, setDate]               = useState(new Date().toLocaleDateString("en-US", { month:"long", day:"numeric", year:"numeric" }));
  const [attendees, setAttendees]     = useState("");
  const [activeTab, setActiveTab]     = useState("timer");
  const [statuses, setStatuses]       = useState({});
  const [notes, setNotes]             = useState({});
  const [unitNotes, setUnitNotes]     = useState("");
  const [planningNotes, setPlanningNotes] = useState("");
  const [sipNotes, setSipNotes]       = useState("");
  const [secondsLeft, setSecondsLeft] = useState(60 * 60);
  const [running, setRunning]         = useState(false);
  const [segIdx, setSegIdx]           = useState(0);
  const [segSeconds, setSegSeconds]   = useState(TIMER_SEGMENTS[0].minutes * 60);
  const [showPrompts, setShowPrompts] = useState(null);
  const [filterSP, setFilterSP]       = useState("all");
  const [checklist, setChecklist]     = useState({});
  const intervalRef = useRef(null);

  useEffect(() => {
    if (running) {
      intervalRef.current = setInterval(() => {
        setSecondsLeft(s => Math.max(0, s - 1));
        setSegSeconds(s => Math.max(0, s - 1));
      }, 1000);
    } else {
      clearInterval(intervalRef.current);
    }
    return () => clearInterval(intervalRef.current);
  }, [running]);

  const fmt = (s) => `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
  const totalElapsed = 3600 - secondsLeft;
  const pct = (totalElapsed / 3600) * 100;
  const segElapsed = TIMER_SEGMENTS[segIdx].minutes * 60 - segSeconds;
  const segPct = (segElapsed / (TIMER_SEGMENTS[segIdx].minutes * 60)) * 100;

  const nextSegment = () => {
    if (segIdx < TIMER_SEGMENTS.length - 1) {
      const next = segIdx + 1;
      setSegIdx(next);
      setSegSeconds(TIMER_SEGMENTS[next].minutes * 60);
    }
  };

  const setStatus = (tactic, val) => setStatuses(p => ({ ...p, [tactic]: val }));
  const setNote   = (tactic, val) => setNotes(p => ({ ...p, [tactic]: val }));

  const allTactics     = Object.entries(TACTICS);
  const filteredTactics = filterSP === "all" ? allTactics : allTactics.filter(([sp]) => sp === filterSP);
  const completedCount = Object.values(statuses).filter(Boolean).length;
  const totalCount     = Object.values(TACTICS).flat().length;
  const timerColor     = secondsLeft < 600 ? "#991B1B" : secondsLeft < 1200 ? "#92400E" : "#1F3864";
  const timerBg        = secondsLeft < 600 ? "#FEE2E2" : secondsLeft < 1200 ? "#FEF3CD" : "#EBF3FA";

  const exportNotes = () => {
    const lines = [
      "BSU STRATEGIC PLAN CHECK-IN — MEETING NOTES",
      "==============================================",
      `Unit:      ${unit}`,
      `Date:      ${date}`,
      `Attendees: ${attendees}`,
      "",
      "TACTIC STATUS & NOTES",
      "==============================================",
    ];
    Object.entries(TACTICS).forEach(([sp, tactics]) => {
      lines.push("", `── ${sp} ──`);
      tactics.forEach(t => {
        const s = statuses[t] || "—";
        const statusLabel = STATUS_OPTIONS.find(o => o.value === s)?.label || s;
        lines.push(`  [${statusLabel.padEnd(12)}] ${t}`);
        if (notes[t]) lines.push(`    Notes: ${notes[t]}`);
      });
    });
    lines.push("", "GENERAL UNIT NOTES", "==============================================", unitNotes || "(none)");
    lines.push("", "2026–27 PLANNING NOTES", "==============================================", planningNotes || "(none)");
    lines.push("", "ANNUAL SIP NOTES", "==============================================", sipNotes || "(none)");

    const blob = new Blob([lines.join("\n")], { type: "text/plain" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `BSU_SP_Notes_${(unit || "Meeting").replace(/\s+/g, "_")}_${date.replace(/,?\s+/g, "_")}.txt`;
    a.click();
  };

  const checklistItems = [
    "Confirm recording is captured",
    "Ask them to share evidence now or within 48 hrs",
    "Confirm they received the Annual SIP template",
    "Note any tactics needing ownership realignment",
    "Set follow-up meeting if needed",
  ];

  return (
    <div style={{ fontFamily: "'Inter', 'Segoe UI', sans-serif", background: "#F8FAFC", minHeight: "100vh", color: "#1A1A1A" }}>

      {/* ── HEADER ── */}
      <div style={{ background: "#1F3864", padding: "14px 24px", display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 12 }}>
        <div>
          <div style={{ color: "#C9A84C", fontSize: 10, fontWeight: 700, letterSpacing: 2, textTransform: "uppercase", marginBottom: 2 }}>Bluefield State University</div>
          <div style={{ color: "#fff", fontSize: 17, fontWeight: 700 }}>Strategic Plan Check-In Facilitator</div>
          <div style={{ color: "#BDD7EE", fontSize: 11, marginTop: 1 }}>Building the Future Together 2025–2030</div>
        </div>
        <div style={{ textAlign: "right" }}>
          <div style={{ color: "#BDD7EE", fontSize: 11, marginBottom: 4 }}>Overall meeting progress</div>
          <div style={{ background: "#0F2347", borderRadius: 6, width: 200, height: 8 }}>
            <div style={{ background: pct > 90 ? "#EF4444" : pct > 75 ? "#C9A84C" : "#2E5FA3", width: `${pct}%`, height: "100%", borderRadius: 6, transition: "width 1s linear" }} />
          </div>
          <div style={{ color: secondsLeft < 600 ? "#FCA5A5" : "#BDD7EE", fontSize: 12, marginTop: 3, fontWeight: 600 }}>
            {fmt(secondsLeft)} remaining
          </div>
        </div>
      </div>

      {/* ── SETUP BAR ── */}
      <div style={{ background: "#EBF3FA", borderBottom: "1px solid #BDD7EE", padding: "10px 24px", display: "flex", gap: 12, flexWrap: "wrap", alignItems: "center" }}>
        <input value={unit} onChange={e => setUnit(e.target.value)} placeholder="Unit / Department"
          style={{ padding: "6px 10px", border: "1px solid #BDD7EE", borderRadius: 6, fontSize: 13, width: 200, background: "#fff" }} />
        <input value={date} onChange={e => setDate(e.target.value)} placeholder="Date"
          style={{ padding: "6px 10px", border: "1px solid #BDD7EE", borderRadius: 6, fontSize: 13, width: 170, background: "#fff" }} />
        <input value={attendees} onChange={e => setAttendees(e.target.value)} placeholder="Attendees"
          style={{ padding: "6px 10px", border: "1px solid #BDD7EE", borderRadius: 6, fontSize: 13, flex: 1, minWidth: 160, background: "#fff" }} />
        <button onClick={exportNotes}
          style={{ padding: "6px 18px", background: "#1F3864", color: "#fff", border: "none", borderRadius: 6, fontSize: 13, fontWeight: 600, cursor: "pointer", whiteSpace: "nowrap" }}>
          ↓ Export Notes
        </button>
      </div>

      {/* ── TABS ── */}
      <div style={{ display: "flex", borderBottom: "2px solid #E5E7EB", background: "#fff", padding: "0 24px" }}>
        {[["timer", "⏱ Timer & Agenda"], ["tactics", "✓ Tactic Review"], ["planning", "→ 26–27 Planning"], ["sip", "◎ Annual SIP"]].map(([id, label]) => (
          <button key={id} onClick={() => setActiveTab(id)}
            style={{ padding: "11px 18px", border: "none", borderBottom: activeTab === id ? "3px solid #2E5FA3" : "3px solid transparent",
              background: "none", fontWeight: activeTab === id ? 700 : 400, color: activeTab === id ? "#1F3864" : "#6B7280",
              fontSize: 13, cursor: "pointer", marginBottom: -2 }}>
            {label}
          </button>
        ))}
      </div>

      <div style={{ padding: "20px 24px", maxWidth: 1060, margin: "0 auto" }}>

        {/* ══ TIMER TAB ══ */}
        {activeTab === "timer" && (
          <div>
            <div style={{ textAlign: "center", background: timerBg, borderRadius: 12, padding: "28px 24px 20px", marginBottom: 24, border: `2px solid ${secondsLeft < 600 ? "#FCA5A5" : secondsLeft < 1200 ? "#C9A84C" : "#BDD7EE"}` }}>
              <div style={{ fontSize: 80, fontWeight: 800, color: timerColor, letterSpacing: -3, fontVariantNumeric: "tabular-nums", lineHeight: 1 }}>
                {fmt(secondsLeft)}
              </div>
              <div style={{ display: "flex", gap: 12, justifyContent: "center", marginTop: 16 }}>
                <button onClick={() => setRunning(r => !r)}
                  style={{ padding: "10px 36px", background: running ? "#991B1B" : "#1F3864", color: "#fff", border: "none", borderRadius: 8, fontSize: 15, fontWeight: 700, cursor: "pointer" }}>
                  {running ? "⏸ Pause" : "▶ Start"}
                </button>
                <button onClick={() => { setSecondsLeft(3600); setRunning(false); setSegIdx(0); setSegSeconds(TIMER_SEGMENTS[0].minutes * 60); }}
                  style={{ padding: "10px 22px", background: "#E5E7EB", color: "#374151", border: "none", borderRadius: 8, fontSize: 15, fontWeight: 600, cursor: "pointer" }}>
                  ↺ Reset
                </button>
              </div>
            </div>

            <div style={{ marginBottom: 24 }}>
              <div style={{ fontWeight: 700, fontSize: 11, color: "#6B7280", textTransform: "uppercase", letterSpacing: 1, marginBottom: 10 }}>Agenda Segments</div>
              {TIMER_SEGMENTS.map((seg, i) => (
                <div key={i} onClick={() => { setSegIdx(i); setSegSeconds(seg.minutes * 60); }}
                  style={{ display: "flex", alignItems: "center", gap: 12, padding: "12px 16px", marginBottom: 8,
                    background: i === segIdx ? "#EBF3FA" : "#F9FAFB",
                    border: i === segIdx ? "2px solid #2E5FA3" : "2px solid #E5E7EB",
                    borderRadius: 8, cursor: "pointer" }}>
                  <div style={{ width: 12, height: 12, borderRadius: "50%", background: i === segIdx ? seg.color : "#D1D5DB", flexShrink: 0 }} />
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: i === segIdx ? 700 : 500, fontSize: 14, color: i === segIdx ? "#1F3864" : "#374151" }}>{seg.label}</div>
                    {i === segIdx && (
                      <div style={{ marginTop: 6, background: "#D1D5DB", borderRadius: 4, height: 4 }}>
                        <div style={{ background: seg.color, width: `${segPct}%`, height: "100%", borderRadius: 4, transition: "width 1s linear" }} />
                      </div>
                    )}
                  </div>
                  <div style={{ fontSize: 13, color: "#6B7280", fontWeight: 600 }}>
                    {i === segIdx ? fmt(segSeconds) : `${seg.minutes} min`}
                  </div>
                  {i === segIdx && i < TIMER_SEGMENTS.length - 1 && (
                    <button onClick={e => { e.stopPropagation(); nextSegment(); }}
                      style={{ padding: "4px 12px", background: "#1F3864", color: "#fff", border: "none", borderRadius: 6, fontSize: 12, fontWeight: 600, cursor: "pointer" }}>
                      Next →
                    </button>
                  )}
                </div>
              ))}
            </div>

            <div style={{ background: "#FEF3CD", border: "1px solid #C9A84C", borderRadius: 8, padding: "16px 20px" }}>
              <div style={{ fontWeight: 700, fontSize: 12, color: "#92400E", marginBottom: 10 }}>⚡ REDIRECT PROMPTS — use when the conversation goes too deep</div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
                {[
                  '"What\'s actually been done — any concrete actions?"',
                  '"What does evidence look like? Can you share it after?"',
                  '"What\'s the next milestone and when?"',
                  '"Any blockers we need to flag?"',
                  '"Who else needs to own part of this?"',
                  '"Let\'s note that and move on — we can follow up."',
                ].map((pr, i) => (
                  <div key={i} style={{ fontSize: 12, color: "#78350F", background: "#FFFBEB", borderRadius: 6, padding: "8px 12px", fontStyle: "italic" }}>{pr}</div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ══ TACTIC REVIEW TAB ══ */}
        {activeTab === "tactics" && (
          <div>
            <div style={{ display: "flex", gap: 10, marginBottom: 16, flexWrap: "wrap", alignItems: "center" }}>
              <div style={{ background: "#fff", border: "1px solid #E5E7EB", borderRadius: 8, padding: "8px 16px", fontSize: 13 }}>
                <span style={{ fontWeight: 700, color: "#1F3864", fontSize: 20 }}>{completedCount}</span>
                <span style={{ color: "#6B7280" }}> / {totalCount} reviewed</span>
              </div>
              {STATUS_OPTIONS.filter(s => s.value !== "na").map(s => {
                const count = Object.values(statuses).filter(v => v === s.value).length;
                return count > 0 ? (
                  <div key={s.value} style={{ background: s.color, color: s.text, borderRadius: 6, padding: "6px 12px", fontSize: 12, fontWeight: 600 }}>
                    {count} {s.label}
                  </div>
                ) : null;
              })}
              <select value={filterSP} onChange={e => setFilterSP(e.target.value)}
                style={{ marginLeft: "auto", padding: "6px 10px", border: "1px solid #BDD7EE", borderRadius: 6, fontSize: 12, background: "#fff" }}>
                <option value="all">All priorities</option>
                {Object.keys(TACTICS).map(sp => <option key={sp} value={sp}>{sp}</option>)}
              </select>
            </div>

            {filteredTactics.map(([sp, tactics]) => (
              <div key={sp} style={{ marginBottom: 20 }}>
                <div style={{ background: "#1F3864", color: "#fff", padding: "10px 16px", borderRadius: "8px 8px 0 0", fontWeight: 700, fontSize: 13 }}>{sp}</div>
                {tactics.map((tactic, i) => {
                  const status = statuses[tactic];
                  return (
                    <div key={tactic} style={{ background: i % 2 === 0 ? "#fff" : "#F8FAFC", borderLeft: "1px solid #E5E7EB", borderRight: "1px solid #E5E7EB", borderBottom: "1px solid #E5E7EB", padding: "10px 14px" }}>
                      <div style={{ display: "flex", alignItems: "flex-start", gap: 10, flexWrap: "wrap" }}>
                        <div style={{ flex: 1, fontSize: 13, color: "#1A1A1A", paddingTop: 3, minWidth: 200 }}>{tactic}</div>
                        <div style={{ display: "flex", gap: 5, flexWrap: "wrap", flexShrink: 0 }}>
                          {STATUS_OPTIONS.map(s => (
                            <button key={s.value} onClick={() => setStatus(tactic, s.value)}
                              style={{ padding: "3px 9px", fontSize: 11, fontWeight: 600, borderRadius: 4, border: "1.5px solid",
                                borderColor: status === s.value ? s.text : "#D1D5DB",
                                background: status === s.value ? s.color : "#F9FAFB",
                                color: status === s.value ? s.text : "#9CA3AF", cursor: "pointer" }}>
                              {s.label}
                            </button>
                          ))}
                          <button onClick={() => setShowPrompts(showPrompts === tactic ? null : tactic)}
                            style={{ padding: "3px 10px", fontSize: 11, borderRadius: 4, border: "1.5px solid #BDD7EE",
                              background: showPrompts === tactic ? "#EBF3FA" : "#F9FAFB", color: "#2E5FA3", cursor: "pointer", fontWeight: 600 }}>
                            ? Prompts
                          </button>
                        </div>
                      </div>
                      {showPrompts === tactic && (
                        <div style={{ marginTop: 8, background: "#FEF3CD", borderRadius: 6, padding: "8px 12px", display: "flex", gap: 6, flexWrap: "wrap" }}>
                          {PROMPTS.map((pr, pi) => (
                            <span key={pi} style={{ fontSize: 11, color: "#78350F", fontStyle: "italic", background: "#FFFBEB", borderRadius: 4, padding: "4px 8px" }}>{pr}</span>
                          ))}
                        </div>
                      )}
                      <textarea value={notes[tactic] || ""} onChange={e => setNote(tactic, e.target.value)}
                        placeholder="Quick note — what did we hear? Any evidence shared? Blockers? Ownership questions?"
                        style={{ marginTop: 6, width: "100%", padding: "6px 10px", border: "1px solid #E5E7EB", borderRadius: 6,
                          fontSize: 12, color: "#374151", background: "#FAFAFA", resize: "vertical", minHeight: 34,
                          boxSizing: "border-box", fontFamily: "inherit" }} />
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        )}

        {/* ══ PLANNING TAB ══ */}
        {activeTab === "planning" && (
          <div>
            <div style={{ background: "#fff", border: "1px solid #E5E7EB", borderRadius: 8, padding: 20, marginBottom: 16 }}>
              <div style={{ fontWeight: 700, color: "#1F3864", fontSize: 15, marginBottom: 4 }}>2026–27 Planning Conversation</div>
              <div style={{ color: "#6B7280", fontSize: 13, marginBottom: 16 }}>Keep this to 10 minutes. Goal: understand their early thinking — not a finished plan.</div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 16 }}>
                {[
                  "What is your unit's biggest strategic priority for next year?",
                  "Which tactic do you feel least prepared to advance — and what would help?",
                  "Where do you need support from the President's office or other units?",
                  "Are there tactics not currently assigned to you that your unit should own?",
                ].map((q, i) => (
                  <div key={i} style={{ background: "#EBF3FA", borderRadius: 6, padding: "10px 14px", fontSize: 13, color: "#1F3864", fontStyle: "italic" }}>"{q}"</div>
                ))}
              </div>
              <textarea value={planningNotes} onChange={e => setPlanningNotes(e.target.value)}
                placeholder="Notes from 26–27 planning conversation…"
                style={{ width: "100%", padding: "10px 12px", border: "1px solid #E5E7EB", borderRadius: 6, fontSize: 13, minHeight: 180, resize: "vertical", fontFamily: "inherit", boxSizing: "border-box" }} />
            </div>
          </div>
        )}

        {/* ══ SIP TAB ══ */}
        {activeTab === "sip" && (
          <div>
            <div style={{ background: "#fff", border: "1px solid #E5E7EB", borderRadius: 8, padding: 20, marginBottom: 16 }}>
              <div style={{ fontWeight: 700, color: "#1F3864", fontSize: 15, marginBottom: 4 }}>Annual SIP Introduction</div>
              <div style={{ color: "#6B7280", fontSize: 13, marginBottom: 16 }}>5 minutes. Walk them through the document — keep it simple.</div>
              <div style={{ display: "flex", flexDirection: "column", gap: 8, marginBottom: 20 }}>
                {[
                  ["What it is", "One document per unit, per year. Plan → Measure → Report. Replaces any separate annual report for strategic plan purposes."],
                  ["What goes in it", "Your assigned tactics, what you plan to do in 26–27, how you'll measure it. Mid-year check in January. Results column in June = your year-end report."],
                  ["The deadline", "September 30, 2026. Submit to Josh. Upload supporting docs to your unit's folder on the network drive."],
                  ["The ask today", "Take the template. Review it this summer. Come back with questions. We'll help anyone who's stuck."],
                ].map(([label, desc], i) => (
                  <div key={i} style={{ display: "flex", gap: 12, padding: "10px 14px", background: i % 2 === 0 ? "#F8FAFC" : "#fff", border: "1px solid #E5E7EB", borderRadius: 6 }}>
                    <div style={{ fontWeight: 700, color: "#2E5FA3", fontSize: 13, minWidth: 110 }}>{label}</div>
                    <div style={{ fontSize: 13, color: "#374151" }}>{desc}</div>
                  </div>
                ))}
              </div>
              <textarea value={sipNotes} onChange={e => setSipNotes(e.target.value)}
                placeholder="Questions raised about the SIP, concerns, follow-up notes…"
                style={{ width: "100%", padding: "10px 12px", border: "1px solid #E5E7EB", borderRadius: 6, fontSize: 13, minHeight: 120, resize: "vertical", fontFamily: "inherit", boxSizing: "border-box" }} />
            </div>

            <div style={{ background: "#D1FAE5", border: "1px solid #065F46", borderRadius: 8, padding: "16px 20px" }}>
              <div style={{ fontWeight: 700, color: "#065F46", fontSize: 13, marginBottom: 10 }}>✓ Before You End the Meeting</div>
              {checklistItems.map((item, i) => (
                <div key={i} style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
                  <input type="checkbox" checked={!!checklist[i]} onChange={e => setChecklist(p => ({ ...p, [i]: e.target.checked }))}
                    style={{ width: 16, height: 16, cursor: "pointer" }} />
                  <span style={{ fontSize: 13, color: "#064E3B", textDecoration: checklist[i] ? "line-through" : "none", opacity: checklist[i] ? 0.6 : 1 }}>{item}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
