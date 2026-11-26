import React, { useState } from 'react';
import { DEV_TEST_STATES, NAVRATRI_SCHEDULE, formatIST } from './NavratriSchedule';

export default function NavratriDevToolbar({
  simulatedStateId,
  onSelectState,
  onResetClock,
  previewQueryActive,
  onTogglePreviewQuery,
  onResetSession,
  isCurrentlyActive,
  isDismissed
}) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div style={{
      position: 'fixed',
      bottom: '16px',
      right: '16px',
      zIndex: 999999,
      fontFamily: 'Inter, system-ui, -apple-system, sans-serif',
      fontSize: '12px'
    }}>
      {/* Collapsed Badge */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            background: '#090d16',
            color: '#ffffff',
            border: '1px solid rgba(220, 38, 38, 0.4)',
            padding: '8px 14px',
            borderRadius: '9999px',
            cursor: 'pointer',
            boxShadow: '0 4px 20px rgba(0,0,0,0.3)',
            fontWeight: 600,
            transition: 'all 0.2s ease'
          }}
          title="Open Navratri Localhost Test Controls"
        >
          <span style={{ fontSize: '14px' }}>🕉️</span>
          <span>Navratri Dev Test</span>
          <span style={{
            display: 'inline-block',
            width: '8px',
            height: '8px',
            borderRadius: '50%',
            backgroundColor: isCurrentlyActive ? '#10b981' : '#64748b'
          }} />
        </button>
      )}

      {/* Expanded Control Box */}
      {isOpen && (
        <div style={{
          width: '320px',
          background: '#0f172a',
          color: '#e2e8f0',
          border: '1px solid #334155',
          borderRadius: '12px',
          padding: '16px',
          boxShadow: '0 12px 30px rgba(0,0,0,0.5)',
          display: 'flex',
          flexDirection: 'column',
          gap: '12px'
        }}>
          {/* Header */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <span style={{ fontSize: '14px' }}>🕉️</span>
              <span style={{ fontWeight: 700, color: '#f8fafc', fontSize: '13px' }}>
                Navratri Dev Testing
              </span>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              style={{
                background: 'none',
                border: 'none',
                color: '#94a3b8',
                cursor: 'pointer',
                fontSize: '16px',
                lineHeight: 1,
                padding: '4px'
              }}
              title="Close panel"
            >
              ✕
            </button>
          </div>

          {/* Current Status Badge */}
          <div style={{
            background: '#1e293b',
            borderRadius: '6px',
            padding: '8px 10px',
            fontSize: '11px',
            display: 'flex',
            flexDirection: 'column',
            gap: '4px'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ color: '#94a3b8' }}>Status:</span>
              <span style={{
                color: isCurrentlyActive ? '#34d399' : '#f87171',
                fontWeight: 700
              }}>
                {isCurrentlyActive ? '● ACTIVE (Showing)' : '○ INACTIVE'}
              </span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: '#94a3b8' }}>Session Dismissed:</span>
              <span style={{ color: isDismissed ? '#fbbf24' : '#94a3b8', fontWeight: 600 }}>
                {isDismissed ? 'Yes' : 'No'}
              </span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: '#94a3b8' }}>Preview Flag:</span>
              <span style={{ color: previewQueryActive ? '#38bdf8' : '#94a3b8', fontWeight: 600 }}>
                {previewQueryActive ? '?navratriPreview=true' : 'None'}
              </span>
            </div>
          </div>

          {/* 4 State Test Buttons */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <span style={{ fontSize: '11px', fontWeight: 600, color: '#cbd5e1', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Test Required States (IST):
            </span>

            {Object.values(DEV_TEST_STATES).map((state) => {
              const isSelected = simulatedStateId === state.id;
              return (
                <button
                  key={state.id}
                  onClick={() => onSelectState(state)}
                  style={{
                    background: isSelected ? '#dc2626' : '#1e293b',
                    color: '#ffffff',
                    border: isSelected ? '1px solid #ef4444' : '1px solid #334155',
                    borderRadius: '6px',
                    padding: '7px 10px',
                    cursor: 'pointer',
                    fontSize: '11px',
                    textAlign: 'left',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    transition: 'all 0.15s ease'
                  }}
                >
                  <span style={{ fontWeight: isSelected ? 700 : 500 }}>{state.label}</span>
                  <span style={{
                    fontSize: '10px',
                    opacity: 0.8,
                    background: state.expectedActive ? 'rgba(16, 185, 129, 0.2)' : 'rgba(239, 68, 68, 0.2)',
                    color: state.expectedActive ? '#34d399' : '#f87171',
                    padding: '2px 6px',
                    borderRadius: '4px'
                  }}>
                    {state.expectedActive ? 'Active' : 'Inactive'}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Quick Actions */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '6px', marginTop: '4px' }}>
            <button
              onClick={onResetClock}
              style={{
                background: !simulatedStateId ? '#0284c7' : '#1e293b',
                color: '#ffffff',
                border: '1px solid #334155',
                borderRadius: '6px',
                padding: '6px',
                cursor: 'pointer',
                fontSize: '11px',
                fontWeight: 600
              }}
            >
              🔄 Real Clock
            </button>
            <button
              onClick={onTogglePreviewQuery}
              style={{
                background: previewQueryActive ? '#059669' : '#1e293b',
                color: '#ffffff',
                border: '1px solid #334155',
                borderRadius: '6px',
                padding: '6px',
                cursor: 'pointer',
                fontSize: '11px',
                fontWeight: 600
              }}
            >
              ⚡ Preview Flag
            </button>
          </div>

          <button
            onClick={onResetSession}
            style={{
              background: '#334155',
              color: '#ffffff',
              border: 'none',
              borderRadius: '6px',
              padding: '6px',
              cursor: 'pointer',
              fontSize: '11px',
              fontWeight: 500
            }}
          >
            🧹 Reset Session Storage (Show Again)
          </button>

          <div style={{ fontSize: '10px', color: '#64748b', textAlign: 'center', borderTop: '1px solid #1e293b', paddingTop: '6px' }}>
            Localhost Only • Omitted in Production Build
          </div>
        </div>
      )}
    </div>
  );
}
