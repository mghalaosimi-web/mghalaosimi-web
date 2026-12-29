'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

export default function SiteExperience() {
  const pathname = usePathname();

  useEffect(() => {
    window.dispatchEvent(new Event('mghal:route-change'));
  }, [pathname]);

  useEffect(() => {
    if (process.env.NODE_ENV !== 'production') return;

    const loadScript = (src: string) => new Promise<void>((resolve) => {
      const existing = document.querySelector<HTMLScriptElement>(`script[data-mghal-experience="${src}"]`);
      if (existing) {
        if (existing.dataset.loaded === 'true') resolve();
        else {
          existing.addEventListener('load', () => resolve(), { once: true });
          existing.addEventListener('error', () => resolve(), { once: true });
        }
        return;
      }

      const script = document.createElement('script');
      script.src = src;
      script.defer = true;
      script.dataset.mghalExperience = src;
      script.addEventListener('load', () => {
        script.dataset.loaded = 'true';
        resolve();
      }, { once: true });
      script.addEventListener('error', () => resolve(), { once: true });
      document.body.appendChild(script);
    });

    let launchTimer: number | undefined;
    const launchEngagement = () => {
      // The legacy enhancer mutates DOM nodes. Defer it until the document has
      // completed loading and React's initial hydration work has settled.
      launchTimer = window.setTimeout(() => {
        void (async () => {
          await loadScript('/assets/visitor-tracking.js');
          await loadScript('/assets/social-engagement.js');
        })();
      }, 1500);
    };

    if (document.readyState === 'complete') launchEngagement();
    else window.addEventListener('load', launchEngagement, { once: true });

    return () => {
      window.removeEventListener('load', launchEngagement);
      if (launchTimer !== undefined) window.clearTimeout(launchTimer);
    };
  }, []);

  useEffect(() => {
    if (process.env.NODE_ENV !== 'production') return;
    if (!('serviceWorker' in navigator) || window.location.protocol !== 'https:') return;

    void navigator.serviceWorker
      .register('/sw.js', { scope: '/', updateViaCache: 'none' })
      .catch(() => undefined);

    const onBeforeInstall = (event: Event) => {
      event.preventDefault();
      const promptEvent = event as Event & { prompt?: () => Promise<void>; userChoice?: Promise<{ outcome: string }> };
      if (document.getElementById('mghal-pwa-install-btn')) return;
      const btn = document.createElement('button');
      btn.id = 'mghal-pwa-install-btn';
      btn.type = 'button';
      const isEn = document.documentElement.lang.toLowerCase().startsWith('en');
      btn.textContent = isEn ? 'Install App 📲' : 'تثبيت التطبيق 📲';
      btn.style.cssText = 'position:fixed;bottom:74px;inset-inline-end:16px;z-index:60;padding:10px 16px;border-radius:999px;border:1px solid rgba(234,179,8,.55);background:#0c1f3f;color:#facc15;font-weight:700;font-size:12.5px;box-shadow:0 8px 24px rgba(0,0,0,.28);cursor:pointer';
      btn.onclick = async () => {
        btn.disabled = true;
        try { await promptEvent.prompt?.(); await promptEvent.userChoice; } catch {}
        btn.remove();
      };
      document.body.appendChild(btn);
    };
    window.addEventListener('beforeinstallprompt', onBeforeInstall);
    return () => window.removeEventListener('beforeinstallprompt', onBeforeInstall);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    let frame = 0;

    const updateProgress = () => {
      frame = 0;
      const scrollableHeight = Math.max(0, root.scrollHeight - window.innerHeight);
      const progress = scrollableHeight > 0
        ? Math.min(1, Math.max(0, window.scrollY / scrollableHeight))
        : 0;
      root.style.setProperty('--mghal-reading-progress', String(progress));
    };

    const scheduleUpdate = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(updateProgress);
    };

    scheduleUpdate();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate, { passive: true });

    const observer = typeof ResizeObserver === 'undefined'
      ? null
      : new ResizeObserver(scheduleUpdate);
    observer?.observe(document.body);

    return () => {
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
      if (frame) window.cancelAnimationFrame(frame);
      observer?.disconnect();
      root.style.removeProperty('--mghal-reading-progress');
    };
  }, []);

  return <div className="mghal-reading-progress" aria-hidden="true" />;
}
