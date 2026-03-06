import React, { useState } from 'react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
  LineChart, Line, ScatterChart, Scatter, ZAxis, Cell
} from 'recharts';
import { Briefcase, Brain, ShieldAlert, UserCheck, MessageSquare } from 'lucide-react';

const API_BASE = "http://localhost:8000";

// --- MOCK DATA FOR VISUALS ---
// Replaced with dynamic data from /api/dashboard-data

function TabHiring({ data }) {
  const cityData = data?.tabA?.cityData || [];
  const roleData = data?.tabA?.roleData || [];
  const companyData = data?.tabA?.companyData || [];
  return (
    <div className="card">
      <h2 className="card-title">Live Hiring Trends</h2>
      <p style={{ marginBottom: "1.5rem", color: "var(--text-muted)" }}>Monitor job market growth across India based on scraped LinkedIn and Naukri data.</p>

      <div className="grid-2">
        <div>
          <h3 style={{ marginBottom: "1rem", color: "var(--text)" }}>Active Jobs by City (Heatmap)</h3>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(130px, 1fr))", gap: "12px", maxHeight: "300px", overflowY: "auto", paddingRight: "10px", alignContent: "start" }}>
            {cityData.length > 0 ? cityData.map((city) => {
              const maxVal = Math.max(...cityData.map(c => c.value)) || 1;
              const intensity = Math.max(0.15, city.value / maxVal);
              return (
                <div key={city.name} style={{
                  backgroundColor: `rgba(99, 102, 241, ${intensity})`,
                  padding: "16px",
                  borderRadius: "12px",
                  textAlign: "center",
                  color: intensity > 0.5 ? "#ffffff" : "var(--text)",
                  border: `1px solid rgba(99, 102, 241, ${Math.max(0.3, intensity)})`,
                  boxShadow: "0 4px 6px rgba(0,0,0,0.05)",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                  minHeight: "80px",
                  transition: "transform 0.2s, box-shadow 0.2s",
                  cursor: "default"
                }}
                  onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 6px 12px rgba(99,102,241,0.2)'; }}
                  onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 4px 6px rgba(0,0,0,0.05)'; }}
                >
                  <div style={{ fontWeight: "600", fontSize: "1rem", marginBottom: "4px" }}>{city.name}</div>
                  <div style={{ fontSize: "0.85rem", opacity: 0.9, background: "rgba(255,255,255,0.2)", padding: "2px 8px", borderRadius: "10px", display: "inline-block", margin: "0 auto" }}>{city.value} jobs</div>
                </div>
              );
            }) : <div style={{ color: "var(--text-muted)" }}>No city data active.</div>}
          </div>
        </div>
        <div>
          <h3 style={{ marginBottom: "1rem" }}>Top Hiring Companies</h3>
          <div style={{ height: "300px" }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={companyData} layout="vertical" margin={{ left: 100 }}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis type="number" />
                <YAxis dataKey="name" type="category" width={150} />
                <Tooltip />
                <Bar dataKey="value" fill="#10b981" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
      <div style={{ marginTop: "2rem" }}>
        <h3 style={{ marginBottom: "1rem" }}>Top Job Roles</h3>
        <div style={{ height: "300px" }}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={roleData} layout="vertical" margin={{ left: 150 }}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis type="number" />
              <YAxis dataKey="name" type="category" width={200} />
              <Tooltip />
              <Bar dataKey="value" fill="#8b5cf6" radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}

function TabSkills({ data }) {
  const skillsData = data?.tabB?.skillsData || [];
  const rising = skillsData.filter(s => s.status === 'Rising').slice(0, 4);
  const declining = skillsData.filter(s => s.status === 'Declining').slice(0, 4);

  // Group rising and declining explicitly for the line chart comparison
  const comparisonData = [];
  const maxLength = Math.max(rising.length, declining.length);
  for (let i = 0; i < maxLength; i++) {
    comparisonData.push({
      index: i + 1,
      risingSkill: rising[i] ? rising[i].skill : null,
      risingDemand: rising[i] ? rising[i].demand : 0,
      decliningSkill: declining[i] ? declining[i].skill : null,
      decliningDemand: declining[i] ? declining[i].demand : 0,
    });
  }

  return (
    <div className="card">
      <h2 className="card-title">Skills Intelligence</h2>
      <p style={{ marginBottom: "1.5rem", color: "var(--text-muted)" }}>Most demanded skills extracted live from job descriptions.</p>

      <div className="grid-2" style={{ marginBottom: "2rem" }}>
        <div style={{ background: "#ecfdf5", padding: "1.5rem", borderRadius: "12px", border: "1px solid #10b981", boxShadow: "0 4px 6px rgba(16,185,129,0.1)" }}>
          <h3 style={{ color: "#065f46", marginBottom: "1rem", display: "flex", alignItems: "center", gap: "8px" }}>📈 Top Rising Skills</h3>
          <ul style={{ listStyleType: "none", padding: 0 }}>
            {rising.map(s => <li key={s.skill} style={{ padding: "8px 0", borderBottom: "1px solid rgba(16,185,129,0.2)" }}><b>{s.skill}</b> <span style={{ float: 'right', background: '#10b981', color: 'white', padding: '2px 8px', borderRadius: '12px', fontSize: '0.8rem' }}>Score: {s.demand}</span></li>)}
          </ul>
        </div>
        <div style={{ background: "#fef2f2", padding: "1.5rem", borderRadius: "12px", border: "1px solid #ef4444", boxShadow: "0 4px 6px rgba(239,68,68,0.1)" }}>
          <h3 style={{ color: "#991b1b", marginBottom: "1rem", display: "flex", alignItems: "center", gap: "8px" }}>📉 Declining Skills</h3>
          <ul style={{ listStyleType: "none", padding: 0 }}>
            {declining.map(s => <li key={s.skill} style={{ padding: "8px 0", borderBottom: "1px solid rgba(239,68,68,0.2)" }}><b>{s.skill}</b> <span style={{ float: 'right', background: '#ef4444', color: 'white', padding: '2px 8px', borderRadius: '12px', fontSize: '0.8rem' }}>Score: {s.demand}</span></li>)}
          </ul>
        </div>
      </div>

      <div style={{ height: "300px" }}>
        <ResponsiveContainer width="100%" height="100%">
          <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
            <CartesianGrid />
            <XAxis dataKey="skill" type="category" name="Skill" />
            <YAxis dataKey="demand" type="number" name="Demand Score" />
            <ZAxis range={[100, 1000]} />
            <Tooltip cursor={{ strokeDasharray: '3 3' }} />
            <Scatter name="Skills" data={skillsData} fill="#8884d8">
              {skillsData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Scatter>
          </ScatterChart>
        </ResponsiveContainer>
      </div>

      <div className="grid-2" style={{ marginTop: "2rem" }}>
        <div>
          <h3 style={{ marginBottom: "1rem" }}>Skill Trend Comparison</h3>
          <div style={{ height: "300px" }}>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={comparisonData} margin={{ left: 10, right: 30, top: 20 }}>
                <CartesianGrid strokeDasharray="3 3" opacity={0.5} />
                <XAxis dataKey="index" tick={false} label={{ value: 'Top Skills Rank', position: 'insideBottom', offset: -5 }} />
                <YAxis domain={[0, 100]} />
                <Tooltip
                  formatter={(value, name, props) => {
                    const skillName = name === 'Rising Trend' ? props.payload.risingSkill : props.payload.decliningSkill;
                    return [`${value} (${skillName || 'N/A'})`, name];
                  }}
                />
                <Legend />
                <Line type="monotone" dataKey="risingDemand" name="Rising Trend" stroke="#10b981" strokeWidth={3} dot={{ r: 5 }} activeDot={{ r: 8 }} />
                <Line type="monotone" dataKey="decliningDemand" name="Declining Trend" stroke="#ef4444" strokeWidth={3} dot={{ r: 5 }} activeDot={{ r: 8 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div>
          <h3 style={{ marginBottom: "1rem" }}>All Active Skills Spread</h3>
          <div style={{ height: "300px" }}>
            <ResponsiveContainer width="100%" height="100%">
              <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
                <CartesianGrid />
                <XAxis dataKey="skill" type="category" name="Skill" tick={false} />
                <YAxis dataKey="demand" type="number" name="Demand Score" />
                <ZAxis range={[100, 1000]} />
                <Tooltip cursor={{ strokeDasharray: '3 3' }} />
                <Scatter name="Skills" data={skillsData} fill="#8884d8">
                  {skillsData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Scatter>
              </ScatterChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}

function TabRisk({ data }) {
  const riskData = data?.tabC?.riskData || [];
  return (
    <div className="card">
      <h2 className="card-title">AI Vulnerability Index</h2>
      <p style={{ marginBottom: "1.5rem", color: "var(--text-muted)" }}>Analyze the automation risk of different job roles based on market signals.</p>

      <div style={{ height: "400px" }}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={riskData} layout="vertical" margin={{ left: 50 }}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis type="number" domain={[0, 100]} />
            <YAxis dataKey="job" type="category" width={150} />
            <Tooltip />
            <Bar dataKey="risk" fill="var(--danger)" radius={[0, 4, 4, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

function TabWorker() {
  const [analyzed, setAnalyzed] = useState(false);
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState(null);

  const [role, setRole] = useState("");
  const [city, setCity] = useState("");
  const [exp, setExp] = useState(3);
  const [writeUp, setWriteUp] = useState("");

  const handleAnalyze = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch(`${API_BASE}/api/analyze-worker`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          job_title: role,
          city: city,
          experience: exp,
          write_up: writeUp
        }),
      });
      const data = await response.json();
      setResults(data);
      setAnalyzed(true);
    } catch (error) {
      console.error("Error fetching analysis:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card">
      <h2 className="card-title">Worker Intelligence Engine</h2>
      <p style={{ marginBottom: "1.5rem", color: "var(--text-muted)" }}>Find your personal automation risk and get a tailored reskilling path based on live FastAPI NLP.</p>

      <form onSubmit={handleAnalyze} style={{ marginBottom: "2rem" }}>
        <div className="grid-2">
          <div className="form-group">
            <label>Current Job Title</label>
            <input required type="text" className="form-control" placeholder="e.g., Data Entry Operator" value={role} onChange={e => setRole(e.target.value)} />
          </div>
          <div className="form-group">
            <label>City</label>
            <input type="text" className="form-control" placeholder="e.g., Mumbai" value={city} onChange={e => setCity(e.target.value)} />
          </div>
        </div>
        <div className="grid-2">
          <div className="form-group">
            <label>Years of Experience</label>
            <input type="number" min="0" max="40" className="form-control" value={exp} onChange={e => setExp(parseInt(e.target.value))} />
          </div>
        </div>
        <div className="form-group">
          <label>Describe your daily work & tools used (100-200 words)</label>
          <textarea required className="form-control" rows="4" placeholder="I work with Excel, generate reports and do basic data entry." value={writeUp} onChange={e => setWriteUp(e.target.value)}></textarea>
        </div>
        <button type="submit" className="btn btn-primary" disabled={loading}>
          {loading ? "Analyzing via NLP..." : "Analyze My Career Risk & Skills"}
        </button>
      </form>

      {analyzed && results && (
        <div style={{ animation: "fadeIn 0.5s" }}>
          <hr style={{ borderTop: "1px solid var(--border)", margin: "2rem 0" }} />
          <h3 style={{ marginBottom: "1.5rem" }}>💡 Intelligence Results</h3>

          <div className="grid-2" style={{ marginBottom: "1.5rem" }}>
            <div style={{ background: results.risk_assessment.risk_score > 60 ? "#fef2f2" : "#ecfdf5", padding: "1.5rem", borderRadius: "8px", border: `1px solid ${results.risk_assessment.risk_score > 60 ? '#ef4444' : '#10b981'}` }}>
              <h4 style={{ color: results.risk_assessment.risk_score > 60 ? "#991b1b" : "#065f46" }}>
                AI Risk Score: {results.risk_assessment.risk_score} / 100
              </h4>
              <p style={{ marginTop: "0.5rem", fontSize: "0.9rem" }}>{results.risk_assessment.analysis}</p>
            </div>
            <div style={{ background: "#fffbeb", padding: "1.5rem", borderRadius: "8px", border: "1px solid #f59e0b" }}>
              <h4 style={{ color: "#92400e" }}>Market Demand: {results.market_demand_summary.demand}</h4>
              <p style={{ marginTop: "0.5rem", fontSize: "0.9rem" }}>{results.market_demand_summary.insight}</p>
            </div>
          </div>

          <div style={{ marginBottom: "2rem" }}>
            <strong>Skills Extracted (via SpaCy NLP):</strong>
            <div className="skills-list">
              {results.extracted_skills.length > 0 ? results.extracted_skills.map((s, i) => (
                <span key={i} className="skill-item">{s}</span>
              )) : <span className="skill-item">No core skills found</span>}
            </div>
          </div>

          <h3 style={{ marginBottom: "1rem" }}>🗺️ Recommended Reskilling Path</h3>
          <p style={{ marginBottom: "1rem" }}>Transition pathway: <b>{results.transition_path}</b></p>

          <ul className="reskill-path">
            {results.recommended_courses.map((c, i) => (
              <li key={i}>
                <strong>Module {i + 1}: {c.course_name}</strong> ({c.duration_weeks} Weeks)
                <br />
                <span style={{ color: "var(--text-muted)", fontSize: "0.9rem" }}>Provider: {c.provider} | Covers: {c.skills_covered}</span>
                <br />
                <a href={c.url} target="_blank" rel="noreferrer" style={{ color: "var(--primary)", fontSize: "0.85rem", textDecoration: "none" }}>Go to Course →</a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

function TabChatbot() {
  const [messages, setMessages] = useState([
    { role: 'assistant', content: "Hello! I am your AI Career Advisor powered by FastAPI. Ask me: 'Is my job safe from AI?'" }
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSend = async () => {
    if (!input.trim()) return;

    setMessages([...messages, { role: 'user', content: input }]);
    const userMsg = input;
    setInput("");
    setLoading(true);

    try {
      const response = await fetch(`${API_BASE}/api/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: userMsg }),
      });
      const data = await response.json();
      setMessages(prev => [...prev, { role: 'assistant', content: data.reply }]);
    } catch (e) {
      setMessages(prev => [...prev, { role: 'assistant', content: "Sorry, I am offline. Please run the FastAPI server on port 8000." }]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="card chat-container">
      <h2 className="card-title">AI Career Chatbot 🤖</h2>
      <p style={{ marginBottom: "1rem", color: "var(--text-muted)", borderBottom: "1px solid var(--border)", paddingBottom: "1rem" }}>Ask about job risks, learning paths, or career transitions.</p>

      <div className="chat-messages">
        {messages.map((m, i) => (
          <div key={i} className={`message ${m.role}`}>
            {m.content}
          </div>
        ))}
        {loading && <div className="message assistant"><span style={{ opacity: 0.5 }}>Thinking...</span></div>}
      </div>

      <div className="chat-input" style={{ marginTop: "auto" }}>
        <input
          type="text"
          className="form-control"
          placeholder="E.g., What skills should I learn to transition to Data Science?"
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && handleSend()}
          disabled={loading}
        />
        <button className="btn btn-primary" onClick={handleSend} disabled={loading}>Send</button>
      </div>
    </div>
  );
}

function App() {
  const [activeTab, setActiveTab] = useState('hiring');
  const [dashboardData, setDashboardData] = useState(null);
  const [loadingData, setLoadingData] = useState(true);

  const fetchDashboardData = (refresh = false) => {
    setLoadingData(true);
    fetch(`${API_BASE}/api/dashboard-data${refresh ? '?refresh=true' : ''}`)
      .then(res => res.json())
      .then(data => {
        setDashboardData(data);
        setLoadingData(false);
      })
      .catch(err => {
        console.error("Failed to load dashboard data:", err);
        setLoadingData(false);
      });
  };

  React.useEffect(() => {
    fetchDashboardData();
  }, []);

  return (
    <div className="app-container">
      <div className="header">
        <h1>🔮 Skills Mirage</h1>
        <p>Workforce Intelligence Platform connecting live job market signals to worker career decisions.</p>

        {dashboardData && dashboardData.source && (
          <div style={{ marginTop: "1rem", display: "flex", gap: "1rem", alignItems: "center", justifyContent: "center", flexWrap: "wrap" }}>
            <div style={{ background: "rgba(255,255,255,0.1)", padding: "0.5rem 1rem", borderRadius: "20px", fontSize: "0.85rem" }}>
              🟢 Live Data Source: <b>{dashboardData.source}</b> | Analyzed: <b>{dashboardData.total_analyzed} jobs</b>
            </div>
            <button
              onClick={() => fetchDashboardData(true)}
              className="btn btn-primary"
              style={{ padding: "0.3rem 1rem", fontSize: "0.85rem", opacity: loadingData ? 0.7 : 1 }}
              disabled={loadingData}
            >
              {loadingData ? "Refreshing..." : "🔄 Refresh Live Data"}
            </button>
          </div>
        )}
      </div>

      <div className="tabs">
        <button onClick={() => setActiveTab('hiring')} className={`tab ${activeTab === 'hiring' ? 'active' : ''}`}>
          <Briefcase size={18} /> Job Market
        </button>
        <button onClick={() => setActiveTab('skills')} className={`tab ${activeTab === 'skills' ? 'active' : ''}`}>
          <Brain size={18} /> Skills Intel
        </button>
        <button onClick={() => setActiveTab('risk')} className={`tab ${activeTab === 'risk' ? 'active' : ''}`}>
          <ShieldAlert size={18} /> AI Risk
        </button>
        <button onClick={() => setActiveTab('worker')} className={`tab ${activeTab === 'worker' ? 'active' : ''}`}>
          <UserCheck size={18} /> Worker Engine
        </button>
        <button onClick={() => setActiveTab('chatbot')} className={`tab ${activeTab === 'chatbot' ? 'active' : ''}`}>
          <MessageSquare size={18} /> Chatbot
        </button>
      </div>

      <main>
        {loadingData ? (
          <div style={{ textAlign: "center", padding: "4rem", color: "var(--text-muted)" }}>
            <h3>Loading live market data via Apify...</h3>
            <p>This may take up to 30 seconds if scraping fresh.</p>
          </div>
        ) : (
          <>
            {activeTab === 'hiring' && <TabHiring data={dashboardData} />}
            {activeTab === 'skills' && <TabSkills data={dashboardData} />}
            {activeTab === 'risk' && <TabRisk data={dashboardData} />}
            {activeTab === 'worker' && <TabWorker />}
            {activeTab === 'chatbot' && <TabChatbot />}
          </>
        )}
      </main>
    </div>
  );
}

export default App;
