import { useState, useEffect } from 'react';
import { 
  LayoutDashboard, 
  Users, 
  BarChart3, 
  Network, 
  Sun, 
  Moon, 
  Menu,
  X
} from 'lucide-react';
import { employeesData } from './data/employeeData';
import type { Employee } from './data/employeeData';
import { DashboardHome } from './components/DashboardHome';
import { EmployeeGrid } from './components/EmployeeGrid';
import { AnalyticsView } from './components/AnalyticsView';
import { OrgChart } from './components/OrgChart';

function App() {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'employees' | 'analytics' | 'org-chart'>('dashboard');
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    const saved = localStorage.getItem('theme');
    return saved === 'light' || saved === 'dark' ? saved : 'dark';
  });
  const [selectedEmployee, setSelectedEmployee] = useState<Employee | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Sync theme to document body class
  useEffect(() => {
    localStorage.setItem('theme', theme);
    const body = document.body;
    if (theme === 'dark') {
      body.classList.remove('theme-light');
      body.classList.add('theme-dark');
    } else {
      body.classList.remove('theme-dark');
      body.classList.add('theme-light');
    }
  }, [theme]);

  // Update document title for SEO / browser compliance
  useEffect(() => {
    const titleMap = {
      'dashboard': 'Dashboard | FactWise Employee Hub',
      'employees': 'Directory | FactWise Employee Hub',
      'analytics': 'Analytics | FactWise Employee Hub',
      'org-chart': 'Org Structure | FactWise Employee Hub'
    };
    document.title = titleMap[activeTab];

    // Dynamic description tag (SEO Best Practices)
    let metaDesc = document.querySelector('meta[name="description"]');
    if (!metaDesc) {
      metaDesc = document.createElement('meta');
      metaDesc.setAttribute('name', 'description');
      document.head.appendChild(metaDesc);
    }
    metaDesc.setAttribute('content', `FactWise client-side dashboard representing employee details, metrics, and organization structure for the ${activeTab} view.`);
  }, [activeTab]);

  const toggleTheme = () => {
    setTheme(prev => (prev === 'light' ? 'dark' : 'light'));
  };

  const selectEmployeeAndNavToGrid = (emp: Employee) => {
    setSelectedEmployee(emp);
    setActiveTab('employees');
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <DashboardHome employees={employeesData} onViewEmployee={selectEmployeeAndNavToGrid} />;
      case 'employees':
        return (
          <EmployeeGrid 
            employees={employeesData} 
            selectedEmployee={selectedEmployee}
            setSelectedEmployee={setSelectedEmployee}
          />
        );
      case 'analytics':
        return <AnalyticsView employees={employeesData} />;
      case 'org-chart':
        return <OrgChart employees={employeesData} onViewEmployee={selectEmployeeAndNavToGrid} />;
      default:
        return <DashboardHome employees={employeesData} onViewEmployee={selectEmployeeAndNavToGrid} />;
    }
  };

  const getPageTitle = () => {
    switch (activeTab) {
      case 'dashboard': return 'Executive Dashboard';
      case 'employees': return 'Employee Directory';
      case 'analytics': return 'Corporate Analytics';
      case 'org-chart': return 'Organization Tree';
      default: return 'FactWise Hub';
    }
  };

  const getPageSubtitle = () => {
    switch (activeTab) {
      case 'dashboard': return 'High-level business aggregates and metrics breakdown.';
      case 'employees': return 'Interactive directory with tabular sorting, filters, and export.';
      case 'analytics': return 'Insightful visualizations regarding salary and skill distributions.';
      case 'org-chart': return 'Interactive chain-of-command structural hierarchy mapping.';
      default: return '';
    }
  };

  return (
    <div className="app-container">
      {/* Mobile Drawer Overlay */}
      {sidebarOpen && (
        <div 
          style={{
            position: 'fixed',
            top: 0, left: 0, right: 0, bottom: 0,
            backgroundColor: 'rgba(0,0,0,0.5)',
            zIndex: 99,
          }}
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar Navigation */}
      <aside className={`sidebar ${sidebarOpen ? 'open' : ''}`}>
        <div className="sidebar-logo">
          <div className="logo-icon">FW</div>
          <span className="logo-text">FactWise Hub</span>
          <button 
            style={{ marginLeft: 'auto', background: 'none', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer' }}
            className="menu-toggle"
            onClick={() => setSidebarOpen(false)}
          >
            <X size={20} />
          </button>
        </div>

        <ul className="sidebar-menu">
          <li>
            <div 
              className={`menu-item ${activeTab === 'dashboard' ? 'active' : ''}`}
              onClick={() => { setActiveTab('dashboard'); setSidebarOpen(false); }}
            >
              <LayoutDashboard />
              <span>Dashboard</span>
            </div>
          </li>
          <li>
            <div 
              className={`menu-item ${activeTab === 'employees' ? 'active' : ''}`}
              onClick={() => { setActiveTab('employees'); setSidebarOpen(false); }}
            >
              <Users />
              <span>Employees</span>
            </div>
          </li>
          <li>
            <div 
              className={`menu-item ${activeTab === 'analytics' ? 'active' : ''}`}
              onClick={() => { setActiveTab('analytics'); setSidebarOpen(false); }}
            >
              <BarChart3 />
              <span>Analytics</span>
            </div>
          </li>
          <li>
            <div 
              className={`menu-item ${activeTab === 'org-chart' ? 'active' : ''}`}
              onClick={() => { setActiveTab('org-chart'); setSidebarOpen(false); }}
            >
              <Network />
              <span>Organization Tree</span>
            </div>
          </li>
        </ul>

        <div className="sidebar-footer">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
              Theme: {theme === 'dark' ? 'Dark' : 'Light'}
            </span>
            <button className="theme-toggle-btn" onClick={toggleTheme} aria-label="Toggle theme">
              {theme === 'dark' ? <Sun /> : <Moon />}
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="main-wrapper">
        <header className="header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <button 
              className="menu-toggle"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open navigation sidebar"
            >
              <Menu size={24} />
            </button>
            <div className="header-title-section">
              <h1 className="header-title">{getPageTitle()}</h1>
              <span className="header-subtitle">{getPageSubtitle()}</span>
            </div>
          </div>

          <div className="header-actions">
            {/* Minimal profile badge */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <div 
                style={{ 
                  width: '36px', 
                  height: '36px', 
                  borderRadius: '50%', 
                  background: 'linear-gradient(135deg, #a855f7, #6366f1)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#fff',
                  fontWeight: 600,
                  fontSize: '0.85rem'
                }}
              >
                AD
              </div>
              <span style={{ fontSize: '0.875rem', fontWeight: 500, color: 'var(--text-primary)' }} className="menu-toggle">
                Admin
              </span>
            </div>
          </div>
        </header>

        <main className="content-body">
          {renderContent()}
        </main>
      </div>
    </div>
  );
}

export default App;
