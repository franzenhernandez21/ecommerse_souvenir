import React, { useEffect, useState } from 'react';
import { auth, db } from '../config/firebase';
import { doc, getDoc } from 'firebase/firestore';
import { useLocation } from 'react-router-dom';

/* ─── SVG Icons ────────────────────────────────────────────────── */
const Icon = ({ name, size = 18, color = 'currentColor', strokeWidth = 1.8 }) => {
  const paths = {
    bell:        <><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></>,
    clock:       <><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></>,
    chevronDown: <polyline points="6 9 12 15 18 9"/>,
    sun:         <><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></>,
    moon:        <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>,
    search:      <><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></>,
    sparkles:    <><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/></>,
  };
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none"
      stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
      {paths[name]}
    </svg>
  );
};

/* ─── Page Meta ────────────────────────────────────────────────── */
const pageTitles = {
  '/dashboard':     { title: 'Dashboard',     subtitle: 'Overview of your store performance', icon: 'sparkles' },
  '/products':      { title: 'Products',      subtitle: 'Manage your product catalog',        icon: 'sparkles' },
  '/orders':        { title: 'Orders',        subtitle: 'Track and manage customer orders',   icon: 'sparkles' },
  '/notifications': { title: 'Notifications', subtitle: 'Stay updated with new orders',       icon: 'bell'     },
};

/* ─── Greeting helper ──────────────────────────────────────────── */
const getGreeting = () => {
  const h = new Date().getHours();
  if (h < 12) return 'Good morning';
  if (h < 17) return 'Good afternoon';
  return 'Good evening';
};

export default function Header() {
  const [sellerName, setSellerName]   = useState('');
  const [currentTime, setCurrentTime] = useState(new Date());
  const [bellHover, setBellHover]     = useState(false);
  const [profHover, setProfHover]     = useState(false);
  const location = useLocation();
  const page = pageTitles[location.pathname] || pageTitles['/dashboard'];

  useEffect(() => {
    const fetchSeller = async () => {
      const user = auth.currentUser;
      if (!user) return;
      const snap = await getDoc(doc(db, 'users', user.uid));
      setSellerName(snap.exists() ? snap.data().name : user.email?.split('@')[0]);
    };
    fetchSeller();
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const timeStr = currentTime.toLocaleTimeString('en-PH', { hour: '2-digit', minute: '2-digit' });
  const dateStr = currentTime.toLocaleDateString('en-PH', { weekday: 'short', month: 'short', day: 'numeric' });
  const initial = sellerName ? sellerName.charAt(0).toUpperCase() : 'S';

  return (
    <div style={S.header}>

      {/* ── Left: Page Title ──────────────────────────────────── */}
      <div style={S.titleSection}>
        <div style={S.titleRow}>
          <h1 style={S.pageTitle}>{page.title}</h1>
          <div style={S.liveChip}>
            <span style={S.liveDot} />
            Live
          </div>
        </div>
        <p style={S.pageSubtitle}>
          {getGreeting()}, <strong style={{ color: '#5C4033' }}>{sellerName || 'Seller'}</strong> — {page.subtitle}
        </p>
      </div>

      {/* ── Right: Actions ────────────────────────────────────── */}
      <div style={S.rightSection}>

        {/* Date + Time Card */}
        <div style={S.timeCard}>
          <div style={S.timeIconBox}>
            <Icon name="clock" size={14} color="#5C4033" strokeWidth={2} />
          </div>
          <div>
            <p style={S.timeMain}>{timeStr}</p>
            <p style={S.timeSub}>{dateStr}</p>
          </div>
        </div>

        {/* Bell Button */}
        <button
          style={{
            ...S.iconBtn,
            background: bellHover
              ? 'linear-gradient(135deg,#5C4033,#8B6355)'
              : '#F8F9FA',
            borderColor: bellHover ? 'transparent' : '#F1F5F9',
            boxShadow: bellHover ? '0 4px 12px rgba(92,64,51,0.3)' : 'none',
          }}
          onMouseEnter={() => setBellHover(true)}
          onMouseLeave={() => setBellHover(false)}
        >
          {/* Notification dot */}
          <div style={{ position: 'relative' }}>
            <Icon name="bell" size={17}
              color={bellHover ? '#fff' : '#64748B'}
              strokeWidth={2} />
            <span style={S.notifDot} />
          </div>
        </button>

        <div style={S.vDivider} />

        {/* Profile Chip */}
        <div
          style={{
            ...S.profileChip,
            background: profHover ? '#FDF6F0' : '#F8F9FA',
            borderColor: profHover ? '#EDD9CC' : '#F1F5F9',
            boxShadow: profHover ? '0 4px 16px rgba(92,64,51,0.12)' : 'none',
          }}
          onMouseEnter={() => setProfHover(true)}
          onMouseLeave={() => setProfHover(false)}
        >
          <div style={S.avatar}>{initial}</div>
          <div style={S.profileInfo}>
            <p style={S.profileName}>{sellerName || 'Seller'}</p>
            <p style={S.profileRole}>Shop Owner</p>
          </div>
          <Icon name="chevronDown" size={13} color="#94A3B8" strokeWidth={2.5} />
        </div>

      </div>
    </div>
  );
}

/* ─── Styles ───────────────────────────────────────────────────── */
const S = {
  header: {
    backgroundColor: '#FFFFFF',
    padding: '14px 30px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    boxShadow: '0 1px 0 0 #F1F5F9, 0 2px 12px rgba(0,0,0,0.04)',
    position: 'sticky',
    top: 0,
    zIndex: 100,
    fontFamily: 'Nunito, sans-serif',
  },

  /* Left */
  titleSection: { display: 'flex', flexDirection: 'column', gap: 2 },
  titleRow:     { display: 'flex', alignItems: 'center', gap: 10 },
  pageTitle: {
    fontSize: 20, fontWeight: 900, color: '#1A1A2E',
    margin: 0, letterSpacing: '-0.5px',
  },
  liveChip: {
    display: 'inline-flex', alignItems: 'center', gap: 5,
    background: 'linear-gradient(135deg,#F0FDF4,#DCFCE7)',
    border: '1px solid #BBF7D0',
    color: '#15803D', fontSize: 9, fontWeight: 800,
    padding: '3px 8px', borderRadius: 100, letterSpacing: 0.5,
  },
  liveDot: {
    width: 5, height: 5, borderRadius: '50%',
    backgroundColor: '#22C55E',
    boxShadow: '0 0 0 2px rgba(34,197,94,0.3)',
    animation: 'pulse 2s infinite',
    display: 'inline-block',
  },
  pageSubtitle: {
    fontSize: 12, color: '#94A3B8', margin: 0, fontWeight: 600,
  },

  /* Right */
  rightSection: { display: 'flex', alignItems: 'center', gap: 10 },

  /* Time Card */
  timeCard: {
    display: 'flex', alignItems: 'center', gap: 9,
    background: 'linear-gradient(135deg,#FDF6F0,#F3E8E0)',
    padding: '8px 14px', borderRadius: 12,
    border: '1px solid #EDD9CC',
  },
  timeIconBox: {
    width: 28, height: 28, borderRadius: 8,
    background: 'rgba(92,64,51,0.1)',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    flexShrink: 0,
  },
  timeMain: {
    fontSize: 13, fontWeight: 800, color: '#3D2212',
    margin: 0, letterSpacing: '-0.3px',
  },
  timeSub: {
    fontSize: 10, color: '#A07060', margin: 0, fontWeight: 600,
  },

  /* Icon Button (Bell) */
  iconBtn: {
    width: 40, height: 40, borderRadius: 11,
    border: '1px solid #F1F5F9',
    cursor: 'pointer', display: 'flex',
    alignItems: 'center', justifyContent: 'center',
    transition: 'all 0.18s ease',
  },
  notifDot: {
    position: 'absolute', top: -2, right: -2,
    width: 7, height: 7, borderRadius: '50%',
    backgroundColor: '#EF4444',
    border: '1.5px solid #fff',
  },

  vDivider: { width: 1, height: 30, backgroundColor: '#F1F5F9' },

  /* Profile */
  profileChip: {
    display: 'flex', alignItems: 'center', gap: 10,
    padding: '6px 12px 6px 6px',
    borderRadius: 14, border: '1px solid #F1F5F9',
    cursor: 'pointer', transition: 'all 0.18s ease',
  },
  avatar: {
    width: 34, height: 34, borderRadius: 10,
    background: 'linear-gradient(135deg,#5C4033,#8B6355)',
    display: 'flex', justifyContent: 'center', alignItems: 'center',
    color: '#fff', fontSize: 14, fontWeight: 800,
    boxShadow: '0 3px 8px rgba(92,64,51,0.35)',
    flexShrink: 0,
  },
  profileInfo: { display: 'flex', flexDirection: 'column' },
  profileName: { fontSize: 12, fontWeight: 800, color: '#1A1A2E', margin: 0 },
  profileRole: { fontSize: 10, color: '#94A3B8', margin: 0, fontWeight: 600 },
};