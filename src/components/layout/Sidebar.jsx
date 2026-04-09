import { NavLink } from 'react-router-dom';
import { Home, AlertTriangle, FileText, CheckSquare, Activity, Settings, AlertOctagon } from 'lucide-react';
import './layout.css';

const Sidebar = () => {
  return (
    <nav className="sidebar glass">
      <div className="sidebar-logo">
        <div className="logo-icon glass">AW</div>
      </div>
      <div className="nav-links">
        <NavLink to="/" className={({isActive}) => isActive ? "nav-item active" : "nav-item"}>
          <Home size={24} />
          <span>Inicio</span>
        </NavLink>
        <NavLink to="/qrh" className={({isActive}) => isActive ? "nav-item active emergency" : "nav-item emergency"}>
          <AlertTriangle size={24} />
          <span>QRH</span>
        </NavLink>
        <NavLink to="/limitations" className={({isActive}) => isActive ? "nav-item active" : "nav-item"}>
          <AlertOctagon size={24} />
          <span>Límites</span>
        </NavLink>
        <NavLink to="/manuals" className={({isActive}) => isActive ? "nav-item active" : "nav-item"}>
          <FileText size={24} />
          <span>Manuales</span>
        </NavLink>
        <NavLink to="/checklists" className={({isActive}) => isActive ? "nav-item active" : "nav-item"}>
          <CheckSquare size={24} />
          <span>Checklist</span>
        </NavLink>
        <NavLink to="/systems" className={({isActive}) => isActive ? "nav-item active" : "nav-item"}>
          <Settings size={24} />
          <span>Sistemas</span>
        </NavLink>
        <NavLink to="/performance" className={({isActive}) => isActive ? "nav-item active" : "nav-item"}>
          <Activity size={24} />
          <span>Config / Perf</span>
        </NavLink>
      </div>
      
      <div className="sidebar-footer">
        <button className="nav-item">
          <Settings size={24} />
          <span>Ajustes</span>
        </button>
      </div>
    </nav>
  );
};

export default Sidebar;
