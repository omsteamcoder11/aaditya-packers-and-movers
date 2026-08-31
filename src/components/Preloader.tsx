'use client'

import { useEffect, useState } from 'react'

export default function Preloader() {
  const [loading, setLoading] = useState(true)
  const [fadeOut, setFadeOut] = useState(false)

  useEffect(() => {
    const fadeTimer = setTimeout(() => setFadeOut(true), 250)
    const removeTimer = setTimeout(() => setLoading(false), 550)
    return () => {
      clearTimeout(fadeTimer)
      clearTimeout(removeTimer)
    }
  }, [])

  if (!loading) return null

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)',
        zIndex: 9999,
        opacity: fadeOut ? 0 : 1,
        transform: fadeOut ? 'scale(1.03)' : 'scale(1)',
        transition: 'opacity 0.35s ease, transform 0.35s ease',
      }}
    >
      <div style={{ position: 'relative', width: 64, height: 64 }}>
        <div
          style={{
            position: 'absolute',
            inset: 0,
            borderRadius: '50%',
            background: 'conic-gradient(from 0deg, transparent, #f97316)',
            animation: 'spin 0.9s linear infinite',
            mask: 'radial-gradient(farthest-side, transparent calc(100% - 4px), #000 calc(100% - 4px))',
            WebkitMask: 'radial-gradient(farthest-side, transparent calc(100% - 4px), #000 calc(100% - 4px))',
          }}
        />
      </div>

      <p
        style={{
          marginTop: 28,
          color: '#f1f5f9',
          fontFamily: 'sans-serif',
          fontSize: 15,
          fontWeight: 500,
          letterSpacing: 2.5,
          textTransform: 'uppercase',
          opacity: 0.9,
        }}
      >
        Aaditya Packers & Movers
      </p>

      <div
        style={{
          marginTop: 10,
          width: 32,
          height: 2,
          background: 'linear-gradient(90deg, transparent, #f97316, transparent)',
          animation: 'pulse 1.2s ease-in-out infinite',
        }}
      />

      <style>{`
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
        @keyframes pulse {
          0%, 100% { opacity: 0.4; width: 24px; }
          50% { opacity: 1; width: 48px; }
        }
      `}</style>
    </div>
  )
}