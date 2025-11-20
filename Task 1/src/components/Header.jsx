import React from 'react';
import { NavLink } from 'react-router-dom';
import ThemeToggle from './ThemeToggle';
import styles from './Header.module.css';

export default function Header() {
  return (
    <header className={styles.header}>
      <div className="container" style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
        <div style={{display: 'flex', alignItems: 'center', gap: '1rem'}}>
          <h1 className={styles.title}>🏆 Sports World</h1>
          <nav className={styles.nav}>
            <NavLink to="/" className={({isActive}) => isActive ? styles.active : ''}>Home</NavLink>
            <NavLink to="/about" className={({isActive}) => isActive ? styles.active : ''}>About</NavLink>
            <NavLink to="/players" className={({isActive}) => isActive ? styles.active : ''}>Players</NavLink>
            <NavLink to="/fixtures" className={({isActive}) => isActive ? styles.active : ''}>Fixtures</NavLink>
            <NavLink to="/contact" className={({isActive}) => isActive ? styles.active : ''}>Contact</NavLink>
          </nav>
        </div>

        <div style={{display: 'flex', alignItems: 'center', gap: '1rem'}}>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}