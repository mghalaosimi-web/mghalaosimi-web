'use client';

import { useEffect, useMemo, useRef, useState, type KeyboardEvent as ReactKeyboardEvent } from 'react';
import Link from 'next/link';

type SearchRecord = {
  title: string;
  url: string;
  description?: string;
  keywords?: string[];
};

type SearchItem = {
  title: string;
  href: string;
  description: string;
  keywords: string[];
};

type ApiSearchResult = {
  id: string;
  type: string;
  title: string;
  description: string;
  href: string;
  publishedAt?: string;
};

const routeMap: Record<string, string> = {
  '/': '/',
  '/en/': '/',
  '/profile': '/',
  '/profile.html': '/',
  '/en/profile': '/en',
  '/en/profile.html': '/en',
  '/projects': '/projects',
  '/projects.html': '/projects',
  '/en/projects': '/projects',
  '/en/projects.html': '/projects',
  '/certificates': '/credentials',
  '/certificates.html': '/credentials',
  '/en/certificates': '/credentials',
  '/en/certificates.html': '/credentials',
  '/skills': '/skills',
  '/skills.html': '/skills',
  '/en/skills': '/skills',
  '/en/skills.html': '/skills',
  '/education': '/about',
  '/education.html': '/about',
  '/en/education': '/about',
  '/en/education.html': '/about',
  '/contact': '/contact',
  '/contact.html': '/contact',
  '/en/contact': '/contact',
  '/en/contact.html': '/contact',
};

function projectHref(url: string | undefined, isEn: boolean): string | undefined {
  const match = url?.match(/^\/(?:en\/)?projects\/([a-z0-9-]+)\/?$/);
  if (!match) return undefined;
  const slug = match[1];
  const prefix = isEn ? '/en/projects/' : '/projects/';
  return prefix + slug;
}

function localizePath(path: string, isEn: boolean): string {
  if (!path.startsWith('/')) return path;
  if (!isEn) return path === '/en' ? '/' : path.replace(/^\/en\//, '/');
  if (path === '/' || path === '/en' || path === '/en/') return '/en';
  return path.startsWith('/en/') ? path : `/en${path}`;
}

function normalize(value: string): string {
  return value
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[\u064B-\u065F\u0670]/g, '')
    .replace(/[أإآ]/g, 'ا')
    .replace(/ى/g, 'ي')
    .replace(/ة/g, 'ه')
    .replace(/[^\p{L}\p{N}\s]/gu, ' ')
    .replace(/\bm\s+gh\s+al\b/g, 'mghal')
    .replace(/\s+/g, ' ')
    .trim();
}

export default function SiteSearch({ isEn }: { isEn: boolean }) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [index, setIndex] = useState<SearchRecord[] | null>(null);
  const [liveResults, setLiveResults] = useState<SearchItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [loadError, setLoadError] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const resultsRef = useRef<HTMLUListElement>(null);

  const items = useMemo<SearchItem[]>(() => {
    const extras: SearchItem[] = [
      {
        title: isEn ? 'About and professional profile' : 'نبذة عني والملف المهني',
        href: localizePath('/about', isEn),
        description: isEn ? 'Professional identity and academic background.' : 'الهوية المهنية والمسار الأكاديمي.',
        keywords: ['about', 'profile', 'identity', 'نبذة', 'الهوية', 'التعليم'],
      },
      {
        title: isEn ? 'Curriculum Vitae (CV)' : 'السيرة الذاتية التفاعلية (CV)',
        href: localizePath('/cv', isEn),
        description: isEn ? 'Dynamic compiled CV with technical, academic, and concise variants.' : 'السيرة الذاتية التفاعلية بنسخها الشاملة والتقنية والأكاديمية.',
        keywords: ['cv', 'resume', 'سيرة', 'السيرة الذاتية'],
      },
      {
        title: isEn ? 'Unified Timeline' : 'الموجز الزمني الموحد',
        href: localizePath('/timeline', isEn),
        description: isEn ? 'Chronological archive across diaries, posts, projects, and credentials.' : 'عرض زمني موحد لليوميات والمنشورات والمشاريع والشهادات.',
        keywords: ['timeline', 'feed', 'archive', 'موجز', 'الخط الزمني', 'أرشيف'],
      },
      {
        title: isEn ? 'Academic Life & Contributions' : 'الحياة الأكاديمية والمساهمات',
        href: localizePath('/academic', isEn),
        description: isEn ? 'Information Technology study records and college contributions.' : 'السجلات الأكاديمية ومساهمات كلية المنار.',
        keywords: ['academic', 'college', 'university', 'أكاديمي', 'كلية', 'مساهمات'],
      },
      {
        title: isEn ? 'Surveys & Polls' : 'الاستطلاعات والاستبانات',
        href: localizePath('/surveys', isEn),
        description: isEn ? 'Public polls and surveys with privacy-safe aggregates.' : 'الاستطلاعات العامة والنتائج الإجمالية.',
        keywords: ['surveys', 'polls', 'استطلاع', 'استبانة'],
      },
      {
        title: isEn ? 'Labs and interactive work' : 'المعامل والتجارب التفاعلية',
        href: localizePath('/labs', isEn),
        description: isEn ? 'Interactive engineering and learning experiences.' : 'تجارب هندسية وتعليمية تفاعلية.',
        keywords: ['labs', 'experiments', 'معامل', 'تجارب'],
      },
      {
        title: isEn ? 'Research and technical writing' : 'الأبحاث والكتابة التقنية',
        href: localizePath('/research', isEn),
        description: isEn ? 'Research topics and technical publications.' : 'موضوعات البحث والكتابة التقنية.',
        keywords: ['research', 'papers', 'أبحاث', 'بحث', 'نشر'],
      },
    ];
    const indexed: SearchItem[] = (index ?? []).flatMap((record) => {
      const mapped = projectHref(record.url, isEn) ?? routeMap[record.url];
      if (!mapped) return [];
      return [{
        title: record.title,
        href: localizePath(mapped, isEn),
        description: record.description ?? '',
        keywords: record.keywords ?? [],
      }];
    });
    const seen = new Set<string>();
    return [...extras, ...indexed].filter((item) => {
      const key = item.href + '|' + normalize(item.title);
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });
  }, [index, isEn]);

  const results = useMemo(() => {
    const normalizedQuery = normalize(query);
    if (!normalizedQuery) return items.slice(0, 8);
    const terms = normalizedQuery.split(' ');
    const staticMatches = items
      .map((item) => {
        const title = normalize(item.title);
        const details = normalize([item.description, ...item.keywords].join(' '));
        let score = 0;
        for (const term of terms) {
          if (title.includes(term)) score += title === term ? 12 : 7;
          if (details.includes(term)) score += 2;
        }
        return { item, score };
      })
      .filter((entry) => entry.score > 0)
      .sort((a, b) => b.score - a.score)
      .map((entry) => entry.item);

    const seen = new Set<string>();
    const combined: SearchItem[] = [];
    for (const item of [...staticMatches, ...liveResults]) {
      const key = item.href + '|' + normalize(item.title);
      if (seen.has(key)) continue;
      seen.add(key);
      combined.push(item);
      if (combined.length >= 12) break;
    }
    return combined;
  }, [items, liveResults, query]);

  useEffect(() => {
    const onShortcut = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setOpen(true);
      }
    };
    window.addEventListener('keydown', onShortcut);
    return () => window.removeEventListener('keydown', onShortcut);
  }, []);

  useEffect(() => {
    if (!open || index !== null) return;
    let active = true;
    setLoading(true);
    fetch('/assets/search-index.json', { cache: 'force-cache' })
      .then((response) => {
        if (!response.ok) throw new Error('Search index unavailable');
        return response.json() as Promise<SearchRecord[]>;
      })
      .then((records) => {
        if (active && Array.isArray(records)) setIndex(records);
      })
      .catch(() => {
        if (active) {
          setIndex([]);
          setLoadError(true);
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => { active = false; };
  }, [open, index]);

  useEffect(() => {
    const trimmed = query.trim();
    if (!open || trimmed.length < 2) {
      setLiveResults([]);
      return;
    }
    let active = true;
    const timer = window.setTimeout(async () => {
      try {
        const params = new URLSearchParams({
          q: trimmed,
          locale: isEn ? 'en' : 'ar',
          limit: '10',
        });
        const response = await fetch(`/api/public/search?${params.toString()}`, {
          headers: { Accept: 'application/json' },
        });
        if (!response.ok) return;
        const payload = (await response.json()) as { results?: ApiSearchResult[] };
        if (!active || !Array.isArray(payload.results)) return;
        setLiveResults(
          payload.results
            .filter((row) => typeof row.href === 'string' && row.href.startsWith('/'))
            .map((row) => ({
              title: row.title,
              href: localizePath(row.href, isEn),
              description: row.description || '',
              keywords: [row.type],
            })),
        );
      } catch {
        // Live search is additive; static index remains available.
      }
    }, 220);
    return () => {
      active = false;
      window.clearTimeout(timer);
    };
  }, [isEn, open, query]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
      requestAnimationFrame(() => inputRef.current?.focus());
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  const close = () => setOpen(false);

  const moveResultFocus = (event: ReactKeyboardEvent<HTMLUListElement>) => {
    if (!['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(event.key)) return;
    const links = Array.from(event.currentTarget.querySelectorAll<HTMLAnchorElement>('a[href]'));
    if (!links.length) return;
    event.preventDefault();
    const current = links.indexOf(document.activeElement as HTMLAnchorElement);
    if (event.key === 'Home') links[0].focus();
    else if (event.key === 'End') links[links.length - 1].focus();
    else if (event.key === 'ArrowDown') links[Math.min(current + 1, links.length - 1)].focus();
    else links[Math.max(current <= 0 ? links.length : current, 1) - 1].focus();
  };

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        className="mghal-search-trigger"
        aria-label={isEn ? 'Search' : 'بحث'}
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-keyshortcuts="Control+K Meta+K"
        onClick={() => setOpen(true)}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="10.8" cy="10.8" r="6.8" />
          <path d="m16 16 5 5" />
        </svg>
        <span>{isEn ? 'Search' : 'بحث'}</span>
        <kbd aria-hidden="true">Ctrl K</kbd>
      </button>

      <dialog
        ref={dialogRef}
        className="mghal-search-dialog"
        dir={isEn ? 'ltr' : 'rtl'}
        aria-labelledby="mghal-search-title"
        aria-describedby="mghal-search-help"
        onCancel={close}
        onClose={() => {
          setOpen(false);
          setQuery('');
          setLiveResults([]);
          requestAnimationFrame(() => triggerRef.current?.focus());
        }}
        onClick={(event) => {
          if (event.target === dialogRef.current) close();
        }}
      >
        <section className="mghal-search-panel">
          <header className="mghal-search-head">
            <div>
              <p className="mghal-search-eyebrow">M.GH.AL</p>
              <h2 id="mghal-search-title">{isEn ? 'Search the digital hub' : 'ابحث في الهوية الرقمية'}</h2>
            </div>
            <button type="button" className="mghal-search-close" onClick={close}>
              {isEn ? 'Close' : 'إغلاق'} <span aria-hidden="true">×</span>
            </button>
          </header>

          <label className="mghal-search-field">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <circle cx="10.8" cy="10.8" r="6.8" />
              <path d="m16 16 5 5" />
            </svg>
            <input
              ref={inputRef}
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === 'ArrowDown') {
                  event.preventDefault();
                  resultsRef.current?.querySelector('a')?.focus();
                }
              }}
              autoComplete="off"
              placeholder={isEn ? 'Search projects, skills, credentials…' : 'ابحث عن المشاريع أو المهارات أو الشهادات…'}
              aria-label={isEn ? 'Search query' : 'عبارة البحث'}
            />
            <kbd>ESC</kbd>
          </label>

          <p id="mghal-search-help" className="mghal-search-help">
            {isEn ? 'Arabic and English · ↑ ↓ to navigate · Ctrl/⌘ K to open' : 'بحث بالعربية والإنجليزية · ↑ ↓ للتنقل · Ctrl/⌘ K للفتح'}
          </p>

          {loading && <p className="mghal-search-message" role="status">{isEn ? 'Loading search index…' : 'جارٍ تحميل فهرس البحث…'}</p>}
          {loadError && <p className="mghal-search-warning" role="status">{isEn ? 'Some indexed content is unavailable; section links remain available.' : 'تعذر تحميل بعض بيانات البحث؛ ما زالت روابط الأقسام متاحة.'}</p>}

          <ul ref={resultsRef} className="mghal-search-results" onKeyDown={moveResultFocus} aria-label={isEn ? 'Search results' : 'نتائج البحث'}>
            {results.map((item) => (
              <li key={item.href + item.title}>
                <Link href={item.href} onClick={close}>
                  <span className="mghal-search-result-title">{item.title}</span>
                  <span className="mghal-search-result-description">{item.description}</span>
                  <span className="mghal-search-result-arrow" aria-hidden="true">↗</span>
                </Link>
              </li>
            ))}
          </ul>

          {!loading && results.length === 0 && (
            <p className="mghal-search-message" role="status">
              {isEn ? 'No matching results. Try an Arabic or English keyword.' : 'لا توجد نتائج مطابقة. جرّب كلمة بالعربية أو الإنجليزية.'}
            </p>
          )}
        </section>
      </dialog>
    </>
  );
}
