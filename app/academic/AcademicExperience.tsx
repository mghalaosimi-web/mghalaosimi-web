'use client';

import Link from 'next/link';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { BookOpen, GraduationCap, Search, Users } from 'lucide-react';

export type PublicAdminRecord = {
  id: string;
  domain: string;
  record_type: string;
  slug: string | null;
  title_ar: string;
  title_en: string;
  summary_ar?: string | null;
  summary_en?: string | null;
  body_ar?: string | null;
  body_en?: string | null;
  payload?: Record<string, unknown> | null;
  published_at?: string | null;
  starts_at?: string | null;
  ends_at?: string | null;
};

type RecordsResponse = {
  data?: PublicAdminRecord[];
  total?: number;
};

export default function AcademicExperience({ locale }: { locale: 'ar' | 'en' }) {
  const en = locale === 'en';
  const prefix = en ? '/en' : '';
  const [tab, setTab] = useState<'all' | 'academic' | 'contributions'>('all');
  const [query, setQuery] = useState('');
  const [records, setRecords] = useState<PublicAdminRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadRecords = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const [acadRes, contribRes] = await Promise.all([
        fetch('/api/public/records?domain=academic&limit=50', { headers: { Accept: 'application/json' } }),
        fetch('/api/public/records?domain=contributions&limit=50', { headers: { Accept: 'application/json' } }),
      ]);
      if (!acadRes.ok && !contribRes.ok) {
        throw new Error(en ? 'Unable to load academic records right now.' : 'تعذر تحميل السجلات الأكاديمية حالياً.');
      }
      const acadJson = acadRes.ok ? ((await acadRes.json()) as RecordsResponse) : { data: [] };
      const contribJson = contribRes.ok ? ((await contribRes.json()) as RecordsResponse) : { data: [] };
      const merged = [
        ...(Array.isArray(acadJson.data) ? acadJson.data : []),
        ...(Array.isArray(contribJson.data) ? contribJson.data : []),
      ];
      setRecords(merged);
    } catch (err) {
      setError(err instanceof Error ? err.message : (en ? 'Academic records unavailable.' : 'السجلات غير متاحة.'));
    } finally {
      setLoading(false);
    }
  }, [en]);

  useEffect(() => {
    void loadRecords();
  }, [loadRecords]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return records.filter((item) => {
      if (tab !== 'all' && item.domain !== tab) return false;
      if (!q) return true;
      return [item.title_ar, item.title_en, item.summary_ar || '', item.summary_en || '', item.record_type]
        .join(' ')
        .toLowerCase()
        .includes(q);
    });
  }, [query, records, tab]);

  const formatDate = (value?: string | null) => {
    if (!value) return '';
    const d = new Date(value);
    return Number.isNaN(d.getTime())
      ? ''
      : new Intl.DateTimeFormat(en ? 'en' : 'ar', { dateStyle: 'medium', timeZone: 'UTC' }).format(d);
  };

  return (
    <section className="mghal-academic-shell" aria-label={en ? 'Academic & contributions records' : 'السجل الأكاديمي والمساهمات'}>
      <section className="mghal-academic-summary">
        <article className="mghal-card">
          <span className="mghal-eyebrow">AL-MANAR COLLEGE · B.SC. IT</span>
          <h2>{en ? 'Academic Foundation' : 'المسار الأكاديمي الموثق'}</h2>
          <p>
            {en
              ? 'Undergraduate Information Technology student at Al-Manar University College for Science and Technology (Hajjah, Yemen; ROR: 00fnphk74), currently at Level 3 and cohort representative.'
              : 'طالب بكالوريوس تقنية المعلومات في كلية المنار الجامعية للعلوم والتكنولوجيا (حجة، اليمن؛ ROR: 00fnphk74)، حالياً في المستوى الثالث ومندوب الدفعة.'}
          </p>
          <div className="mghal-tags">
            <span>Systems Analysis & Design</span>
            <span>Software Development</span>
            <span>Cloud Computing</span>
            <span>Digital Forensics</span>
            <span>IT Project Management</span>
          </div>
          <div style={{ marginTop: 14, display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            <Link href={`${prefix}/institutions#al-manar`}>{en ? 'Institution profile' : 'ملف الكلية'} ↗</Link>
            <Link href={`${prefix}/research`}>{en ? 'Research directions' : 'المسارات البحثية'} ↗</Link>
          </div>
        </article>
      </section>

      <div className="mghal-academic-controls">
        <div className="mghal-filter-row" role="group" aria-label={en ? 'Filter academic domain' : 'تصفية السجلات الأكاديمية'}>
          <button type="button" className={tab === 'all' ? 'active' : ''} aria-pressed={tab === 'all'} onClick={() => setTab('all')}>
            {en ? 'All records' : 'كل السجلات'}
          </button>
          <button type="button" className={tab === 'academic' ? 'active' : ''} aria-pressed={tab === 'academic'} onClick={() => setTab('academic')}>
            <BookOpen size={14} aria-hidden="true" /> {en ? 'Academic coursework' : 'المقررات والدراسة'}
          </button>
          <button type="button" className={tab === 'contributions' ? 'active' : ''} aria-pressed={tab === 'contributions'} onClick={() => setTab('contributions')}>
            <Users size={14} aria-hidden="true" /> {en ? 'College contributions' : 'المساهمات الجامعية'}
          </button>
        </div>
        <label className="mghal-search">
          <Search size={16} aria-hidden="true" />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={en ? 'Search subjects, terms, or contributions…' : 'ابحث في المقررات أو الفصول أو المساهمات…'}
            aria-label={en ? 'Search academic records' : 'البحث في السجلات الأكاديمية'}
          />
        </label>
      </div>

      {error ? (
        <div className="mghal-posts-empty" role="alert">
          <p>{error}</p>
        </div>
      ) : loading ? (
        <div className="mghal-posts-empty" role="status" aria-busy="true">
          <p>{en ? 'Loading published academic and contribution records…' : 'جارٍ تحميل السجلات الأكاديمية والمساهمات المنشورة…'}</p>
        </div>
      ) : filtered.length ? (
        <div className="mghal-grid">
          {filtered.map((record) => {
            const title = en ? (record.title_en || record.title_ar) : (record.title_ar || record.title_en);
            const summary = en ? (record.summary_en || record.summary_ar) : (record.summary_ar || record.summary_en);
            const body = en ? (record.body_en || record.body_ar) : (record.body_ar || record.body_en);
            const dateText = formatDate(record.starts_at || record.published_at);
            return (
              <article className="mghal-card" key={record.id}>
                <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8, alignItems: 'center' }}>
                  <span className="mghal-status">
                    <GraduationCap size={12} aria-hidden="true" /> {record.domain === 'contributions' ? (en ? 'Contribution' : 'مساهمة') : record.record_type}
                  </span>
                  {dateText && <time className="mghal-muted" dateTime={record.starts_at || record.published_at || ''}>{dateText}</time>}
                </div>
                <h3>{title}</h3>
                {summary && <p>{summary}</p>}
                {body && body !== summary && (
                  <details className="mghal-academic-details">
                    <summary>{en ? 'Read details' : 'عرض التفاصيل'}</summary>
                    <p style={{ marginTop: 8, whiteSpace: 'pre-wrap' }}>{body}</p>
                  </details>
                )}
              </article>
            );
          })}
        </div>
      ) : (
        <div className="mghal-posts-empty" aria-live="polite">
          <h2>{en ? 'No published academic records yet' : 'لا توجد سجلات أكاديمية منشورة حالياً'}</h2>
          <p>
            {en
              ? 'Only verified, owner-published academic terms, subjects, and college contributions appear here. No grades or unofficial coursework are fabricated.'
              : 'تظهر هنا فقط الفصول والمقررات والمساهمات الجامعية المنشورة والمعتمدة من المالك، دون اختلاق أي درجات أو نتائج غير موثقة.'}
          </p>
        </div>
      )}
    </section>
  );
}
