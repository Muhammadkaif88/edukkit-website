import React, { useState } from 'react';
import { Menu, X, Rocket, Award, Layers, Compass, Play, Zap } from 'lucide-react';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ activeTab, setActiveTab }) => {
  const [isOpen, setIsOpen] = useState(false);

  const menuItems = [
    { id: 'home', label: 'Home', icon: Compass },
    { id: 'kits', label: 'Kits Explorer', icon: Layers },
    { id: 'simulator', label: 'Robotics Lab', icon: Play },
    { id: 'circuit', label: 'Circuit Lab', icon: Zap },
    { id: 'learning', label: 'Learning Hub', icon: Award },
    { id: 'builder', label: 'Kit Builder', icon: Rocket }
  ];

  return (
    <nav className="nav-container glass-panel" style={{
      position: 'sticky',
      top: '20px',
      margin: '20px auto 0',
      width: 'calc(100% - 40px)',
      maxWidth: '1200px',
      zIndex: 1000,
      borderRadius: '16px',
      border: '2px solid var(--border-glass)',
      background: 'rgba(255, 255, 255, 0.85)',
      backdropFilter: 'blur(16px)',
      WebkitBackdropFilter: 'blur(16px)',
      padding: '0 24px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      height: '70px',
      boxShadow: 'var(--shadow-box)'
    }}>
      <style>{`
        .nav-logo {
          display: flex;
          align-items: center;
          gap: 10px;
          cursor: pointer;
          user-select: none;
        }
        .nav-logo-text {
          font-family: var(--font-heading);
          font-size: 24px;
          font-weight: 700;
          letter-spacing: -0.5px;
          background: linear-gradient(135deg, var(--accent-cyan) 0%, var(--accent-purple) 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }
        .nav-links {
          display: flex;
          gap: 8px;
          list-style: none;
          align-items: center;
        }
        .nav-link-btn {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 8px 16px;
          border-radius: 20px;
          font-family: var(--font-heading);
          font-weight: 600;
          font-size: 15px;
          color: var(--text-secondary);
          border: 2px solid transparent;
          background: transparent;
          cursor: pointer;
          transition: all var(--transition-speed) var(--transition-ease);
        }
        .nav-link-btn:hover {
          color: var(--text-primary);
          background: rgba(0, 0, 0, 0.03);
        }
        .nav-link-btn.active {
          color: #ffffff;
          background: var(--theme-gradient);
          border-color: transparent;
          box-shadow: 0 4px 14px rgba(122, 50, 214, 0.3);
        }
        .mobile-toggle {
          display: none;
          background: none;
          border: none;
          color: var(--text-primary);
          cursor: pointer;
        }
        .mobile-menu {
          display: none;
          position: absolute;
          top: 80px;
          left: 0;
          width: 100%;
          border-radius: 16px;
          border: 2px solid var(--border-glass);
          background: rgba(255, 255, 255, 0.98);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          padding: 16px;
          list-style: none;
          flex-direction: column;
          gap: 8px;
          box-shadow: var(--shadow-box);
          z-index: 999;
        }
        @media (max-width: 820px) {
          .nav-links {
            display: none;
          }
          .mobile-toggle {
            display: block;
          }
          .mobile-menu.open {
            display: flex;
          }
        }
      `}</style>

      {/* Brand logo */}
      <div className="nav-logo" onClick={() => setActiveTab('home')} style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
        <img src="/edukkit-logo.png" alt="Edukkit Logo" style={{ height: '42px', objectFit: 'contain' }} />
        <span style={{ fontFamily: 'var(--font-heading)', fontSize: '28px', fontWeight: 800, color: 'var(--brand-blue)', letterSpacing: '-0.5px' }}>edukkit</span>
      </div>

      <div style={{ flexGrow: 1 }}></div>

      {/* Desktop Navigation Links */}
      <ul className="nav-links">
        {menuItems.map((item) => {
          const IconComponent = item.icon;
          return (
            <li key={item.id}>
              <button
                onClick={() => setActiveTab(item.id)}
                className={`nav-link-btn ${activeTab === item.id ? 'active' : ''}`}
              >
                <IconComponent size={16} />
                {item.label}
              </button>
            </li>
          );
        })}
      </ul>

      {/* Mobile Toggle Button */}
      <button className="mobile-toggle" onClick={() => setIsOpen(!isOpen)}>
        {isOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Mobile Navigation Dropdown */}
      <ul className={`mobile-menu ${isOpen ? 'open' : ''}`}>
        {menuItems.map((item) => {
          const IconComponent = item.icon;
          return (
            <li key={item.id}>
              <button
                onClick={() => {
                  setActiveTab(item.id);
                  setIsOpen(false);
                }}
                className={`nav-link-btn ${activeTab === item.id ? 'active' : ''}`}
                style={{ width: '100%', justifyContent: 'flex-start', padding: '12px 16px' }}
              >
                <IconComponent size={18} />
                {item.label}
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
};
