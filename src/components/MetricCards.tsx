import React from 'react';
import { Users, DollarSign, Star, Briefcase } from 'lucide-react';
import type { Employee } from '../data/employeeData';

interface MetricCardsProps {
  employees: Employee[];
}

export const MetricCards: React.FC<MetricCardsProps> = ({ employees }) => {
  const totalEmployees = employees.length;
  
  const avgSalary = totalEmployees
    ? Math.round(employees.reduce((sum, e) => sum + e.salary, 0) / totalEmployees)
    : 0;

  const avgPerformance = totalEmployees
    ? (employees.reduce((sum, e) => sum + e.performanceRating, 0) / totalEmployees).toFixed(2)
    : '0.00';

  const totalProjects = employees.reduce((sum, e) => sum + e.projectsCompleted, 0);

  const metrics = [
    {
      title: 'Total Headcount',
      value: totalEmployees.toString(),
      icon: Users,
      color: '#6366f1', // Indigo
      bgGradient: 'linear-gradient(135deg, #6366f1, #818cf8)',
    },
    {
      title: 'Average Salary',
      value: `$${avgSalary.toLocaleString()}`,
      icon: DollarSign,
      color: '#10b981', // Emerald
      bgGradient: 'linear-gradient(135deg, #10b981, #34d399)',
    },
    {
      title: 'Average Performance',
      value: `${avgPerformance} / 5.0`,
      icon: Star,
      color: '#f59e0b', // Amber
      bgGradient: 'linear-gradient(135deg, #f59e0b, #fbbf24)',
    },
    {
      title: 'Projects Completed',
      value: totalProjects.toString(),
      icon: Briefcase,
      color: '#a855f7', // Purple
      bgGradient: 'linear-gradient(135deg, #a855f7, #c084fc)',
    },
  ];

  return (
    <div className="metrics-grid">
      {metrics.map((m, idx) => {
        const IconComponent = m.icon;
        return (
          <div className="metric-card" key={idx}>
            <div className="metric-info">
              <span className="metric-title">{m.title}</span>
              <span className="metric-value">{m.value}</span>
            </div>
            <div 
              className="metric-icon-wrapper" 
              style={{ background: m.bgGradient }}
            >
              <IconComponent size={24} />
            </div>
          </div>
        );
      })}
    </div>
  );
};
