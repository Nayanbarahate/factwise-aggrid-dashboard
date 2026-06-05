import React from 'react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Cell
} from 'recharts';
import type { Employee } from '../data/employeeData';

interface AnalyticsViewProps {
  employees: Employee[];
}

export const AnalyticsView: React.FC<AnalyticsViewProps> = ({ employees }) => {
  // 1. Calculate Salary Ranges
  const salaryRanges = [
    { name: '$50k - $75k', count: 0 },
    { name: '$75k - $100k', count: 0 },
    { name: '$100k - $125k', count: 0 },
    { name: '$125k - $150k', count: 0 },
    { name: '$150k+', count: 0 }
  ];

  employees.forEach(e => {
    if (e.salary < 75000) salaryRanges[0].count++;
    else if (e.salary < 100000) salaryRanges[1].count++;
    else if (e.salary < 125000) salaryRanges[2].count++;
    else if (e.salary < 150000) salaryRanges[3].count++;
    else salaryRanges[4].count++;
  });

  // 2. Average Salary by Department
  const departments = Array.from(new Set(employees.map(e => e.department)));
  const deptSalaryData = departments.map(dept => {
    const deptEmps = employees.filter(e => e.department === dept);
    const avgSalary = deptEmps.reduce((sum, e) => sum + e.salary, 0) / deptEmps.length;
    return {
      department: dept,
      'Avg Salary': Math.round(avgSalary)
    };
  });

  // 3. Skill Frequency count
  const skillCounts: { [key: string]: number } = {};
  employees.forEach(e => {
    e.skills.forEach(s => {
      skillCounts[s] = (skillCounts[s] || 0) + 1;
    });
  });

  const sortedSkills = Object.entries(skillCounts)
    .map(([skill, count]) => ({ skill, count }))
    .sort((a, b) => b.count - a.count);

  const colors = ['#6366f1', '#10b981', '#f59e0b', '#a855f7', '#ef4444', '#06b6d4'];

  return (
    <div className="analytics-grid">
      {/* Chart 1: Salary Distribution */}
      <div className="analytics-card">
        <div className="panel-header">
          <h3 className="panel-title">Salary Bracket Distribution</h3>
        </div>
        <div style={{ width: '100%', height: '280px' }}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={salaryRanges} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" />
              <XAxis dataKey="name" stroke="var(--text-secondary)" tick={{ fill: 'var(--text-secondary)', fontSize: 11 }} />
              <YAxis allowDecimals={false} stroke="var(--text-secondary)" tick={{ fill: 'var(--text-secondary)', fontSize: 11 }} />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'var(--bg-secondary)',
                  borderColor: 'var(--border-color)',
                  color: 'var(--text-primary)',
                  borderRadius: '8px'
                }}
              />
              <Bar dataKey="count" fill="var(--accent-primary)" radius={[4, 4, 0, 0]}>
                {salaryRanges.map((_entry, index) => (
                  <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Chart 2: Avg Salary by Department */}
      <div className="analytics-card">
        <div className="panel-header">
          <h3 className="panel-title">Average Salary by Department</h3>
        </div>
        <div style={{ width: '100%', height: '280px' }}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={deptSalaryData} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" />
              <XAxis dataKey="department" stroke="var(--text-secondary)" tick={{ fill: 'var(--text-secondary)', fontSize: 11 }} />
              <YAxis 
                stroke="var(--text-secondary)" 
                tick={{ fill: 'var(--text-secondary)', fontSize: 11 }}
                tickFormatter={(val) => `$${(val / 1000)}k`}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'var(--bg-secondary)',
                  borderColor: 'var(--border-color)',
                  color: 'var(--text-primary)',
                  borderRadius: '8px'
                }}
                formatter={(value: any) => [`$${Number(value).toLocaleString()}`, 'Avg Salary']}
              />
              <Bar dataKey="Avg Salary" fill="#10b981" radius={[4, 4, 0, 0]}>
                {deptSalaryData.map((_entry, index) => (
                  <Cell key={`cell-${index}`} fill={colors[(index + 1) % colors.length]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Skills Density Panel */}
      <div className="analytics-card" style={{ gridColumn: '1 / -1' }}>
        <div className="panel-header">
          <h3 className="panel-title">Skills Inventory Density</h3>
        </div>
        <div className="skills-analytics-list">
          {sortedSkills.map((item, idx) => {
            // Calculate percentage based on total employee headcount (20)
            const percentage = (item.count / employees.length) * 100;
            return (
              <div className="skill-row" key={idx}>
                <span className="skill-row-label">{item.skill}</span>
                <div className="skill-bar-container">
                  <div 
                    className="skill-bar-fill" 
                    style={{ 
                      width: `${percentage}%`,
                      background: `linear-gradient(to right, ${colors[idx % colors.length]}, var(--accent-primary))`
                    }}
                  />
                </div>
                <span className="skill-row-count">{item.count}</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
