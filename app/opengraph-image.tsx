import { ImageResponse } from 'next/og';

export const runtime = 'edge';
export const alt = 'KELVYNT Technologies — Engineering Tomorrow. Empowering People.';
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          backgroundColor: '#060807',
          padding: '64px 72px',
          color: '#FFFFFF',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '18px' }}>
          <div
            style={{
              width: '56px',
              height: '56px',
              borderRadius: '14px',
              background: 'linear-gradient(135deg, #D4DF55 0%, #2BBF9A 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '30px',
              fontWeight: 900,
              color: '#060807',
            }}
          >
            K
          </div>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <span style={{ fontSize: '28px', fontWeight: 800, letterSpacing: '4px' }}>
              KELVYNT TECHNOLOGIES
            </span>
            <span style={{ fontSize: '15px', color: '#2BBF9A', letterSpacing: '1.5px' }}>
              TECHNOLOGY SERVICES • CAREER DEVELOPMENT
            </span>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', maxWidth: '920px' }}>
          <div style={{ fontSize: '54px', fontWeight: 800, lineHeight: 1.12 }}>
            We Build Technology. We Help People Build Their Future.
          </div>
          <div style={{ fontSize: '23px', color: '#A3A8B0', lineHeight: 1.4 }}>
            Practical web, software, mobile, AI automation &amp; UI/UX engineering alongside
            accessible Career Development programs.
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            borderTop: '1px solid #262B29',
            paddingTop: '24px',
            fontSize: '20px',
            color: '#D4DF55',
          }}
        >
          <span>Engineering Tomorrow. Empowering People.</span>
          <span style={{ color: '#8A8F98' }}>Corporate Website</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
