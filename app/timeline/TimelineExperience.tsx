'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { CalendarDays, Filter, RefreshCw } from 'lucide-react';

export type TimelineItem = {
  id: string;
  source?: string;
  domain: string;
  recordType?: string;
  slug?: string | null;
  locale?: string;
  title: string;
  titleAr?: string | null;
  titleEn?: string | null;
  excerpt?: string | null;
  canonicalPath: string;
  imageUrl?: string | null;
  publishedAt: string;
  tags?: string[];
};

type TimelineResponse = {
  data?: TimelineItem[];
  nextCursor?: string | null;
  total?: number;
};

type Props = {
  locale: 'ar' | 'en';
  initialItems?: TimelineItem[];
};

const domainOrder = [
  'all',
  'personal',
  'publishing',
  'projects',
  'academic',
  'credentials',
  'achievements',
  'events',
] as const;

export default function TimelineExperience({ locale, initialItems = [] }: Props) {
  const en = locale === 'en';
  const prefix = en ? '/en' : '';
  const [items, setItems] = useState<TimelineItem[]>(initialItems);
  const [domain, setDomain] = useState<string>('all');
  const [year, setYear] = useState<string>('all');
  const [nextCursor, setNextCursor] = useState<string | null>(null);
  const [total, setTotal] = useState<number>(initialItems.length);
  const [loading, setLoading] = useState<boolean>(initialItems.length === 0);
  const [loadingMore, setLoadingMore] = useState<boolean>(false);
  const [error, setError] = useState<string>('');

  const loadTimeline = useCallback(
    async (selectedDomain: string, cursor: string | null = null, append = false) => {
      if (append) setLoadingMore(true);
      else setLoading(true);
      setError('');
      try {
        const params = new URLSearchParams({ locale, limit: '20' });
        if (selectedDomain && selectedDomain !== 'all') params.set('domain', selectedDomain);
        if (cursor) params.set('cursor', cursor);
        const response = await fetch(`/api/public/timeline?${params.toString()}`, {
          headers: { Accept: 'application/json' },
        });
        if (!response.ok) {
          throw new Error(en ? 'Unable to load timeline records right now.' : 'تعذر تحميل الموجز الزمني حالياً.');
        }
        const payload = (await response.json()) as TimelineResponse;
        const rows = Array.isArray(payload.data) ? payload.data : [];
        setItems((current) => {
          if (!append) return rows;
          const seen = new Set(current.map((item) => item.id));
          return [...current, ...rows.filter((item) => !seen.has(item.id))];
        });
        setNextCursor(payload.nextCursor ?? null);
        setTotal(typeof payload.total === 'number' ? payload.total : rows.length);
      } catch (err) {
        setError(err instanceof Error ? err.message : (en ? 'Timeline request failed.' : 'فشل تحميل الموجز الزمني.'));
      } finally {
        setLoading(false);
        setLoadingMore(false);
      }
    },
    [en, locale],
  );

  useEffect(() => {
    void loadTimeline(domain, null, false);
  }, [domain, loadTimeline]);

  const years = useMemo(() => {
    const values = new Set(
      items
        .map((item) => new Date(item.publishedAt).getUTCFullYear())
        .filter((value) => Number.isFinite(value)),
    );
    return [...values].sort((a, b) => b - a).map(String);
  }, [items]);

  const visible = useMemo(() => {
    return items.filter((item) => {
      const itemYear = String(new Date(item.publishedAt).getUTCFullYear());
      const matchesDomain = domain === 'all' || item.domain === domain;
      const matchesYear = year === 'all' || itemYear === year;
      return matchesDomain && matchesYear;
    });
  }, [domain, items, year]);

  const label = (value: string) => {
    const labels: Record<string, [string, string]> = {
      all: ['الكل', 'All'],
      personal: ['الحياة الشخصية', 'Personal'],
      publishing: ['المنشورات', 'Publishing'],
      projects: ['المشاريع', 'Projects'],
      achievements: ['الإنجازات', 'Achievements'],
      credentials: ['الشهادات', 'Credentials'],
      academic: ['الأكاديمي', 'Academic'],
      events: ['الفعاليات', 'Events'],
      diary: ['يومية', 'Diary'],
      article: ['مقال', 'Article'],
      project: ['مشروع', 'Project'],
      achievement: ['إنجاز', 'Achievement'],
      credential: ['شهادة', 'Credential'],
      education: ['تعليم', 'Education'],
    };
    return labels[value]?.[en ? 1 : 0] || value;
  };

  const localizeHref = (path: string) => {
    if (!path.startsWith('/')) return path;
    if (!en) return path;
    if (path === '/' || path === '/en') return '/en';
    return path.startsWith('/en/') ? path : `/en${path}`;
  };

  const formatDate = (value: string) => {
    const date = new Date(value);
    return Number.isNaN(date.getTime())
      ? ''
      : new Intl.DateTimeFormat(en ? 'en' : 'ar', { dateStyle: 'medium', timeZone: 'UTC' }).format(date);
  };

  return (
    <section className="mghal-timeline-experience" aria-label={en ? 'Unified timeline' : 'الموجز الزمني الموحد'}>
      <div className="mghal-timeline-filters" role="group" aria-label={en ? 'Filter timeline by domain' : 'تصفية الموجز حسب المجال'}>
        {domainOrder.map((value) => (
          <button
            key={value}
            type="button"
            onClick={() => {
              setYear('all');
              setDomain(value);
            }}
            aria-pressed={domain === value}
          >
            {label(value)}
          </button>
        ))}
        <label className="mghal-timeline-year">
          <span><Filter size={14} aria-hidden="true" /> {en ? 'Year' : 'السنة'}</span>
          <select value={year} onChange={(event) => setYear(event.target.value)}>
            <option value="all">{en ? 'All years' : 'كل السنوات'}</option>
            {years.map((value) => (
              <option key={value} value={value}>
                {value}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="mghal-timeline-summary" aria-live="polite">
        <span>
          <CalendarDays size={15} aria-hidden="true" />{' '}
          {en ? `Showing ${visible.length} of ${total} records` : `يعرض ${visible.length} من أصل ${total} سجل`}
        </span>
        <button type="button" className="mghal-timeline-refresh" onClick={() => void loadTimeline(domain, null, false)} disabled={loading}>
          <RefreshCw size={14} aria-hidden="true" /> {en ? 'Refresh' : 'تحديث'}
        </button>
      </div>

      {error ? (
        <div className="mghal-timeline-empty" role="alert">
          <h2>{en ? 'Timeline temporarily unavailable' : 'تعذر عرض الموجز مؤقتاً'}</h2>
          <p>{error}</p>
          <button type="button" onClick={() => void loadTimeline(domain, null, false)}>
            {en ? 'Try again' : 'إعادة المحاولة'}
          </button>
        </div>
      ) : loading ? (
        <div className="mghal-timeline-empty" role="status" aria-busy="true">
          <p>{en ? 'Loading chronological records…' : 'جارٍ تحميل السجلات الزمنية…'}</p>
        </div>
      ) : visible.length ? (
        <>
          <div className="mghal-timeline-list">
            {visible.map((item) => {
              const title = en ? (item.titleEn || item.title) : (item.titleAr || item.title);
              const href = localizeHref(item.canonicalPath || `${prefix}/timeline`);
              return (
                <article className="mghal-timeline-card" key={item.id}>
                  <div className="mghal-timeline-card-copy">
                    <div className="mghal-timeline-meta">
                      <span>{label(item.domain)}</span>
                      {item.recordType && <span>{label(item.recordType)}</span>}
                      <time dateTime={item.publishedAt}>{formatDate(item.publishedAt)}</time>
                    </div>
                    <h2 dir="auto"><Link href={href}>{title}</Link></h2>
                    {item.excerpt && (
                      <p dir="auto">
                        {item.excerpt.slice(0, 280)}
                        {item.excerpt.length > 280 ? '…' : ''}
                      </p>
                    )}
                    {item.tags?.length ? (
                      <div className="mghal-tags" style={{ marginBottom: 10 }}>
                        {item.tags.slice(0, 4).map((tag) => (
                          <span key={tag}>{tag}</span>
                        ))}
                      </div>
                    ) : null}
                    <Link className="mghal-timeline-open" href={href}>
                      {en ? 'Open record' : 'فتح السجل'} ↗
                    </Link>
                  </div>
                  {item.imageUrl && (
                    <Link className="mghal-timeline-media" href={href} aria-label={title}>
                      <Image src={item.imageUrl} alt="" fill sizes="(max-width: 700px) 100vw, 280px" unoptimized />
                    </Link>
                  )}
                </article>
              );
            })}
          </div>
          {nextCursor && (
            <div className="mghal-timeline-more">
              <button type="button" onClick={() => void loadTimeline(domain, nextCursor, true)} disabled={loadingMore}>
                {loadingMore ? (en ? 'Loading…' : 'جارٍ التحميل…') : (en ? 'Load more records' : 'عرض المزيد من السجلات')}
              </button>
            </div>
          )}
        </>
      ) : (
        <div className="mghal-timeline-empty" aria-live="polite">
          <h2>{en ? 'No records match these filters' : 'لا توجد سجلات تطابق عوامل التصفية'}</h2>
          <p>{en ? 'The timeline displays only verified published records from the platform.' : 'يعرض الموجز السجلات المنشورة فعلياً في المنظومة فقط.'}</p>
          {(domain !== 'all' || year !== 'all') && (
            <button
              type="button"
              onClick={() => {
                setDomain('all');
                setYear('all');
              }}
            >
              {en ? 'Clear filters' : 'مسح التصفية'}
            </button>
          )}
        </div>
      )}
    </section>
  );
}
