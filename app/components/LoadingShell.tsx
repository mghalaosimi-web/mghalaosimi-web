export default function LoadingShell({ locale = 'ar' }: { locale?: 'ar' | 'en' }) {
  const isEn = locale === 'en';
  return (
    <main
      id="main"
      aria-busy="true"
      dir={isEn ? 'ltr' : 'rtl'}
      className="mghal-state-shell"
      style={{
        minHeight: '65vh',
        display: 'grid',
        placeItems: 'center',
        padding: 32,
        background: 'var(--mghal-color-bg, #0B1220)',
        color: 'var(--mghal-color-text, #EEE9DF)',
      }}
    >
      <div style={{ display: 'grid', justifyItems: 'center', gap: 16 }}>
        <div
          aria-hidden="true"
          style={{
            width: 44,
            height: 44,
            border: '3px solid var(--mghal-color-border, rgba(212,175,55,.24))',
            borderTopColor: 'var(--mghal-color-gold, #D4AF37)',
            borderRadius: '50%',
            animation: 'mghal-spin 1s linear infinite',
          }}
        />
        <strong style={{ fontSize: 18, letterSpacing: '0.08em' }}>M.GH.AL</strong>
        <span style={{ color: 'var(--mghal-color-muted, #5B6678)', fontSize: 14 }}>
          {isEn ? 'Loading content…' : 'جارٍ تحميل المحتوى…'}
        </span>
      </div>
      <style>{'@keyframes mghal-spin{to{transform:rotate(360deg)}} @media(prefers-reduced-motion:reduce){*{animation:none!important}}'}</style>
    </main>
  );
}
