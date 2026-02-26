import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getDashboardStats } from '../../services/api';
import './Dashboard.css';

const Dashboard = () => {
  const navigate = useNavigate();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDashboard();
  }, []);

  const loadDashboard = async () => {
    try {
      const data = await getDashboardStats();
      setStats(data);
    } catch (error) {
      console.error('Failed to load dashboard:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p>Loading dashboard...</p>
      </div>
    );
  }

  return (
    <div className="dashboard-container">
      <div className="dashboard-welcome">
        <h2>Welcome back!</h2>
        <p>Here's an overview of your prescription safety system</p>
      </div>

      <div className="dashboard-grid">
        <div className="dashboard-card recent-activity">
          <h3>Recent Activity</h3>
          <div className="activity-list">
            {stats?.recentActivity?.map((activity, index) => (
              <div key={index} className="activity-item">
                <div 
                  className="activity-dot"
                  style={{ background: activity.type === 'alert' ? '#dc2626' : '#10b981' }}
                />
                <div className="activity-content">
                  <p className="activity-text">{activity.message}</p>
                  <span className="activity-time">{activity.time}</span>
                </div>
              </div>
            )) || (
              <p className="empty-activity">No recent activity</p>
            )}
          </div>
        </div>

        <div className="dashboard-card quick-actions">
          <h3>Quick Actions</h3>
          <div className="action-buttons-grid">
            <button
              className="action-card"
              onClick={() => navigate('/patients')}
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
                <circle cx="9" cy="7" r="4"/>
                <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
                <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
              </svg>
              <span>View Patients</span>
            </button>

            <button
              className="action-card"
              onClick={() => navigate('/check')}
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
                <polyline points="22 4 12 14.01 9 11.01"/>
              </svg>
              <span>Check Prescription</span>
            </button>

            <button className="action-card">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="4" y="4" width="16" height="16" rx="2" ry="2"/>
                <rect x="9" y="9" width="6" height="6"/>
              </svg>
              <span>Drug Database</span>
            </button>

            <button className="action-card">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="12" y1="20" x2="12" y2="10"/>
                <line x1="18" y1="20" x2="18" y2="4"/>
                <line x1="6" y1="20" x2="6" y2="16"/>
              </svg>
              <span>View Analytics</span>
            </button>
          </div>
        </div>
      </div>

      <div className="risk-overview-card">
        <h3>Risk Level Distribution</h3>
        <div className="risk-bars-horizontal">
          <div className="risk-bar-horizontal">
            <div className="risk-bar-label">
              <span className="risk-dot" style={{ background: '#16a34a' }}></span>
              <span>Low Risk</span>
            </div>
            <div className="risk-bar-progress">
              <div 
                className="risk-bar-fill-horizontal" 
                style={{ width: `${stats?.riskDistribution?.low || 65}%`, background: '#16a34a' }}
              />
            </div>
            <span className="risk-bar-percentage">{stats?.riskDistribution?.low || 65}%</span>
          </div>

          <div className="risk-bar-horizontal">
            <div className="risk-bar-label">
              <span className="risk-dot" style={{ background: '#eab308' }}></span>
              <span>Moderate Risk</span>
            </div>
            <div className="risk-bar-progress">
              <div 
                className="risk-bar-fill-horizontal" 
                style={{ width: `${stats?.riskDistribution?.moderate || 25}%`, background: '#eab308' }}
              />
            </div>
            <span className="risk-bar-percentage">{stats?.riskDistribution?.moderate || 25}%</span>
          </div>

          <div className="risk-bar-horizontal">
            <div className="risk-bar-label">
              <span className="risk-dot" style={{ background: '#ea580c' }}></span>
              <span>High Risk</span>
            </div>
            <div className="risk-bar-progress">
              <div 
                className="risk-bar-fill-horizontal" 
                style={{ width: `${stats?.riskDistribution?.high || 8}%`, background: '#ea580c' }}
              />
            </div>
            <span className="risk-bar-percentage">{stats?.riskDistribution?.high || 8}%</span>
          </div>

          <div className="risk-bar-horizontal">
            <div className="risk-bar-label">
              <span className="risk-dot" style={{ background: '#dc2626' }}></span>
              <span>Critical Risk</span>
            </div>
            <div className="risk-bar-progress">
              <div 
                className="risk-bar-fill-horizontal" 
                style={{ width: `${stats?.riskDistribution?.critical || 2}%`, background: '#dc2626' }}
              />
            </div>
            <span className="risk-bar-percentage">{stats?.riskDistribution?.critical || 2}%</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
