'use client';

import { useState } from 'react';

export default function Home() {
  const [bgColor, setBgColor] = useState('#ffffff');
  const [logoColor, setLogoColor] = useState('#6366f1');

  const downloadSVG = () => {
    const svg = document.getElementById('logo-svg').outerHTML;
    const blob = new Blob([svg], { type: 'image/svg+xml' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'lyftr-logo.svg';
    a.click();
    URL.revokeObjectURL(url);
  };

  const downloadPNG = () => {
    const svg = document.getElementById('logo-svg');
    const canvas = document.createElement('canvas');
    canvas.width = 800;
    canvas.height = 800;
    const ctx = canvas.getContext('2d');

    const data = new XMLSerializer().serializeToString(svg);
    const img = new Image();
    const blob = new Blob([data], { type: 'image/svg+xml' });
    const url = URL.createObjectURL(blob);

    img.onload = () => {
      ctx.fillStyle = bgColor;
      ctx.fillRect(0, 0, 800, 800);
      ctx.drawImage(img, 0, 0);
      canvas.toBlob((blob) => {
        const pngUrl = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = pngUrl;
        a.download = 'lyftr-logo.png';
        a.click();
        URL.revokeObjectURL(pngUrl);
      });
      URL.revokeObjectURL(url);
    };
    img.src = url;
  };

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: '#f9fafb',
      padding: '2rem',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
    }}>
      <h1 style={{
        fontSize: '2.5rem',
        fontWeight: '700',
        marginBottom: '1rem',
        color: '#111827'
      }}>
        LyftrAi Logo
      </h1>
      <p style={{
        fontSize: '1.125rem',
        color: '#6b7280',
        marginBottom: '3rem',
        textAlign: 'center'
      }}>
        Minimal logo design with customizable colors
      </p>

      <div style={{
        backgroundColor: bgColor,
        padding: '4rem',
        borderRadius: '1rem',
        boxShadow: '0 10px 25px rgba(0, 0, 0, 0.1)',
        marginBottom: '2rem'
      }}>
        <svg
          id="logo-svg"
          width="400"
          height="400"
          viewBox="0 0 400 400"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Upward arrow/lift symbol */}
          <path
            d="M200 80 L280 160 L250 160 L250 280 L150 280 L150 160 L120 160 Z"
            fill={logoColor}
            opacity="0.9"
          />

          {/* AI neural node connections */}
          <circle cx="200" cy="140" r="12" fill={logoColor} />
          <circle cx="165" cy="200" r="8" fill={logoColor} opacity="0.7" />
          <circle cx="235" cy="200" r="8" fill={logoColor} opacity="0.7" />
          <circle cx="200" cy="250" r="10" fill={logoColor} opacity="0.8" />

          {/* Connection lines */}
          <line x1="200" y1="140" x2="165" y2="200" stroke={logoColor} strokeWidth="2" opacity="0.5" />
          <line x1="200" y1="140" x2="235" y2="200" stroke={logoColor} strokeWidth="2" opacity="0.5" />
          <line x1="165" y1="200" x2="200" y2="250" stroke={logoColor} strokeWidth="2" opacity="0.5" />
          <line x1="235" y1="200" x2="200" y2="250" stroke={logoColor} strokeWidth="2" opacity="0.5" />

          {/* Brand name */}
          <text
            x="200"
            y="340"
            fontSize="48"
            fontWeight="700"
            fill={logoColor}
            textAnchor="middle"
            fontFamily="Arial, sans-serif"
          >
            Lyftr
          </text>
          <text
            x="308"
            y="340"
            fontSize="36"
            fontWeight="300"
            fill={logoColor}
            textAnchor="start"
            fontFamily="Arial, sans-serif"
            opacity="0.8"
          >
            Ai
          </text>
        </svg>
      </div>

      <div style={{
        display: 'flex',
        gap: '1.5rem',
        marginBottom: '2rem',
        flexWrap: 'wrap',
        justifyContent: 'center'
      }}>
        <div>
          <label style={{
            display: 'block',
            fontSize: '0.875rem',
            fontWeight: '600',
            color: '#374151',
            marginBottom: '0.5rem'
          }}>
            Logo Color
          </label>
          <input
            type="color"
            value={logoColor}
            onChange={(e) => setLogoColor(e.target.value)}
            style={{
              width: '120px',
              height: '40px',
              border: '2px solid #e5e7eb',
              borderRadius: '0.5rem',
              cursor: 'pointer'
            }}
          />
        </div>
        <div>
          <label style={{
            display: 'block',
            fontSize: '0.875rem',
            fontWeight: '600',
            color: '#374151',
            marginBottom: '0.5rem'
          }}>
            Background
          </label>
          <input
            type="color"
            value={bgColor}
            onChange={(e) => setBgColor(e.target.value)}
            style={{
              width: '120px',
              height: '40px',
              border: '2px solid #e5e7eb',
              borderRadius: '0.5rem',
              cursor: 'pointer'
            }}
          />
        </div>
      </div>

      <div style={{
        display: 'flex',
        gap: '1rem',
        flexWrap: 'wrap',
        justifyContent: 'center'
      }}>
        <button
          onClick={downloadSVG}
          style={{
            backgroundColor: logoColor,
            color: 'white',
            padding: '0.75rem 2rem',
            borderRadius: '0.5rem',
            border: 'none',
            fontSize: '1rem',
            fontWeight: '600',
            cursor: 'pointer',
            transition: 'transform 0.2s',
          }}
          onMouseEnter={(e) => e.target.style.transform = 'scale(1.05)'}
          onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
        >
          Download SVG
        </button>
        <button
          onClick={downloadPNG}
          style={{
            backgroundColor: '#6b7280',
            color: 'white',
            padding: '0.75rem 2rem',
            borderRadius: '0.5rem',
            border: 'none',
            fontSize: '1rem',
            fontWeight: '600',
            cursor: 'pointer',
            transition: 'transform 0.2s',
          }}
          onMouseEnter={(e) => e.target.style.transform = 'scale(1.05)'}
          onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
        >
          Download PNG
        </button>
      </div>

      <div style={{
        marginTop: '3rem',
        padding: '2rem',
        backgroundColor: 'white',
        borderRadius: '0.75rem',
        maxWidth: '600px',
        boxShadow: '0 4px 6px rgba(0, 0, 0, 0.05)'
      }}>
        <h2 style={{
          fontSize: '1.25rem',
          fontWeight: '600',
          color: '#111827',
          marginBottom: '1rem'
        }}>
          Design Concept
        </h2>
        <ul style={{
          color: '#4b5563',
          fontSize: '0.95rem',
          lineHeight: '1.6',
          paddingLeft: '1.5rem'
        }}>
          <li><strong>Upward Arrow:</strong> Represents "lift" - growth, elevation, and progress</li>
          <li><strong>Neural Network:</strong> Connected nodes symbolize AI intelligence</li>
          <li><strong>Clean Typography:</strong> Modern, professional brand name treatment</li>
          <li><strong>Minimalist Style:</strong> Simple, scalable design that works at any size</li>
        </ul>
      </div>
    </div>
  );
}
