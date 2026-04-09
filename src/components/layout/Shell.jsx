import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import ThemeToggle from './ThemeToggle';
import '../../index.css';

const Shell = ({ theme, toggleTheme }) => {
  return (
    <div className={`app-container ${theme}`}>
      <Sidebar />
      <div className="main-wrapper">
        <header className="header glass">
          <div className="header-title">
             <h1>AW109E EFB</h1>
             <span className="header-subtitle">Flight Operations</span>
          </div>
          <ThemeToggle theme={theme} toggleTheme={toggleTheme} />
        </header>
        <main className="content-area">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default Shell;
