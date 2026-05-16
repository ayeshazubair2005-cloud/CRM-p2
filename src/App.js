import React, { useState } from 'react';
import './App.css';

// --- DATA SOURCE ---
const SAMPLE_LEADS = [
  { id: 1, name: "Alex Rivera", company: "TechCorp", status: "Qualified", value: 12000, img: "https://i.pravatar.cc/150?u=1" },
  { id: 2, name: "Sarah Chen", company: "Startup.io", status: "New", value: 4500, img: "https://i.pravatar.cc/150?u=2" },
  { id: 3, name: "Jordan Smith", company: "Global Ltd", status: "Contacted", value: 28000, img: "https://i.pravatar.cc/150?u=3" },
  { id: 4, name: "Maria Garcia", company: "Design Co", status: "Closed", value: 9200, img: "https://i.pravatar.cc/150?u=4" },
];

// ==========================================
// PAGE 1: DASHBOARD VIEW
// ==========================================
const DashboardView = () => (
  <div className="page-fade-in">
    <header className="main-header">
      <div>
        <h1>Revenue Overview</h1>
        <p className="subtitle">Welcome back, Admin. Here is today's execution report.</p>
      </div>
      <button className="gradient-btn">+ Quick Action</button>
    </header>

    <div className="stats-row">
      <div className="glass-card stat">
        <span>Current Pipeline</span>
        <h2>$53,700</h2>
        <div className="progress-bar"><div className="fill" style={{width: '65%'}}></div></div>
      </div>
      <div className="glass-card stat">
        <span>Conversion Rate</span>
        <h2>14.2%</h2>
        <div className="tag positive">↑ 2.4%</div>
      </div>
      <div className="glass-card stat">
        <span>Target Attainment</span>
        <h2>88.5%</h2>
        <div className="progress-bar"><div className="fill" style={{width: '88.5%'}}></div></div>
      </div>
    </div>

    <div className="glass-card chart-placeholder">
      <h3>Sales Performance Trend</h3>
      <div className="visual-bars">
        {[40, 70, 45, 90, 65, 80, 50, 95, 60].map((h, i) => (
          <div key={i} className="bar" style={{height: `${h}%`}}></div>
        ))}
      </div>
    </div>
  </div>
);

// ==========================================
// PAGE 2: LEAD MANAGEMENT VIEW
// ==========================================
const LeadsView = ({ leads }) => (
  <div className="page-fade-in">
    <header className="main-header">
      <div>
        <h1>Lead Directory</h1>
        <p className="subtitle">Manage, track, and route active system opportunities.</p>
      </div>
      <button className="gradient-btn">+ Create Lead</button>
    </header>

    <div className="glass-card table-section">
      <table>
        <thead>
          <tr>
            <th>Lead Profile</th>
            <th>Account / Company</th>
            <th>Deal Stage</th>
            <th>Forecast Value</th>
          </tr>
        </thead>
        <tbody>
          {leads.map(lead => (
            <tr key={lead.id}>
              <td className="user-cell">
                <img src={lead.img} alt="" />
                <div className="cell-meta">
                  <strong>{lead.name}</strong>
                </div>
              </td>
              <td>{lead.company}</td>
              <td><span className={`p-badge ${lead.status.toLowerCase()}`}>{lead.status}</span></td>
              <td className="value-text">${lead.value.toLocaleString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);

// ==========================================
// PAGE 3: ANALYTICS & REPORTS VIEW
// ==========================================
const AnalyticsView = () => (
  <div className="page-fade-in">
    <header className="main-header">
      <div>
        <h1>System Analytics</h1>
        <p className="subtitle">Data-driven performance tracking across active channels.</p>
      </div>
    </header>

    <div className="analytics-grid">
      <div className="glass-card report-card">
        <h3>Acquisition Channels</h3>
        <div className="channel-row">
          <span>Inbound Marketing</span>
          <strong>52%</strong>
        </div>
        <div className="channel-row">
          <span>Outbound Sales</span>
          <strong>28%</strong>
        </div>
        <div className="channel-row">
          <span>Referrals</span>
          <strong>20%</strong>
        </div>
      </div>

      <div className="glass-card report-card">
        <h3>Win/Loss Ratio</h3>
        <div className="ratio-display">
          <div className="ratio-segment win" style={{width: '74%'}}>74% Wins</div>
          <div className="ratio-segment loss" style={{width: '26%'}}>26%</div>
        </div>
      </div>
    </div>
  </div>
);

// ==========================================
// MAIN APPLICATION COMPONENT (ROUTER)
// ==========================================
function App() {
  const [currentPage, setCurrentPage] = useState('dashboard');

  const renderActivePage = () => {
    switch (currentPage) {
      case 'dashboard': return <DashboardView />;
      case 'leads': return <LeadsView leads={SAMPLE_LEADS} />;
      case 'analytics': return <AnalyticsView />;
      default: return <DashboardView />;
    }
  };

  return (
    <div className="premium-dashboard">
      {/* Sidebar Navigation */}
      <div className="glass-sidebar">
        <div className="logo">N<span>X</span></div>
        <div className="nav-links">
          <button 
            className={`n-link ${currentPage === 'dashboard' ? 'active' : ''}`} 
            onClick={() => setCurrentPage('dashboard')}
            title="Dashboard"
          >
            🏠
          </button>
          <button 
            className={`n-link ${currentPage === 'leads' ? 'active' : ''}`} 
            onClick={() => setCurrentPage('leads')}
            title="Leads"
          >
            👥
          </button>
          <button 
            className={`n-link ${currentPage === 'analytics' ? 'active' : ''}`} 
            onClick={() => setCurrentPage('analytics')}
            title="Analytics"
          >
            📊
          </button>
        </div>
      </div>

      {/* Main Content Viewport */}
      <main className="content-area">
        {renderActivePage()}
      </main>
    </div>
  );
}

export default App;