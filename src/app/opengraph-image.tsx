import { ImageResponse } from 'next/og';
import { SITE_DESCRIPTION, SITE_NAME } from '@/lib/site';

export const alt = 'Dudev – Desenvolvedor Front-end';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpengraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        padding: '80px',
        background: '#282a36',
        color: '#f8f8f2'
      }}
    >
      <div style={{ fontSize: 28, color: '#bd93f9', letterSpacing: 6 }}>
        PORTFÓLIO
      </div>
      <div style={{ fontSize: 120, fontWeight: 800, marginTop: 16 }}>
        {SITE_NAME}
      </div>
      <div style={{ fontSize: 48, marginTop: 8, color: '#ffb86c' }}>
        Desenvolvedor Front-end
      </div>
      <div
        style={{
          fontSize: 28,
          marginTop: 40,
          maxWidth: 900,
          color: '#6272a4'
        }}
      >
        {SITE_DESCRIPTION}
      </div>
    </div>,
    size
  );
}
