import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import {
  FaBars, FaSignOutAlt, FaTachometerAlt, FaWpforms,
  FaPoll, FaUsersCog, FaClipboardList, FaUsers, FaListAlt
} from 'react-icons/fa';
import './sidebar.css';

const SidebarItem = ({ to, icon, label, collapsed, active }) => (
  <Link to={to} className={`nav-item ${active === to ? 'active' : ''}`}>
    <div className="icon">{icon}</div>
    {!collapsed && <span className="label">{label}</span>}
    {collapsed && <span className="tooltip">{label}</span>}
  </Link>
);

const Layout = ({ children }) => {
  const [collapsed, setCollapsed] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const user = JSON.parse(localStorage.getItem('user'));
  const isAdmin = user?.RoleId === 1;
  const isUser = user?.RoleId === 2;

  const handleLogout = () => {
    localStorage.clear();
    navigate('/login');
  };

  return (
    <div className={`layout ${collapsed ? 'collapsed' : ''}`}>
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="sidebar-header">
          {!collapsed ? (
            <h2 className="logo-text">
              <FaClipboardList /> SurveyApp
            </h2>
          ) : (
            <span className="logo-text">
              <FaClipboardList />
            </span>
          )}
          <button className="toggle-btn" onClick={() => setCollapsed(!collapsed)}>
            <FaBars />
          </button>
        </div>

        <div className="nav">
          {/* Admin Section */}
          {isAdmin && (
            <>
              <SidebarItem
                to="/admin-dashboard"
                icon={<FaTachometerAlt />}
                label="Dashboard"
                collapsed={collapsed}
                active={location.pathname}
              />
              <SidebarItem
                to="/roles-dashboard"
                icon={<FaUsersCog />}
                label="Manage Roles"
                collapsed={collapsed}
                active={location.pathname}
              />
              <SidebarItem
                to="/manage-employees"
                icon={<FaUsers />}
                label="Manage Employees"
                collapsed={collapsed}
                active={location.pathname}
              />
              <SidebarItem
                to="/manage-surveys"
                icon={<FaWpforms />}
                label="Manage Surveys"
                collapsed={collapsed}
                active={location.pathname}
              />
              <SidebarItem
                to="/manage-responses"
                icon={<FaPoll />}
                label="Manage Responses"
                collapsed={collapsed}
                active={location.pathname}
              />
            </>
          )}

          {/* User Section */}
          {isUser && (
            <>
              <SidebarItem
                to="/user-dashboard"
                icon={<FaTachometerAlt />}
                label="Dashboard"
                collapsed={collapsed}
                active={location.pathname}
              />
              <SidebarItem
                to="/my-surveys"
                icon={<FaListAlt />}
                label="My Surveys"
                collapsed={collapsed}
                active={location.pathname}
              />
            </>
          )}
        </div>

        <button className="logout-btn" onClick={handleLogout}>
          <FaSignOutAlt />
          <span>Logout</span>
        </button>
      </aside>

      {/* Content Area */}
      <div className="main-content">
        <header className="topbar">Hello, {user?.EmployeeName}</header>
        <main className="content">{children}</main>
      </div>
    </div>
  );
};

export default Layout;
