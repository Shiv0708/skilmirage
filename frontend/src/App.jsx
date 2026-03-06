import React, { useState } from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
  LineChart, Line, ScatterChart, Scatter, ZAxis
} from 'recharts';
import { Briefcase, Brain, ShieldAlert, UserCheck, MessageSquare } from 'lucide-react';

// --- MOCK DATA ---
const cityData = [
  { name: 'Bangalore', value: 8500 },
  { name: 'Hyderabad', value: 6200 },
  { name: 'Pune', value: 4800 },
  { name: 'Chennai', value: 4100 },
  { name: 'Mumbai', value: 3900 }
];

const growthData = [
  { month: 'Jan', 'AI/Tech': 1000, 'Admin': 2000 },
  { month: 'Feb', 'AI/Tech': 1200, 'Admin': 1900 },
  { month: 'March', 'AI/Tech': 1500, 'Admin': 1750 },
  { month: 'April', 'AI/Tech': 1800, 'Admin': 1600 },
  { month: 'May', 'AI/Tech': 2200, 'Admin': 1400 },
  { month: 'June', 'AI/Tech': 2700, 'Admin': 1100 }
];

const skillsData = [
  { skill: 'Python', demand: 95, status: 'Rising', color: '#10b981' },
  { skill: 'Machine Learning', demand: 98, status: 'Rising', color: '#10b981' },
  { skill: 'Data Science', demand: 90, status: 'Rising', color: '#10b981' },
  { skill: 'SQL', demand: 85, status: 'Rising', color: '#10b981' },
  { skill: 'Communication', demand: 60, status: 'Stable', color: '#f59e0b' },
  { skill: 'Excel', demand: 40, status: 'Stable', color: '#f59e0b' },
  { skill: 'Customer Service', demand: 45, status: 'Declining', color: '#ef4444' },
  { skill: 'Data Entry', demand: 15, status: 'Declining', color: '#ef4444' },
];

const riskData = [
  { job: 'Data Entry Operator', risk: 85 },
  { job: 'Customer Support', risk: 75 },
  { job: 'HR Executive', risk: 40 },
  { job: 'Software Engineer', risk: 20 },
  { job: 'Data Scientist', risk: 10 },
].sort((a, b) => b.risk - a.risk);

const courses = [
  { name: "Python for Data Science", provider: "NPTEL", skills: "Python, Data Science", duration: "8 Weeks" },
  { name: "SQL for Data Analysis", provider: "SWAYAM", skills: "SQL, Data Analysis", duration: "4 Weeks" },
  { name: "Power BI Visualization", provider: "PMKVY", skills: "Power BI", duration: "6 Weeks" }
];
// --- END MOCK DATA ---

function TabHiring() {
  return (
    <div className="card">
      <h2 className="card-title">Live Hiring Trends</h2>
      <p style={{marginBottom: "1.5rem", color: "var(--text-muted)"}}>Monitor job market growth across India based on scraped LinkedIn and Naukri data.</p>
      
      <div className="grid-2">
        <div>
          <h3 style={{marginBottom: "1rem"}}>Active Tech & Core Jobs by City</h3>
          <div style={{height: "300px"}}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={cityData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="value" fill="var(--primary)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div>
          <h3 style={{marginBottom: "1rem"}}>Job Growth Trends by Sector</h3>
          <div style={{height: "300px"}}>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={growthData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="AI/Tech" stroke="var(--primary)" strokeWidth={3} />
                <Line type="monotone" dataKey="Admin" stroke="var(--danger)" strokeWidth={3} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}

function TabSkills() {
  const rising = skillsData.filter(s => s.status === 'Rising').slice(0, 4);
  const stable = skillsData.filter(s => s.status === 'Stable').slice(0, 4);
  const declining = skillsData.filter(s => s.status === 'Declining').slice(0, 4);

  return (
    <div className="card">
      <h2 className="card-title">Skills Intelligence</h2>
      <p style={{marginBottom: "1.5rem", color: "var(--text-muted)"}}>Most demanded skills extracted live from job descriptions.</p>
      
      <div className="grid-3" style={{marginBottom: "2rem"}}>
        <div style={{background: "#ecfdf5", padding: "1rem", borderRadius: "8px", border: "1px solid #10b981"}}>
          <h3 style={{color: "#065f46", marginBottom: "1rem"}}>📈 Top Rising Skills</h3>
          <ul>
            {rising.map(s => <li key={s.skill}><b>{s.skill}</b> (Score: {s.demand})</li>)}
          </ul>
        </div>
        <div style={{background: "#fffbeb", padding: "1rem", borderRadius: "8px", border: "1px solid #f59e0b"}}>
          <h3 style={{color: "#92400e", marginBottom: "1rem"}}>⚖️ Stable Skills</h3>
          <ul>
            {stable.map(s => <li key={s.skill}><b>{s.skill}</b> (Score: {s.demand})</li>)}
          </ul>
        </div>
        <div style={{background: "#fef2f2", padding: "1rem", borderRadius: "8px", border: "1px solid #ef4444"}}>
          <h3 style={{color: "#991b1b", marginBottom: "1rem"}}>📉 Declining Skills</h3>
          <ul>
            {declining.map(s => <li key={s.skill}><b>{s.skill}</b> (Score: {s.demand})</li>)}
          </ul>
        </div>
      </div>

      <div style={{height: "300px"}}>
        <ResponsiveContainer width="100%" height="100%">
          <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
            <CartesianGrid />
            <XAxis dataKey="skill" type="category" name="Skill" />
            <YAxis dataKey="demand" type="number" name="Demand Score" />
            <ZAxis range={[100, 1000]} />
            <Tooltip cursor={{ strokeDasharray: '3 3' }} />
            <Scatter name="Skills" data={skillsData} fill="#8884d8">
              {skillsData.map((entry, index) => (
                <cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Scatter>
          </ScatterChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

function TabRisk() {
  return (
    <div className="card">
      <h2 className="card-title">AI Vulnerability Index</h2>
      <p style={{marginBottom: "1.5rem", color: "var(--text-muted)"}}>Analyze the automation risk of different job roles based on market signals.</p>
      
      <div style={{height: "400px"}}>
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
  const [role, setRole] = useState("");

  const handleAnalyze = (e) => {
    e.preventDefault();
    setAnalyzed(true);
  };

  return (
    <div className="card">
      <h2 className="card-title">Worker Intelligence Engine</h2>
      <p style={{marginBottom: "1.5rem", color: "var(--text-muted)"}}>Find your personal automation risk and get a tailored reskilling path.</p>
      
      <form onSubmit={handleAnalyze} style={{marginBottom: "2rem"}}>
        <div className="grid-2">
          <div className="form-group">
            <label>Current Job Title</label>
            <input required type="text" className="form-control" placeholder="e.g., Data Entry Operator" value={role} onChange={e => setRole(e.target.value)} />
          </div>
          <div className="form-group">
            <label>City</label>
            <input type="text" className="form-control" placeholder="e.g., Mumbai" />
          </div>
        </div>
        <div className="form-group">
          <label>Describe your daily work & tools used (100-200 words)</label>
          <textarea required className="form-control" rows="4" placeholder="I work with Excel, generate reports and do basic data entry."></textarea>
        </div>
        <button type="submit" className="btn btn-primary">Analyze My Career Risk & Skills</button>
      </form>

      {analyzed && (
        <div style={{animation: "fadeIn 0.5s"}}>
          <hr style={{borderTop: "1px solid var(--border)", margin: "2rem 0"}} />
          <h3 style={{marginBottom: "1.5rem"}}>💡 Intelligence Results</h3>
          
          <div className="grid-2" style={{marginBottom: "1.5rem"}}>
            <div style={{background: "#fef2f2", padding: "1.5rem", borderRadius: "8px", border: "1px solid #ef4444"}}>
              <h4 style={{color: "#991b1b"}}>AI Risk Score: 75 / 100</h4>
              <p style={{marginTop: "0.5rem", fontSize: "0.9rem"}}>Analysis: Your role involves high repetition. Data entry and routine reporting tasks are heavily targeted by AI/RPA.</p>
            </div>
            <div style={{background: "#fffbeb", padding: "1.5rem", borderRadius: "8px", border: "1px solid #f59e0b"}}>
              <h4 style={{color: "#92400e"}}>Market Demand: Low (-15% YoY)</h4>
              <p style={{marginTop: "0.5rem", fontSize: "0.9rem"}}>Insight: The market is shifting from manual data entry to data analysis and automation engineering.</p>
            </div>
          </div>
          
          <div style={{marginBottom: "2rem"}}>
            <strong>Skills Extracted:</strong> 
            <div className="skills-list">
              <span className="skill-item">Excel</span>
              <span className="skill-item">Reporting</span>
              <span className="skill-item">Data Entry</span>
            </div>
          </div>

          <h3 style={{marginBottom: "1rem"}}>🗺️ Recommended Reskilling Path</h3>
          <p style={{marginBottom: "1rem"}}>Transition pathway: <b>{role}</b> → <b>Data Analyst / Operations Engineer</b></p>
          
          <ul className="reskill-path">
            {courses.map((c, i) => (
              <li key={i}>
                <strong>Module {i+1}: {c.name}</strong> ({c.duration})
                <br />
                <span style={{color: "var(--text-muted)", fontSize: "0.9rem"}}>Provider: {c.provider} | Covers: {c.skills}</span>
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
    { role: 'assistant', content: "Hello! I am your AI Career Advisor. Ask me: 'Is my job safe from AI?'" }
  ]);
  const [input, setInput] = useState("");

  const handleSend = () => {
    if (!input.trim()) return;
    
    setMessages([...messages, { role: 'user', content: input }]);
    const userMsg = input;
    setInput("");

    setTimeout(() => {
      let reply = "Based on live market trends, Python, Cloud infrastructure, and Data Analysis are highly demanded. I recommend reviewing our reskilling paths and trying courses from NPTEL or SWAYAM.";
      if (userMsg.toLowerCase().includes("safe") || userMsg.toLowerCase().includes("risk")) {
         reply = "Based on market data, roles involving routine manual tasks have high automation risk. I recommend analyzing your exact skills in the 'Worker Engine' tab and pivoting to roles like Business Operations or Data Analysis where soft skills and complex decision-making limit AI automation.";
      }
      setMessages(prev => [...prev, { role: 'assistant', content: reply }]);
    }, 1000);
  }

  return (
    <div className="card chat-container">
      <h2 className="card-title">AI Career Chatbot 🤖</h2>
      <p style={{marginBottom: "1rem", color: "var(--text-muted)", borderBottom: "1px solid var(--border)", paddingBottom: "1rem"}}>Ask about job risks, learning paths, or career transitions.</p>
      
      <div className="chat-messages">
        {messages.map((m, i) => (
          <div key={i} className={`message ${m.role}`}>
            {m.content}
          </div>
        ))}
      </div>
      
      <div className="chat-input" style={{marginTop: "auto"}}>
        <input 
          type="text" 
          className="form-control" 
          placeholder="E.g., What skills should I learn to transition to Data Science?" 
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && handleSend()}
        />
        <button className="btn btn-primary" onClick={handleSend}>Send</button>
      </div>
    </div>
  );
}

function App() {
  const [activeTab, setActiveTab] = useState('hiring');

  return (
    <div className="app-container">
      <div className="header">
        <h1>🔮 Skills Mirage</h1>
        <p>Workforce Intelligence Platform connecting live job market signals to worker career decisions.</p>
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
        {activeTab === 'hiring' && <TabHiring />}
        {activeTab === 'skills' && <TabSkills />}
        {activeTab === 'risk' && <TabRisk />}
        {activeTab === 'worker' && <TabWorker />}
        {activeTab === 'chatbot' && <TabChatbot />}
      </main>
    </div>
  );
}

export default App;
