import Link from 'next/link';

export default function NotFoundShell({ locale = 'ar' }: { locale?: 'ar' | 'en' }) {
  const isEn = locale === 'en';
  return (
    <main
      id="main"
      dir={isEn ? 'ltr' : 'rtl'}
      className="mghal-state-shell"
      style={{
        minHeight: '65vh',
        display: 'grid',
        placeItems: 'center',
        padding: 28,
        background: 'var(--mghal-color-bg, #0B1220)',
        color: 'var(--mghal-color-text, #EEE9DF)',
        textAlign: 'center',
      }}
    >
      <section style={{ maxWidth: 520, display: 'grid', justifyItems: 'center', gap: 12 }}>
        <span
          style={{
            color: 'var(--mghal-color-gold, #D4AF37)',
            font: '700 12px ui-monospace, monospace',
            letterSpacing: '.16em',
          }}
        >
          M.GH.AL / 404
        </span>
        <h1 style={{ fontSize: 'clamp(56px, 10vw, 100px)', margin: '8px 0', lineHeight: 1 }}>404</h1>
        <h2 style={{ margin: 0, fontSize: 'clamp(20px, 3vw, 28px)' }}>
          {isEn ? 'Page not found' : 'الصفحة غير موجودة'}
        </h2>
        <p style={{ color: 'var(--mghal-color-muted, #5B6678)', lineHeight: 1.9, margin: '4px 0 12px' }}>
          {isEn
            ? 'The link may be incorrect, or the page may have moved to another address.'
            : 'قد يكون الرابط غير صحيح أو أن الصفحة نُقلت إلى عنوان آخر.'}
        </p>
        <Link
          href={isEn ? '/en' : '/'}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            minHeight: 44,
            padding: '11px 20px',
            borderRadius: 8,
            border: '1px solid var(--mghal-color-border-strong, rgba(212,175,55,.48))',
            background: 'var(--mghal-color-surface-raised, #172431)',
            color: 'var(--mghal-color-text, #EEE9DF)',
            fontWeight: 700,
            textDecoration: 'none',
          }}
        >
          {isEn ? 'Return to home page' : 'العودة إلى الرئيسية'}
        </Link>
      </section>
    </main>
  );
}
