import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { signOut } from 'firebase/auth';
import { auth } from '../config/firebase';

/* ─── Google Font ──────────────────────────────────────────────── */
const fontLink = document.createElement('link');
fontLink.href = 'https://fonts.googleapis.com/css2?family=Nunito:wght@400;500;600;700;800;900&display=swap';
fontLink.rel = 'stylesheet';
if (!document.head.querySelector('[href*="Nunito"]')) document.head.appendChild(fontLink);

/* ─── SVG Icons ────────────────────────────────────────────────── */
const Icon = ({ name, size = 18, color = 'currentColor', strokeWidth = 1.8 }) => {
  const paths = {
    dashboard:     <><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></>,
    shoppingBag:   <><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><line x1="3" x2="21" y1="6" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></>,
    package:       <><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/></>,
    bell:          <><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></>,
    logOut:        <><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" x2="9" y1="12" y2="12"/></>,
    store:         <><path d="m2 7 4.41-4.41A2 2 0 0 1 7.83 2h8.34a2 2 0 0 1 1.42.59L22 7"/><path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/><path d="M15 22v-4a3 3 0 0 0-6 0v4"/><path d="M2 7h20"/><path d="M22 7v3a2 2 0 0 1-2 2v0a2 2 0 0 1-2-2v0a2 2 0 0 1-2 2v0a2 2 0 0 1-2-2v0a2 2 0 0 1-2 2v0a2 2 0 0 1-2-2v0a2 2 0 0 1-2 2v0a2 2 0 0 1-2-2V7"/></>,
    helpCircle:    <><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><path d="M12 17h.01"/></>,
    chevronRight:  <polyline points="9 18 15 12 9 6"/>,
    sparkles:      <><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/><path d="M5 3v4"/><path d="M19 17v4"/><path d="M3 5h4"/><path d="M17 19h4"/></>,
  };
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none"
      stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
      {paths[name]}
    </svg>
  );
};

const menuItems = [
  { path: '/dashboard',     label: 'Dashboard',     iconName: 'dashboard' },
  { path: '/products',      label: 'Products',      iconName: 'shoppingBag' },
  { path: '/orders',        label: 'Orders',        iconName: 'package' },
  { path: '/notifications', label: 'Notifications', iconName: 'bell' },
];

export default function Sidebar() {
  const navigate  = useNavigate();
  const location  = useLocation();
  const [hovered, setHovered] = useState(null);

  const handleLogout = async () => {
    await signOut(auth);
    navigate('/login');
  };

  return (
    <div style={S.sidebar}>

      {/* ── Logo ───────────────────────────────────────────────── */}
      <div style={S.logoContainer}>
        <div style={S.logoIconWrap}>
          {/* Gradient store icon */}
          <div style={S.logoGradientBox}>
            <Icon name="store" size={20} color="#fff" strokeWidth={1.8} />
          </div>
        </div>
        <div>
          <p style={S.logoTitle}>SouvenirShop</p>
          <p style={S.logoSubtitle}>Seller Portal</p>
        </div>
      </div>

      <div style={S.divider} />

      {/* ── Menu Label ─────────────────────────────────────────── */}
      <p style={S.menuLabel}>MAIN MENU</p>

      {/* ── Nav Items ──────────────────────────────────────────── */}
      <nav style={S.nav}>
        {menuItems.map((item) => {
          const isActive  = location.pathname === item.path;
          const isHovered = hovered === item.path;

          return (
            <button
              key={item.path}
              style={{
                ...S.menuItem,
                ...(isActive  ? S.menuItemActive  : {}),
                ...(isHovered && !isActive ? S.menuItemHover : {}),
              }}
              onClick={() => navigate(item.path)}
              onMouseEnter={() => setHovered(item.path)}
              onMouseLeave={() => setHovered(null)}
            >
              {/* Active left bar */}
              {isActive && <div style={S.activeBar} />}

              {/* Icon container */}
              <div style={{
                ...S.iconBox,
                background: isActive
                  ? 'linear-gradient(135deg, #5C4033, #8B6355)'
                  : isHovered ? '#F1EAE6' : '#F8FAFC',
                boxShadow: isActive ? '0 4px 10px rgba(92,64,51,0.35)' : 'none',
              }}>
                <Icon
                  name={item.iconName}
                  size={16}
                  color={isActive ? '#fff' : isHovered ? '#5C4033' : '#94A3B8'}
                  strokeWidth={isActive ? 2.2 : 1.8}
                />
              </div>

              {/* Label */}
              <span style={{
                ...S.menuText,
                color:      isActive ? '#3D2212' : '#64748B',
                fontWeight: isActive ? '800'     : '600',
              }}>
                {item.label}
              </span>

              {/* Active arrow indicator */}
              {isActive && (
                <Icon name="chevronRight" size={13} color="#C4956A" strokeWidth={2.5} />
              )}
            </button>
          );
        })}
      </nav>

      {/* ── Bottom Section ─────────────────────────────────────── */}
      <div style={S.bottomSection}>

        {/* Help Card */}
        <div style={S.helpCard}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
            <div style={{
              width: 28, height: 28, borderRadius: 8,
              background: 'linear-gradient(135deg,#5C4033,#A0674A)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              flexShrink: 0,
            }}>
              <Icon name="sparkles" size={13} color="#fff" strokeWidth={2} />
            </div>
            <p style={S.helpTitle}>Need Help?</p>
          </div>
          <p style={S.helpText}>Check our documentation or contact support.</p>
          <button style={S.helpBtn}
            onMouseEnter={e => e.currentTarget.style.opacity = '0.85'}
            onMouseLeave={e => e.currentTarget.style.opacity = '1'}>
            <Icon name="helpCircle" size={12} color="#fff" />
            View Docs
          </button>
        </div>

        <div style={S.divider} />

        {/* Logout */}
        <button
          style={{
            ...S.logoutButton,
            backgroundColor: hovered === 'logout' ? '#FFF1F2' : 'transparent',
          }}
          onClick={handleLogout}
          onMouseEnter={() => setHovered('logout')}
          onMouseLeave={() => setHovered(null)}
        >
          <div style={{
            ...S.iconBox,
            background: hovered === 'logout' ? '#FFE4E6' : '#F8FAFC',
          }}>
            <Icon name="logOut" size={15}
              color={hovered === 'logout' ? '#E53935' : '#94A3B8'}
              strokeWidth={2} />
          </div>
          <span style={{
            ...S.menuText,
            color:      hovered === 'logout' ? '#E53935' : '#64748B',
            fontWeight: '700',
          }}>
            Sign Out
          </span>
        </button>

      </div>
    </div>
  );
}

/* ─── Styles ───────────────────────────────────────────────────── */
const S = {
  sidebar: {
    width: '252px',
    backgroundColor: '#FFFFFF',
    display: 'flex',
    flexDirection: 'column',
    padding: '22px 14px',
    boxShadow: '1px 0 0 0 #F1F5F9, 4px 0 20px rgba(0,0,0,0.04)',
    position: 'sticky',
    top: 0,
    height: '100vh',
    flexShrink: 0,
    fontFamily: 'Nunito, sans-serif',
  },

  /* Logo */
  logoContainer: {
    display: 'flex', alignItems: 'center', gap: 12,
    padding: '6px 10px', marginBottom: 4,
  },
  logoIconWrap: { flexShrink: 0 },
  logoGradientBox: {
    width: 42, height: 42, borderRadius: 13,
    background: 'linear-gradient(135deg, #5C4033 0%, #8B6355 60%, #A0674A 100%)',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    boxShadow: '0 6px 16px rgba(92,64,51,0.35)',
  },
  logoTitle: {
    fontSize: 14, fontWeight: 900, color: '#1A1A2E',
    margin: 0, letterSpacing: '-0.3px',
  },
  logoSubtitle: {
    fontSize: 10, color: '#94A3B8', margin: 0, fontWeight: 600, letterSpacing: 0.3,
  },

  divider: {
    height: 1, backgroundColor: '#F1F5F9', margin: '12px 4px',
  },

  menuLabel: {
    fontSize: 9, fontWeight: 800, color: '#C4B8B0',
    letterSpacing: 1.2, padding: '0 12px', marginBottom: 6, marginTop: 2,
  },

  nav: {
    display: 'flex', flexDirection: 'column', gap: 3, flex: 1,
  },

  /* Menu Item */
  menuItem: {
    display: 'flex', alignItems: 'center', gap: 10,
    padding: '9px 10px 9px 14px',
    borderRadius: 12, border: 'none',
    backgroundColor: 'transparent',
    cursor: 'pointer', textAlign: 'left',
    width: '100%', position: 'relative',
    transition: 'all 0.18s ease',
  },
  menuItemActive: {
    backgroundColor: '#FDF6F0',
  },
  menuItemHover: {
    backgroundColor: '#F8F4F2',
  },
  activeBar: {
    position: 'absolute', left: 0, top: '18%', height: '64%',
    width: 3, backgroundColor: '#5C4033', borderRadius: '0 4px 4px 0',
  },

  /* Icon Box */
  iconBox: {
    width: 32, height: 32, borderRadius: 9, flexShrink: 0,
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    transition: 'all 0.18s ease',
  },

  menuText: {
    flex: 1, fontSize: 13, transition: 'color 0.15s',
  },

  /* Bottom */
  bottomSection: { marginTop: 'auto' },

  helpCard: {
    background: 'linear-gradient(135deg, #FDF6F0 0%, #F3E8E0 100%)',
    borderRadius: 14, padding: '14px 14px 12px',
    marginBottom: 8, border: '1px solid #EDD9CC',
  },
  helpTitle: {
    fontSize: 12, fontWeight: 800, color: '#3D2212', margin: 0,
  },
  helpText: {
    fontSize: 10, color: '#94A3B8', margin: '0 0 10px', lineHeight: 1.5, fontWeight: 600,
  },
  helpBtn: {
    display: 'flex', alignItems: 'center', gap: 5,
    background: 'linear-gradient(135deg,#5C4033,#8B6355)',
    border: 'none', borderRadius: 8, padding: '6px 12px',
    fontSize: 10, fontWeight: 800, color: '#fff', cursor: 'pointer',
    boxShadow: '0 3px 8px rgba(92,64,51,0.3)',
    transition: 'opacity 0.15s',
  },

  logoutButton: {
    display: 'flex', alignItems: 'center', gap: 10,
    padding: '9px 10px 9px 14px',
    borderRadius: 12, border: 'none',
    cursor: 'pointer', width: '100%',
    transition: 'all 0.18s ease',
  },
};