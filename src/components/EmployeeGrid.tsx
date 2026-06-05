import React, { useState, useRef, useMemo, useEffect } from 'react';
import { AgGridReact } from 'ag-grid-react';
import type { ColDef, RowClickedEvent } from 'ag-grid-community';
import { Download, Search, X, Star, Calendar, Mail, MapPin, User, Shield, Briefcase, DollarSign } from 'lucide-react';
import type { Employee } from '../data/employeeData';

// Import AG Grid styles
import 'ag-grid-community/styles/ag-grid.css';
import 'ag-grid-community/styles/ag-theme-quartz.css';

interface EmployeeGridProps {
  employees: Employee[];
  selectedEmployee: Employee | null;
  setSelectedEmployee: (employee: Employee | null) => void;
}

export const EmployeeGrid: React.FC<EmployeeGridProps> = ({ 
  employees, 
  selectedEmployee, 
  setSelectedEmployee 
}) => {
  const gridRef = useRef<AgGridReact<Employee>>(null);
  const [searchText, setSearchText] = useState('');

  // Apply search query to grid when search text changes
  useEffect(() => {
    if (gridRef.current && gridRef.current.api) {
      gridRef.current.api.setGridOption('quickFilterText', searchText);
    }
  }, [searchText]);

  // Export grid data to CSV
  const onExportCsv = () => {
    if (gridRef.current && gridRef.current.api) {
      gridRef.current.api.exportDataAsCsv({
        fileName: 'employee_directory_export',
      });
    }
  };

  // Custom cell renderer for employee profile
  const profileCellRenderer = (params: any) => {
    if (!params.data) return null;
    const emp = params.data as Employee;
    const initials = `${emp.firstName[0]}${emp.lastName[0]}`;
    
    // Gradient backgrounds based on ID for visual interest
    const colors = [
      'linear-gradient(135deg, #6366f1, #a855f7)',
      'linear-gradient(135deg, #10b981, #059669)',
      'linear-gradient(135deg, #f59e0b, #d97706)',
      'linear-gradient(135deg, #ec4899, #db2777)',
      'linear-gradient(135deg, #06b6d4, #0891b2)'
    ];
    const avatarBg = colors[emp.id % colors.length];

    return (
      <div className="employee-cell-profile">
        <div className="avatar-badge" style={{ background: avatarBg }}>
          {initials}
        </div>
        <div className="employee-cell-details">
          <span className="employee-name-link">{emp.firstName} {emp.lastName}</span>
          <span className="employee-email-sub">{emp.email}</span>
        </div>
      </div>
    );
  };

  // Custom cell renderer for performance rating
  const ratingCellRenderer = (params: any) => {
    const rating = params.value;
    if (rating === undefined) return null;

    let ratingClass = 'rating-average';
    if (rating >= 4.5) ratingClass = 'rating-excellent';
    else if (rating >= 4.0) ratingClass = 'rating-good';

    return (
      <div className={`rating-pill ${ratingClass}`}>
        <Star size={12} fill="currentColor" stroke="none" />
        <span>{rating}</span>
      </div>
    );
  };

  // Custom cell renderer for active status
  const statusCellRenderer = (params: any) => {
    const active = params.value;
    return (
      <div className={`status-pill ${active ? 'status-active' : 'status-inactive'}`}>
        <span>{active ? 'Active' : 'Inactive'}</span>
      </div>
    );
  };

  // Custom cell renderer for skills
  const skillsCellRenderer = (params: any) => {
    const skills = params.value as string[];
    if (!skills || skills.length === 0) return null;

    // Show first 2 skills, and +N badge if there are more
    const maxShow = 2;
    const displayedSkills = skills.slice(0, maxShow);
    const extraCount = skills.length - maxShow;

    return (
      <div className="skill-tags-wrapper">
        {displayedSkills.map((s, i) => (
          <span key={i} className="skill-tag">{s}</span>
        ))}
        {extraCount > 0 && (
          <span className="skill-tag-more">+{extraCount}</span>
        )}
      </div>
    );
  };

  // Column definitions
  const columnDefs = useMemo<ColDef<Employee>[]>(() => [
    {
      headerName: 'Employee',
      field: 'firstName',
      cellRenderer: profileCellRenderer,
      minWidth: 240,
      flex: 2,
      valueGetter: (params) => {
        if (!params.data) return '';
        return `${params.data.firstName} ${params.data.lastName}`;
      }
    },
    {
      headerName: 'Department',
      field: 'department',
      filter: 'agTextColumnFilter',
      minWidth: 130
    },
    {
      headerName: 'Position',
      field: 'position',
      filter: 'agTextColumnFilter',
      minWidth: 150
    },
    {
      headerName: 'Salary',
      field: 'salary',
      filter: 'agNumberColumnFilter',
      valueFormatter: (params) => {
        return params.value !== undefined ? `$${params.value.toLocaleString()}` : '';
      },
      minWidth: 110
    },
    {
      headerName: 'Rating',
      field: 'performanceRating',
      cellRenderer: ratingCellRenderer,
      filter: 'agNumberColumnFilter',
      minWidth: 100
    },
    {
      headerName: 'Status',
      field: 'isActive',
      cellRenderer: statusCellRenderer,
      minWidth: 110
    },
    {
      headerName: 'Skills',
      field: 'skills',
      cellRenderer: skillsCellRenderer,
      filter: false,
      minWidth: 160
    }
  ], []);

  const defaultColDef = useMemo<ColDef>(() => ({
    sortable: true,
    filter: true,
    floatingFilter: true,
    resizable: true,
    flex: 1,
    minWidth: 100
  }), []);

  // When a row is clicked, select that employee
  const onRowClicked = (event: RowClickedEvent<Employee>) => {
    if (event.data) {
      setSelectedEmployee(event.data);
    }
  };

  // Generate dynamic initials and gradient background for selected employee detail avatar
  const detailAvatarData = useMemo(() => {
    if (!selectedEmployee) return { initials: '', bg: '' };
    const initials = `${selectedEmployee.firstName[0]}${selectedEmployee.lastName[0]}`;
    const colors = [
      'linear-gradient(135deg, #6366f1, #a855f7)',
      'linear-gradient(135deg, #10b981, #059669)',
      'linear-gradient(135deg, #f59e0b, #d97706)',
      'linear-gradient(135deg, #ec4899, #db2777)',
      'linear-gradient(135deg, #06b6d4, #0891b2)'
    ];
    const bg = colors[selectedEmployee.id % colors.length];
    return { initials, bg };
  }, [selectedEmployee]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', width: '100%', flex: 1, minHeight: 0 }}>
      {/* Search and Action Bar */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '16px', flexWrap: 'wrap' }}>
        <div className="search-container">
          <Search className="search-icon" />
          <input 
            type="text" 
            placeholder="Search directory..." 
            className="search-input"
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
          />
        </div>
        
        <button className="export-btn" onClick={onExportCsv}>
          <Download />
          <span>Export CSV</span>
        </button>
      </div>

      {/* Grid Canvas */}
      <div className="grid-container ag-theme-quartz ag-theme-quartz-custom">
        <AgGridReact<Employee>
          ref={gridRef}
          rowData={employees}
          columnDefs={columnDefs}
          defaultColDef={defaultColDef}
          rowSelection="single"
          pagination={true}
          paginationPageSize={10}
          paginationPageSizeSelector={[10, 20, 50]}
          onRowClicked={onRowClicked}
          rowHeight={64}
          headerHeight={52}
          theme="legacy"
        />
      </div>

      {/* Slide Out Details Panel */}
      <div 
        className={`details-panel-overlay ${selectedEmployee ? 'open' : ''}`}
        onClick={() => setSelectedEmployee(null)}
      />
      <div className={`details-panel ${selectedEmployee ? 'open' : ''}`}>
        {selectedEmployee && (
          <>
            <div className="details-header">
              <h3 style={{ fontWeight: 600 }}>Employee Details</h3>
              <button className="details-close-btn" onClick={() => setSelectedEmployee(null)}>
                <X size={20} />
              </button>
            </div>
            
            <div className="details-body">
              {/* Profile Card Summary */}
              <div className="profile-card-large">
                <div className="avatar-large" style={{ background: detailAvatarData.bg }}>
                  {detailAvatarData.initials}
                </div>
                <span className="profile-name">{selectedEmployee.firstName} {selectedEmployee.lastName}</span>
                <span className="profile-position">{selectedEmployee.position}</span>
                <span className="profile-dept">{selectedEmployee.department}</span>
              </div>

              {/* Overview Details Section */}
              <div className="detail-section">
                <span className="section-label">General Information</span>
                <div className="details-grid">
                  <div className="info-item">
                    <span className="info-label" style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                      <User size={14} /> Age
                    </span>
                    <span className="info-value">{selectedEmployee.age} years</span>
                  </div>
                  <div className="info-item">
                    <span className="info-label" style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                      <MapPin size={14} /> Location
                    </span>
                    <span className="info-value">{selectedEmployee.location}</span>
                  </div>
                  <div className="info-item">
                    <span className="info-label" style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                      <Calendar size={14} /> Hire Date
                    </span>
                    <span className="info-value">
                      {new Date(selectedEmployee.hireDate).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'short',
                        day: 'numeric'
                      })}
                    </span>
                  </div>
                  <div className="info-item">
                    <span className="info-label" style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                      <Mail size={14} /> Email
                    </span>
                    <span className="info-value" style={{ wordBreak: 'break-all', fontSize: '0.85rem' }}>
                      {selectedEmployee.email}
                    </span>
                  </div>
                </div>
              </div>

              {/* Professional Stats Section */}
              <div className="detail-section">
                <span className="section-label">Performance &amp; Compensation</span>
                <div className="details-grid">
                  <div className="info-item">
                    <span className="info-label" style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                      <DollarSign size={14} /> Salary
                    </span>
                    <span className="info-value">${selectedEmployee.salary.toLocaleString()} / year</span>
                  </div>
                  <div className="info-item">
                    <span className="info-label" style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                      <Star size={14} /> Performance
                    </span>
                    <span className="info-value">{selectedEmployee.performanceRating} / 5.0</span>
                  </div>
                  <div className="info-item">
                    <span className="info-label" style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                      <Briefcase size={14} /> Projects
                    </span>
                    <span className="info-value">{selectedEmployee.projectsCompleted} completed</span>
                  </div>
                  <div className="info-item">
                    <span className="info-label" style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                      <Shield size={14} /> Status
                    </span>
                    <span className="info-value">
                      <span className={`status-pill ${selectedEmployee.isActive ? 'status-active' : 'status-inactive'}`} style={{ transform: 'scale(0.85)', transformOrigin: 'left' }}>
                        {selectedEmployee.isActive ? 'Active' : 'Inactive'}
                      </span>
                    </span>
                  </div>
                </div>
              </div>

              {/* Management details */}
              <div className="detail-section">
                <span className="section-label">Reporting Structure</span>
                <div className="info-item">
                  <span className="info-label">Direct Manager</span>
                  <span className="info-value">
                    {selectedEmployee.manager ? selectedEmployee.manager : 'No Manager (Executive Leadership / Board)'}
                  </span>
                </div>
              </div>

              {/* Skills Section */}
              <div className="detail-section">
                <span className="section-label">Skills &amp; Expertise</span>
                <div className="skills-cloud">
                  {selectedEmployee.skills.map((skill, index) => (
                    <span className="skills-cloud-tag" key={index}>{skill}</span>
                  ))}
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};
