import React from 'react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  ResponsiveContainer,
  Cell
} from 'recharts';
import { MetricCards } from './MetricCards';
import type { Employee } from '../data/employeeData';
import { Star, Award } from 'lucide-react';

interface DashboardHomeProps {
  employees: Employee[];
  onViewEmployee: (employee: Employee) => void;
}

export const DashboardHome: React.FC<DashboardHomeProps> = ({ employees, onViewEmployee }) => {
  // Calculate department stats
  const departments = Array.from(new Set(employees.map(e => e.department)));
  const deptData = departments.map(dept => {
    const deptEmps = employees.filter(e => e.department === dept);
    const avgRating = deptEmps.reduce((sum, e) => sum + e.performanceRating, 0) / deptEmps.length;
    return {
      department: dept,
      Headcount: deptEmps.length,
      'Avg Rating': parseFloat(avgRating.toFixed(2))
    };
  });

  // Get top performing employees (rating >= 4.5) sorted by rating
  const topPerformers = [...employees]
    .filter(e => e.performanceRating >= 4.5)
    .sort((a, b) => b.performanceRating - a.performanceRating)
    .slice(0, 5);

  const colors = ['#6366f1', '#10b981', '#f59e0b', '#a855f7', '#ef4444', '#06b6d4'];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '32px', width: '100%' }}>
      {/* Metrics Row */}
      <MetricCards employees={employees} />

      {/* Dashboard Grid */}
      <div className="dashboard-grid">
        {/* Department Statistics Chart */}
        <div className="panel-card">
          <div className="panel-header">
            <h3 className="panel-title">Department Distribution &amp; Performance</h3>
          </div>
          <div style={{ width: '100%', height: '320px', minHeight: '320px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={deptData}
                margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" />
                <XAxis 
                  dataKey="department" 
                  stroke="var(--text-secondary)"
                  tick={{ fill: 'var(--text-secondary)', fontSize: 12 }} 
                />
                <YAxis 
                  stroke="var(--text-secondary)"
                  tick={{ fill: 'var(--text-secondary)', fontSize: 12 }}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'var(--bg-secondary)',
                    borderColor: 'var(--border-color)',
                    color: 'var(--text-primary)',
                    borderRadius: '8px',
                  }}
                  itemStyle={{ color: 'var(--text-primary)' }}
                />
                <Legend 
                  wrapperStyle={{ paddingTop: '10px' }}
                />
                <Bar dataKey="Headcount" fill="var(--accent-primary)" radius={[4, 4, 0, 0]}>
                  {deptData.map((_entry, index) => (
                    <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
                  ))}
                </Bar>
                <Bar dataKey="Avg Rating" fill="#a855f7" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Top Performers Card */}
        <div className="panel-card">
          <div className="panel-header">
            <h3 className="panel-title" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Award size={20} color="var(--accent-primary)" />
              Top Performers
            </h3>
          </div>
          <div style={{ overflowX: 'auto', width: '100%' }}>
            <table className="summary-table">
              <thead>
                <tr>
                  <th>Employee</th>
                  <th style={{ textAlign: 'center' }}>Rating</th>
                </tr>
              </thead>
              <tbody>
                {topPerformers.map(emp => {
                  // Generate custom random soft gradient for avatar
                  const initials = `${emp.firstName[0]}${emp.lastName[0]}`;
                  const colorsList = [
                    'linear-gradient(135deg, #6366f1, #a855f7)',
                    'linear-gradient(135deg, #10b981, #059669)',
                    'linear-gradient(135deg, #f59e0b, #d97706)',
                    'linear-gradient(135deg, #ec4899, #db2777)',
                    'linear-gradient(135deg, #06b6d4, #0891b2)'
                  ];
                  const avatarBg = colorsList[emp.id % colorsList.length];

                  return (
                    <tr key={emp.id}>
                      <td>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                          <div className="avatar-badge" style={{ background: avatarBg, width: '28px', height: '28px', fontSize: '0.75rem' }}>
                            {initials}
                          </div>
                          <div style={{ display: 'flex', flexDirection: 'column' }}>
                            <span 
                              className="employee-name-link" 
                              onClick={() => onViewEmployee(emp)}
                              style={{ fontSize: '0.875rem' }}
                            >
                              {emp.firstName} {emp.lastName}
                            </span>
                            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                              {emp.position}
                            </span>
                          </div>
                        </div>
                      </td>
                      <td style={{ textAlign: 'center' }}>
                        <div className="rating-pill rating-excellent" style={{ padding: '2px 8px', fontSize: '0.75rem' }}>
                          <Star size={10} fill="var(--accent-success)" stroke="none" />
                          {emp.performanceRating}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};
