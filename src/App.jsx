import React, { useState } from 'react';

function App() {
  const [isDarkMode, setIsDarkMode] = useState(false);

  const toggleTheme = () => {
    setIsDarkMode((prev) => !prev);
  };

  // Theme ke mutabiq rangon (colors) ka setup
  const theme = {
    cardBg: isDarkMode ? '#111827' : '#ffffff',
    textPrimary: isDarkMode ? '#f9fafb' : '#111827',
    textSecondary: isDarkMode ? '#9ca3af' : '#4b5563',
    border: isDarkMode ? '#1f2937' : '#e5e7eb',
    badgeBg: isDarkMode ? 'rgba(56, 189, 248, 0.15)' : '#e0f2fe',
    badgeText: isDarkMode ? '#38bdf8' : '#0284c7',
    statsBg: isDarkMode ? '#1f2937' : '#f8fafc',
    toggleBg: isDarkMode ? '#374151' : '#f3f4f6',
    buttonBg: isDarkMode ? '#38bdf8' : '#111827',
    buttonText: isDarkMode ? '#0f172a' : '#ffffff',
  };

  return (
    <div
      style={{
        maxWidth: '380px',
        margin: '40px auto',
        backgroundColor: theme.cardBg,
        color: theme.textPrimary,
        borderRadius: '20px',
        border: `1px solid ${theme.border}`,
        boxShadow: isDarkMode
          ? '0 20px 25px -5px rgba(0, 0, 0, 0.5)'
          : '0 20px 25px -5px rgba(0, 0, 0, 0.08)',
        overflow: 'hidden',
        fontFamily: "'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
        transition: 'all 0.35s ease',
      }}
    >
      {/* Top Gradient Banner & Toggle Button */}
      <div
        style={{
          height: '110px',
          background: isDarkMode
            ? 'linear-gradient(135deg, #0f172a 0%, #1e3a8a 100%)'
            : 'linear-gradient(135deg, #38bdf8 0%, #818cf8 100%)',
          position: 'relative',
          padding: '16px',
          display: 'flex',
          justifyContent: 'flex-end',
          alignItems: 'flex-start',
        }}
      >
        <button
          onClick={toggleTheme}
          title="Theme Tabdeel Karein"
          style={{
            backgroundColor: theme.cardBg,
            color: theme.textPrimary,
            border: `1px solid ${theme.border}`,
            borderRadius: '50px',
            padding: '6px 14px',
            fontSize: '13px',
            fontWeight: '600',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
            transition: 'all 0.3s ease',
          }}
        >
          <span>{isDarkMode ? '☀️' : '🌙'}</span>
          <span>{isDarkMode ? 'Light' : 'Dark'}</span>
        </button>
      </div>

      {/* Card Body */}
      <div style={{ padding: '0 24px 24px 24px', position: 'relative' }}>
        {/* Profile Avatar */}
        <div
          style={{
            width: '76px',
            height: '76px',
            borderRadius: '50%',
            backgroundColor: isDarkMode ? '#1e293b' : '#f1f5f9',
            border: `4px solid ${theme.cardBg}`,
            marginTop: '-38px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '32px',
            boxShadow: '0 4px 10px rgba(0,0,0,0.1)',
            transition: 'border-color 0.35s ease',
          }}
        >
          👨‍💻
        </div>

        {/* Name & Badge */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginTop: '12px',
          }}
        >
          <div>
            <h2 style={{ margin: 0, fontSize: '20px', fontWeight: '700' }}>
              Syed Hassan
            </h2>
            <p
              style={{
                margin: '4px 0 0 0',
                fontSize: '14px',
                color: theme.textSecondary,
              }}
            >
              Frontend Developer
            </p>
          </div>
          <span
            style={{
              backgroundColor: theme.badgeBg,
              color: theme.badgeText,
              padding: '4px 12px',
              borderRadius: '20px',
              fontSize: '12px',
              fontWeight: '600',
            }}
          >
            Pro Member
          </span>
        </div>

        {/* Bio */}
        <p
          style={{
            marginTop: '16px',
            fontSize: '14px',
            lineHeight: '1.6',
            color: theme.textSecondary,
          }}
        >
          React aur modern UI/UX design mein maharat. Khoobsurat aur fast web
          applications banane ka shauq rakhta hoon.
        </p>

        {/* Stats Section */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-around',
            backgroundColor: theme.statsBg,
            padding: '14px',
            borderRadius: '14px',
            marginTop: '20px',
            transition: 'background-color 0.35s ease',
          }}
        >
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontWeight: '700', fontSize: '16px' }}>48</div>
            <div style={{ fontSize: '12px', color: theme.textSecondary }}>
              Projects
            </div>
          </div>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontWeight: '700', fontSize: '16px' }}>12.4k</div>
            <div style={{ fontSize: '12px', color: theme.textSecondary }}>
              Followers
            </div>
          </div>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontWeight: '700', fontSize: '16px' }}>4.9★</div>
            <div style={{ fontSize: '12px', color: theme.textSecondary }}>
              Rating
            </div>
          </div>
        </div>

        {/* Action Button */}
        <button
          style={{
            width: '100%',
            marginTop: '20px',
            padding: '12px',
            borderRadius: '12px',
            border: 'none',
            backgroundColor: theme.buttonBg,
            color: theme.buttonText,
            fontSize: '15px',
            fontWeight: '600',
            cursor: 'pointer',
            transition: 'all 0.3s ease',
          }}
        >
          Connect 
        </button>
      </div>
    </div>
  );
}

export default App;
