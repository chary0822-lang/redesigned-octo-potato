import React from 'react';
import { NavLink } from 'react-router-dom';
import { Anchor, Image as ImageIcon, MessageSquare, Anchor as Hook, Youtube } from 'lucide-react';
import './Header.css';

const Header = () => {
  return (
    <header className="glass-header">
      <div className="header-container">
        <NavLink to="/" className="logo">
          <Anchor className="logo-icon" size={28} />
          <span className="logo-text">DeepBlue Angler</span>
        </NavLink>
        <nav className="nav-menu">
          <NavLink to="/" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
            Home
          </NavLink>
          <NavLink to="/archive" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
            <ImageIcon size={18} className="nav-icon" />
            釣果録
          </NavLink>
          <NavLink to="/rigs" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
            <Hook size={18} className="nav-icon" />
            仕掛け情報
          </NavLink>
          <NavLink to="/videos" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
            <Youtube size={18} className="nav-icon" />
            動画ギャラリー
          </NavLink>
          <NavLink to="/community" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
            <MessageSquare size={18} className="nav-icon" />
            掲示板
          </NavLink>
        </nav>
      </div>
    </header>
  );
};

export default Header;
