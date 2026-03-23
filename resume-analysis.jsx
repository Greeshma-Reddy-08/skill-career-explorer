import { useState, useRef } from "react";

const ACCENT = "#00E5A0";
const BG = "#0A0E1A";
const CARD = "#111827";
const BORDER = "#1E2A3A";

const systemPrompt = `You are an expert resume analyst and career coach. When given a resume, analyze it thoroughly and return a JSON object with EXACTLY this structure (no markdown, no backticks, just raw JSON):

{
  "name": "Candidate's name or 'Candidate'",
  "role": "Current/target role",
  "overallScore": 72,
  "summary": "2-3 sentence overall assessment",
  "skills": {
    "strong": ["skill1", "skill2", "skill3", "skill4", "skill5"],
    "weak": ["skill1", "skill2", "skill3"],
    "missing": ["skill1", "skill2", "skill3", "skill4"]
  },
  "strengths": [
    {"title": "Strength title", "description": "Brief explanation"},
    {"title": "Strength title", "description": "Brief explanation"},
    {"title": "Strength title", "description": "Brief explanation"}
  ],
  "improvements": [
    {"priority": "high", "title": "Issue title", "description": "What to fix and how", "example": "Concrete example or rewrite"},
    {"priority": "high", "title": "Issue title", "description": "What to fix and how", "example": "Concrete example or rewrite"},
    {"priority": "medium", "title": "Issue title", "description": "What to fix and how", "example": "Concrete example or rewrite"},
    {"priority": "medium", "title": "Issue title", "description": "What to fix and how", "example": "Concrete example or rewrite"},
    {"priority": "low", "title": "Issue title", "description": "What to fix and how", "example": "Concrete example or rewrite"}
  ],
  "atsScore": 65,
  "atsTips": ["tip1", "tip2", "tip3"],
  "jobMatches": ["Job Title 1", "Job Title 2", "Job Title 3", "Job Title 4"]
}

Be specific, actionable, and honest. Score overallScore and atsScore out of 100.`;

export default function ResumeAnalyzer() {
  const [file, setFile] = useState(null);
  const [jobTarget, setJobTarget] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const [dragOver, setDragOver] = useState(false);
  const [activeTab, setActiveTab] = useState("overview");
  const fileRef = useRef();

  const handleFile = (f) => {
    if (f && (f.type === "application/pdf" || f.type === "text/plain" || f.name.endsWith(".doc") || f.name.endsWith(".docx"))) {
      setFile(f);
      setResult(null);
      setError(null);
    } else {
      setError("Please upload a PDF, TXT, or DOC file.");
    }
  };

  const analyze = async () => {
    if (!file) return;
    setLoading(true);
    setError(null);

    try {
      let content;
      let messages;

      if (file.type === "application/pdf") {
        const base64 = await new Promise((res, rej) => {
          const r = new FileReader();
          r.onload = () => res(r.result.split(",")[1]);
          r.onerror = rej;
          r.readAsDataURL(file);
        });

        messages = [{
          role: "user",
          content: [
            { type: "document", source: { type: "base64", media_type: "application/pdf", data: base64 } },
            { type: "text", text: `Analyze this resume${jobTarget ? ` for a ${jobTarget} position` : ""}. Return only the JSON object as specified.` }
          ]
        }];
      } else {
        content = await new Promise((res, rej) => {
          const r = new FileReader();
          r.onload = () => res(r.result);
          r.onerror = rej;
          r.readAsText(file);
        });

        messages = [{
          role: "user",
          content: `Here is the resume:\n\n${content}\n\n${jobTarget ? `Target role: ${jobTarget}\n\n` : ""}Analyze this resume and return only the JSON object as specified.`
        }];
      }

      const response = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          system: systemPrompt,
          messages
        })
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.error?.message || "API error");

      const text = data.content.map(b => b.text || "").join("");
      const clean = text.replace(/```json|```/g, "").trim();
      const parsed = JSON.parse(clean);
      setResult(parsed);
      setActiveTab("overview");
    } catch (err) {
      setError("Analysis failed: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  const ScoreRing = ({ score, label, size = 100 }) => {
    const r = size * 0.38;
    const circ = 2 * Math.PI * r;
    const dash = (score / 100) * circ;
    const color = score >= 75 ? ACCENT : score >= 50 ? "#F59E0B" : "#EF4444";
    return (
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
        <svg width={size} height={size} style={{ transform: "rotate(-90deg)" }}>
          <circle cx={size/2} cy={size/2} r={r} fill="none" stroke={BORDER} strokeWidth={size*0.07} />
          <circle cx={size/2} cy={size/2} r={r} fill="none" stroke={color} strokeWidth={size*0.07}
            strokeDasharray={`${dash} ${circ - dash}`} strokeLinecap="round"
            style={{ transition: "stroke-dasharray 1s ease" }} />
          <text x={size/2} y={size/2} textAnchor="middle" dominantBaseline="central"
            style={{ transform: "rotate(90deg)", transformOrigin: `${size/2}px ${size/2}px`, fill: "white", fontSize: size*0.22, fontWeight: 700, fontFamily: "monospace" }}>
            {score}
          </text>
        </svg>
        <span style={{ color: "#9CA3AF", fontSize: 11, letterSpacing: 1, textTransform: "uppercase" }}>{label}</span>
      </div>
    );
  };

  const PriorityBadge = ({ priority }) => {
    const map = { high: ["#EF4444", "#2A0A0A"], medium: ["#F59E0B", "#2A1A00"], low: [ACCENT, "#001A0F"] };
    const [c, bg] = map[priority] || [ACCENT, "#001A0F"];
    return (
      <span style={{ background: bg, color: c, border: `1px solid ${c}30`, borderRadius: 4, padding: "2px 8px", fontSize: 10, fontWeight: 700, letterSpacing: 1, textTransform: "uppercase" }}>
        {priority}
      </span>
    );
  };

  const tabs = ["overview", "skills", "improvements", "ats"];

  return (
    <div style={{ minHeight: "100vh", background: BG, fontFamily: "'DM Mono', 'Courier New', monospace", color: "white", padding: "24px 16px" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@300;400;500&family=Syne:wght@400;600;700;800&display=swap');
        * { box-sizing: border-box; }
        ::-webkit-scrollbar { width: 4px; } ::-webkit-scrollbar-track { background: ${BG}; } ::-webkit-scrollbar-thumb { background: ${BORDER}; border-radius: 2px; }
        input[type=text] { outline: none; }
        .tab-btn:hover { background: #1E2A3A !important; }
        .upload-area:hover { border-color: ${ACCENT}80 !important; }
        .skill-chip { transition: transform 0.15s; } .skill-chip:hover { transform: translateY(-2px); }
        @keyframes spin { to { transform: rotate(360deg); } }
        @keyframes fadeIn { from { opacity: 0; transform: translateY(12px); } to { opacity: 1; transform: translateY(0); } }
        .fade-in { animation: fadeIn 0.4s ease forwards; }
        @keyframes pulse { 0%,100% { opacity: 1; } 50% { opacity: 0.4; } }
      `}</style>

      <div style={{ maxWidth: 860, margin: "0 auto" }}>
        {/* Header */}
        <div style={{ marginBottom: 36, textAlign: "center" }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 10, background: `${ACCENT}15`, border: `1px solid ${ACCENT}30`, borderRadius: 24, padding: "6px 16px", marginBottom: 20 }}>
            <div style={{ width: 8, height: 8, borderRadius: "50%", background: ACCENT, animation: "pulse 2s infinite" }} />
            <span style={{ color: ACCENT, fontSize: 11, letterSpacing: 2, fontWeight: 500 }}>AI RESUME ANALYST</span>
          </div>
          <h1 style={{ fontFamily: "'Syne', sans-serif", fontSize: "clamp(28px, 5vw, 48px)", fontWeight: 800, margin: 0, letterSpacing: -1 }}>
            Resume <span style={{ color: ACCENT }}>Intelligence</span>
          </h1>
          <p style={{ color: "#6B7280", marginTop: 10, fontSize: 14 }}>Upload your resume. Get brutally honest, actionable feedback.</p>
        </div>

        {/* Upload Card */}
        {!result && (
          <div style={{ background: CARD, border: `1px solid ${BORDER}`, borderRadius: 16, padding: 32, marginBottom: 24 }}>
            <div
              className="upload-area"
              style={{ border: `2px dashed ${dragOver ? ACCENT : BORDER}`, borderRadius: 12, padding: "40px 24px", textAlign: "center", cursor: "pointer", transition: "all 0.2s", background: dragOver ? `${ACCENT}08` : "transparent" }}
              onClick={() => fileRef.current.click()}
              onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
              onDragLeave={() => setDragOver(false)}
              onDrop={(e) => { e.preventDefault(); setDragOver(false); handleFile(e.dataTransfer.files[0]); }}
            >
              <input ref={fileRef} type="file" accept=".pdf,.txt,.doc,.docx" style={{ display: "none" }} onChange={(e) => handleFile(e.target.files[0])} />
              <div style={{ fontSize: 40, marginBottom: 12 }}>{file ? "📄" : "⬆️"}</div>
              {file ? (
                <div>
                  <div style={{ color: ACCENT, fontWeight: 500, fontSize: 15 }}>{file.name}</div>
                  <div style={{ color: "#6B7280", fontSize: 12, marginTop: 4 }}>{(file.size / 1024).toFixed(1)} KB · Click to change</div>
                </div>
              ) : (
                <div>
                  <div style={{ fontSize: 15, fontWeight: 500, marginBottom: 6 }}>Drop your resume here</div>
                  <div style={{ color: "#6B7280", fontSize: 12 }}>PDF, TXT, DOC supported</div>
                </div>
              )}
            </div>

            <div style={{ marginTop: 20 }}>
              <label style={{ display: "block", color: "#9CA3AF", fontSize: 11, letterSpacing: 1, marginBottom: 8, textTransform: "uppercase" }}>Target Role (optional)</label>
              <input
                type="text"
                value={jobTarget}
                onChange={(e) => setJobTarget(e.target.value)}
                placeholder="e.g. Senior Software Engineer, Product Manager..."
                style={{ width: "100%", background: "#0D1525", border: `1px solid ${BORDER}`, borderRadius: 8, padding: "12px 16px", color: "white", fontSize: 14, fontFamily: "inherit" }}
              />
            </div>

            {error && <div style={{ marginTop: 16, color: "#EF4444", fontSize: 13, background: "#EF444410", padding: "10px 14px", borderRadius: 8, border: "1px solid #EF444430" }}>{error}</div>}

            <button
              onClick={analyze}
              disabled={!file || loading}
              style={{ width: "100%", marginTop: 20, padding: "14px", background: file && !loading ? ACCENT : "#1E2A3A", color: file && !loading ? "#000" : "#4B5563", border: "none", borderRadius: 10, fontSize: 14, fontWeight: 700, fontFamily: "inherit", cursor: file && !loading ? "pointer" : "not-allowed", letterSpacing: 1, transition: "all 0.2s", display: "flex", alignItems: "center", justifyContent: "center", gap: 10 }}
            >
              {loading ? (
                <>
                  <div style={{ width: 16, height: 16, border: `2px solid #4B5563`, borderTopColor: ACCENT, borderRadius: "50%", animation: "spin 0.8s linear infinite" }} />
                  ANALYZING RESUME...
                </>
              ) : "ANALYZE RESUME →"}
            </button>
          </div>
        )}

        {/* Results */}
        {result && (
          <div className="fade-in">
            {/* Header bar */}
            <div style={{ background: CARD, border: `1px solid ${BORDER}`, borderRadius: 16, padding: "20px 24px", marginBottom: 16, display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 16 }}>
              <div>
                <div style={{ fontFamily: "'Syne', sans-serif", fontSize: 22, fontWeight: 700 }}>{result.name}</div>
                <div style={{ color: "#6B7280", fontSize: 13, marginTop: 2 }}>{result.role}</div>
              </div>
              <div style={{ display: "flex", gap: 24, alignItems: "center" }}>
                <ScoreRing score={result.overallScore} label="Resume" size={80} />
                <ScoreRing score={result.atsScore} label="ATS" size={80} />
                <button onClick={() => { setResult(null); setFile(null); }} style={{ background: "transparent", border: `1px solid ${BORDER}`, color: "#9CA3AF", padding: "8px 14px", borderRadius: 8, cursor: "pointer", fontSize: 12, fontFamily: "inherit" }}>← NEW</button>
              </div>
            </div>

            {/* Tabs */}
            <div style={{ display: "flex", gap: 4, marginBottom: 16, background: CARD, border: `1px solid ${BORDER}`, borderRadius: 12, padding: 4 }}>
              {tabs.map(t => (
                <button key={t} className="tab-btn" onClick={() => setActiveTab(t)} style={{ flex: 1, padding: "10px", background: activeTab === t ? `${ACCENT}20` : "transparent", color: activeTab === t ? ACCENT : "#6B7280", border: activeTab === t ? `1px solid ${ACCENT}40` : "1px solid transparent", borderRadius: 8, cursor: "pointer", fontSize: 12, fontFamily: "inherit", fontWeight: 600, letterSpacing: 1, textTransform: "uppercase", transition: "all 0.15s" }}>
                  {t}
                </button>
              ))}
            </div>

            {/* Overview Tab */}
            {activeTab === "overview" && (
              <div className="fade-in" style={{ display: "grid", gap: 16 }}>
                <div style={{ background: CARD, border: `1px solid ${BORDER}`, borderRadius: 12, padding: 24 }}>
                  <div style={{ color: ACCENT, fontSize: 10, letterSpacing: 2, marginBottom: 12, textTransform: "uppercase" }}>Summary</div>
                  <p style={{ margin: 0, color: "#D1D5DB", lineHeight: 1.7, fontSize: 14 }}>{result.summary}</p>
                </div>

                <div style={{ background: CARD, border: `1px solid ${BORDER}`, borderRadius: 12, padding: 24 }}>
                  <div style={{ color: ACCENT, fontSize: 10, letterSpacing: 2, marginBottom: 16, textTransform: "uppercase" }}>Key Strengths</div>
                  <div style={{ display: "grid", gap: 12 }}>
                    {result.strengths.map((s, i) => (
                      <div key={i} style={{ display: "flex", gap: 14, alignItems: "flex-start" }}>
                        <div style={{ width: 32, height: 32, borderRadius: 8, background: `${ACCENT}15`, border: `1px solid ${ACCENT}30`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, color: ACCENT, fontSize: 14 }}>✓</div>
                        <div>
                          <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 2 }}>{s.title}</div>
                          <div style={{ color: "#9CA3AF", fontSize: 13 }}>{s.description}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div style={{ background: CARD, border: `1px solid ${BORDER}`, borderRadius: 12, padding: 24 }}>
                  <div style={{ color: ACCENT, fontSize: 10, letterSpacing: 2, marginBottom: 16, textTransform: "uppercase" }}>Matching Roles</div>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                    {result.jobMatches.map((j, i) => (
                      <span key={i} style={{ background: "#0D1525", border: `1px solid ${BORDER}`, borderRadius: 6, padding: "6px 14px", fontSize: 13, color: "#D1D5DB" }}>{j}</span>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Skills Tab */}
            {activeTab === "skills" && (
              <div className="fade-in" style={{ display: "grid", gap: 16 }}>
                {[
                  { key: "strong", label: "Strong Skills", color: ACCENT, icon: "▲" },
                  { key: "weak", label: "Skills to Strengthen", color: "#F59E0B", icon: "◆" },
                  { key: "missing", label: "Missing Skills", color: "#EF4444", icon: "✕" }
                ].map(({ key, label, color, icon }) => (
                  <div key={key} style={{ background: CARD, border: `1px solid ${BORDER}`, borderRadius: 12, padding: 24 }}>
                    <div style={{ color, fontSize: 10, letterSpacing: 2, marginBottom: 16, textTransform: "uppercase" }}>{icon} {label}</div>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                      {result.skills[key].map((s, i) => (
                        <span key={i} className="skill-chip" style={{ background: `${color}12`, border: `1px solid ${color}30`, color, borderRadius: 6, padding: "6px 14px", fontSize: 13, cursor: "default" }}>{s}</span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Improvements Tab */}
            {activeTab === "improvements" && (
              <div className="fade-in" style={{ display: "grid", gap: 12 }}>
                {result.improvements.map((imp, i) => (
                  <div key={i} style={{ background: CARD, border: `1px solid ${BORDER}`, borderRadius: 12, padding: 22 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
                      <PriorityBadge priority={imp.priority} />
                      <span style={{ fontWeight: 600, fontSize: 15 }}>{imp.title}</span>
                    </div>
                    <p style={{ margin: "0 0 12px", color: "#9CA3AF", fontSize: 13, lineHeight: 1.6 }}>{imp.description}</p>
                    {imp.example && (
                      <div style={{ background: "#0D1525", border: `1px solid ${ACCENT}20`, borderRadius: 8, padding: "12px 16px" }}>
                        <div style={{ color: ACCENT, fontSize: 10, letterSpacing: 1, marginBottom: 6 }}>EXAMPLE / REWRITE</div>
                        <div style={{ color: "#D1D5DB", fontSize: 13, lineHeight: 1.6, fontStyle: "italic" }}>{imp.example}</div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}

            {/* ATS Tab */}
            {activeTab === "ats" && (
              <div className="fade-in" style={{ display: "grid", gap: 16 }}>
                <div style={{ background: CARD, border: `1px solid ${BORDER}`, borderRadius: 12, padding: 24, display: "flex", alignItems: "center", gap: 24, flexWrap: "wrap" }}>
                  <ScoreRing score={result.atsScore} label="ATS Score" size={120} />
                  <div style={{ flex: 1, minWidth: 200 }}>
                    <div style={{ fontFamily: "'Syne', sans-serif", fontSize: 20, fontWeight: 700, marginBottom: 8 }}>
                      {result.atsScore >= 75 ? "ATS-Friendly ✓" : result.atsScore >= 50 ? "Needs Optimization" : "ATS Risk Detected"}
                    </div>
                    <p style={{ color: "#9CA3AF", fontSize: 13, margin: 0, lineHeight: 1.6 }}>
                      ATS (Applicant Tracking Systems) scan resumes before humans see them. A higher score means more recruiters will actually read your resume.
                    </p>
                  </div>
                </div>

                <div style={{ background: CARD, border: `1px solid ${BORDER}`, borderRadius: 12, padding: 24 }}>
                  <div style={{ color: ACCENT, fontSize: 10, letterSpacing: 2, marginBottom: 16, textTransform: "uppercase" }}>ATS Optimization Tips</div>
                  <div style={{ display: "grid", gap: 12 }}>
                    {result.atsTips.map((tip, i) => (
                      <div key={i} style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
                        <div style={{ color: ACCENT, fontWeight: 700, fontSize: 16, flexShrink: 0, width: 24 }}>{i + 1}.</div>
                        <div style={{ color: "#D1D5DB", fontSize: 14, lineHeight: 1.6 }}>{tip}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
