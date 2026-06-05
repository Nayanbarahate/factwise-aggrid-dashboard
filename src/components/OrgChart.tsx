import React, { useState } from 'react';
import type { Employee } from '../data/employeeData';

interface OrgChartProps {
  employees: Employee[];
  onViewEmployee: (employee: Employee) => void;
}

interface OrgTreeNodeProps {
  employee: Employee;
  employees: Employee[];
  onViewEmployee: (employee: Employee) => void;
}

const OrgTreeNode: React.FC<OrgTreeNodeProps> = ({ employee, employees, onViewEmployee }) => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  
  // Find reportees whose manager matches this employee's full name
  const fullName = `${employee.firstName} ${employee.lastName}`;
  const children = employees.filter(e => e.manager === fullName);
  const hasChildren = children.length > 0;
  
  const toggleCollapse = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsCollapsed(!isCollapsed);
  };
  
  const initials = `${employee.firstName[0]}${employee.lastName[0]}`;
  const colors = [
    'linear-gradient(135deg, #6366f1, #a855f7)',
    'linear-gradient(135deg, #10b981, #059669)',
    'linear-gradient(135deg, #f59e0b, #d97706)',
    'linear-gradient(135deg, #ec4899, #db2777)',
    'linear-gradient(135deg, #06b6d4, #0891b2)'
  ];
  const avatarBg = colors[employee.id % colors.length];

  const isRoot = employee.manager === null;
  const nodeClass = isRoot ? 'org-node root-node' : 'org-node';
  const containerClass = `org-node-container ${hasChildren ? '' : 'leaf'} ${isCollapsed ? 'collapsed' : ''}`;

  return (
    <div className={containerClass}>
      <div className={nodeClass} onClick={() => onViewEmployee(employee)}>
        <div className="org-node-avatar" style={{ background: avatarBg }}>
          {initials}
        </div>
        <div className="org-node-name">
          {employee.firstName} {employee.lastName}
        </div>
        <div className="org-node-position">
          {employee.position}
        </div>
        <div className="org-node-dept">
          {employee.department}
        </div>
        {hasChildren && (
          <button className="org-node-toggle" onClick={toggleCollapse}>
            {isCollapsed ? '+' : '-'}
          </button>
        )}
      </div>
      
      {hasChildren && !isCollapsed && (
        <div className="org-children-container">
          {children.map(child => (
            <OrgTreeNode 
              key={child.id} 
              employee={child} 
              employees={employees} 
              onViewEmployee={onViewEmployee} 
            />
          ))}
        </div>
      )}
    </div>
  );
};

export const OrgChart: React.FC<OrgChartProps> = ({ employees, onViewEmployee }) => {
  const [boardCollapsed, setBoardCollapsed] = useState(false);
  
  // Root level employees are those who have no manager (executives)
  const rootEmployees = employees.filter(e => e.manager === null);

  const toggleBoardCollapse = (e: React.MouseEvent) => {
    e.stopPropagation();
    setBoardCollapsed(!boardCollapsed);
  };

  return (
    <div className="org-chart-wrapper">
      <div className="org-tree">
        {/* Virtual Board of Directors Node linking everything */}
        <div className={`org-node-container ${boardCollapsed ? 'collapsed' : ''}`}>
          <div 
            className="org-node" 
            style={{ 
              border: '2px dashed var(--accent-primary)',
              background: 'linear-gradient(to bottom, var(--bg-primary), var(--accent-light))' 
            }}
          >
            <div 
              className="org-node-avatar" 
              style={{ background: 'linear-gradient(135deg, #1e293b, #475569)' }}
            >
              FW
            </div>
            <div className="org-node-name">FactWise Leadership</div>
            <div className="org-node-position">Executive Board &amp; Founders</div>
            <div className="org-node-dept" style={{ color: 'var(--accent-primary)', border: '1px solid var(--accent-primary)', background: 'transparent' }}>
              Corporate
            </div>
            <button className="org-node-toggle" onClick={toggleBoardCollapse}>
              {boardCollapsed ? '+' : '-'}
            </button>
          </div>

          {!boardCollapsed && (
            <div className="org-children-container">
              {rootEmployees.map(rootEmp => (
                <OrgTreeNode 
                  key={rootEmp.id} 
                  employee={rootEmp} 
                  employees={employees} 
                  onViewEmployee={onViewEmployee} 
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
export default OrgChart;
