'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { BarChart3, ClipboardList } from 'lucide-react';
import type { PublicAdminRecord } from '../academic/AcademicExperience';

type RecordsResponse = { data?: PublicAdminRecord[] };

export default function SurveysListClient({ locale }: { locale: 'ar' | 'en' }) {
  const en = locale === 'en';
  const prefix = en ? '/en' : '';
  const [surveys, setSurveys] = useState<PublicAdminRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    (async () => {
      setLoading(true);
      setError('');
      try {
        const res = await fetch('/api/public/records?domain=surveys&limit=50', {
          headers: { Accept: 'application/json' },
        });
        if (!res.ok) throw new Error(en ? 'Unable to load surveys right now.' : 'تعذر تحميل الاستطلاعات حالياً.');
        const json = (await res.json()) as RecordsResponse;
        if (active) setSurveys(Array.isArray(json.data) ? json.data : []);
      } catch (err) {
        if (active) setError(err instanceof Error ? err.message : (en ? 'Request failed.' : 'تعذر التحميل.'));
      } finally {
        if (active) setLoading(false);
      }
    })();
    return () => {
      active = false;
    };
  }, [en]);

  if (error) {
    return (
      <section className="mghal-posts-empty" role="alert">
        <p>{error}</p>
      </section>
    );
  }

  if (loading) {
    return (
      <section className="mghal-posts-empty" role="status" aria-busy="true">
        <p>{en ? 'Loading active public surveys…' : 'جارٍ تحميل الاستطلاعات والاستبانات المنشورة…'}</p>
      </section>
    );
  }

  if (!surveys.length) {
    return (
      <section className="mghal-posts-empty" aria-live="polite">
        <h2>{en ? 'No active public surveys right now' : 'لا توجد استطلاعات منشورة حالياً'}</h2>
        <p>
          {en
            ? 'Published surveys and community polls will appear here automatically once opened.'
            : 'تظهر الاستبانات والاستطلاعات العامة هنا تلقائياً عند نشرها وفتح باب المشاركة.'}
        </p>
      </section>
    );
  }

  return (
    <section className="mghal-grid" style={{ marginTop: 28 }} aria-label={en ? 'Published surveys' : 'الاستطلاعات المنشورة'}>
      {surveys.map((survey) => {
        const slug = survey.slug || survey.id;
        const title = en ? (survey.title_en || survey.title_ar) : (survey.title_ar || survey.title_en);
        const summary = en ? (survey.summary_en || survey.summary_ar) : (survey.summary_ar || survey.summary_en);
        return (
          <article className="mghal-card" key={survey.id}>
            <span className="mghal-status">
              <ClipboardList size={12} aria-hidden="true" /> {survey.record_type || (en ? 'Survey' : 'استطلاع')}
            </span>
            <h3><Link href={`${prefix}/surveys/${encodeURIComponent(slug)}`}>{title}</Link></h3>
            {summary && <p>{summary}</p>}
            <Link href={`${prefix}/surveys/${encodeURIComponent(slug)}`} style={{ marginTop: 'auto', display: 'inline-flex', alignItems: 'center', gap: 6, minHeight: 44 }}>
              <BarChart3 size={15} aria-hidden="true" /> {en ? 'Participate / View survey' : 'المشاركة وعرض الاستطلاع'} ↗
            </Link>
          </article>
        );
      })}
    </section>
  );
}
