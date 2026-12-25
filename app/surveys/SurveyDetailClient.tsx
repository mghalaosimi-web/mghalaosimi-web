'use client';

import Link from 'next/link';
import { useCallback, useEffect, useState, type FormEvent } from 'react';
import { BarChart3, CheckCircle2, LockKeyhole, Send } from 'lucide-react';

type SurveyQuestion = {
  id: string;
  type: 'single_choice' | 'multiple_choice' | 'rating' | 'boolean' | 'text' | string;
  labelAr?: string;
  labelEn?: string;
  label?: string;
  required?: boolean;
  options?: { value: string; labelAr?: string; labelEn?: string; label?: string }[];
  min?: number;
  max?: number;
};

type AggregateQuestion = {
  id: string;
  label?: string;
  counts?: Record<string, number>;
  average?: number;
  total?: number;
};

type SurveyDetailPayload = {
  id: string;
  slug: string;
  titleAr: string;
  titleEn: string;
  summaryAr?: string | null;
  summaryEn?: string | null;
  status: string;
  anonymousMode?: boolean;
  allowDuplicate?: boolean;
  startsAt?: string | null;
  endsAt?: string | null;
  questions: SurveyQuestion[];
  aggregateResults?: {
    enabled: boolean;
    totalResponses?: number;
    questions?: AggregateQuestion[];
  };
};

const VISITOR_KEY = 'mghal_visitor_v1';

async function resolveVisitorToken(): Promise<string | null> {
  if (typeof window === 'undefined') return null;
  const win = window as unknown as { __mghalVisitorPromise?: Promise<string> | null };
  if (win.__mghalVisitorPromise) {
    try {
      return await win.__mghalVisitorPromise;
    } catch {
      // Fallback below
    }
  }
  try {
    const existing = window.localStorage.getItem(VISITOR_KEY);
    if (existing && existing.length >= 32) return existing;
  } catch {
    // Ignore storage errors
  }
  if (navigator.doNotTrack === '1') return null;
  const promise = (async () => {
    const res = await fetch('/api/public/visitors', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ visitorToken: null, path: window.location.pathname }),
    });
    const data = (await res.json().catch(() => ({}))) as { visitorToken?: string };
    if (!res.ok || !data.visitorToken) throw new Error('Visitor session unavailable');
    try {
      window.localStorage.setItem(VISITOR_KEY, data.visitorToken);
    } catch {
      // Ignore storage errors
    }
    return data.visitorToken;
  })();
  win.__mghalVisitorPromise = promise;
  try {
    return await promise;
  } catch {
    win.__mghalVisitorPromise = null;
    return null;
  }
}

export default function SurveyDetailClient({ slug, locale }: { slug: string; locale: 'ar' | 'en' }) {
  const en = locale === 'en';
  const prefix = en ? '/en' : '';
  const [survey, setSurvey] = useState<SurveyDetailPayload | null>(null);
  const [answers, setAnswers] = useState<Record<string, unknown>>({});
  const [consent, setConsent] = useState(false);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [submittedId, setSubmittedId] = useState<string>('');
  const [error, setError] = useState('');
  const [submitError, setSubmitError] = useState('');

  const loadSurvey = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const response = await fetch(`/api/public/surveys/${encodeURIComponent(slug)}`, {
        headers: { Accept: 'application/json' },
      });
      if (response.status === 404) {
        throw new Error(en ? 'Survey not found or not published.' : 'الاستطلاع غير موجود أو غير منشور.');
      }
      if (!response.ok) {
        throw new Error(en ? 'Unable to load survey details.' : 'تعذر تحميل تفاصيل الاستطلاع.');
      }
      const data = (await response.json()) as SurveyDetailPayload;
      setSurvey(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : (en ? 'Failed to load survey.' : 'فشل تحميل الاستطلاع.'));
    } finally {
      setLoading(false);
    }
  }, [en, slug]);

  useEffect(() => {
    void loadSurvey();
  }, [loadSurvey]);

  const setAnswer = (questionId: string, value: unknown) => {
    setAnswers((prev) => ({ ...prev, [questionId]: value }));
  };

  const toggleMulti = (questionId: string, optionValue: string) => {
    setAnswers((prev) => {
      const current = Array.isArray(prev[questionId]) ? (prev[questionId] as string[]) : [];
      const next = current.includes(optionValue)
        ? current.filter((v) => v !== optionValue)
        : [...current, optionValue];
      return { ...prev, [questionId]: next };
    });
  };

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!survey || submitting) return;
    if (!consent) {
      setSubmitError(en ? 'Please confirm consent before submitting your response.' : 'يرجى تأكيد الموافقة قبل إرسال المشاركة.');
      return;
    }
    setSubmitting(true);
    setSubmitError('');
    try {
      const visitorToken = await resolveVisitorToken();
      const response = await fetch(`/api/public/surveys/${encodeURIComponent(slug)}/responses`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          ...(visitorToken ? { visitorToken } : {}),
          consent: true,
          answers,
        }),
      });
      const result = (await response.json().catch(() => ({}))) as {
        success?: boolean;
        responseId?: string;
        error?: { message?: string };
      };
      if (response.status === 409) {
        throw new Error(
          result.error?.message ||
            (en ? 'You have already submitted a response to this survey.' : 'لقد أرسلت مشاركة مسبقاً في هذا الاستطلاع.'),
        );
      }
      if (!response.ok || result.success !== true) {
        throw new Error(
          result.error?.message || (en ? 'Could not submit survey response.' : 'تعذر إرسال المشاركة.'),
        );
      }
      setSubmittedId(result.responseId || 'recorded');
      void loadSurvey();
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : (en ? 'Submission failed.' : 'فشل الإرسال.'));
    } finally {
      setSubmitting(false);
    }
  }

  if (loading) {
    return (
      <section className="mghal-posts-empty" role="status" aria-busy="true">
        <p>{en ? 'Loading survey…' : 'جارٍ تحميل الاستطلاع…'}</p>
      </section>
    );
  }

  if (error || !survey) {
    return (
      <section className="mghal-posts-empty" role="alert">
        <h2>{en ? 'Survey unavailable' : 'الاستطلاع غير متاح'}</h2>
        <p>{error}</p>
        <Link href={`${prefix}/surveys`}>{en ? '← Back to surveys' : '← العودة إلى الاستطلاعات'}</Link>
      </section>
    );
  }

  const title = en ? (survey.titleEn || survey.titleAr) : (survey.titleAr || survey.titleEn);
  const summary = en ? (survey.summaryEn || survey.summaryAr) : (survey.summaryAr || survey.summaryEn);

  return (
    <section className="mghal-survey-detail" aria-labelledby="survey-title">
      <nav className="mghal-post-detail-nav" aria-label={en ? 'Surveys navigation' : 'التنقل في الاستطلاعات'}>
        <Link href={`${prefix}/surveys`}>{en ? '← All surveys' : 'العودة إلى الاستطلاعات ←'}</Link>
      </nav>
      <header className="mghal-archive-hero">
        <span className="mghal-eyebrow">M.GH.AL / PUBLIC SURVEY</span>
        <h1 id="survey-title">{title}</h1>
        {summary && <p>{summary}</p>}
        <div className="mghal-tags" style={{ marginTop: 14 }}>
          <span>{survey.anonymousMode ? (en ? 'Anonymous participation' : 'مشاركة مجهولة') : (en ? 'Tracked session guard' : 'حماية من التكرار')}</span>
          <span>{survey.status}</span>
        </div>
      </header>

      {submittedId ? (
        <div className="mghal-card" role="status" style={{ marginTop: 24 }}>
          <h2 style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <CheckCircle2 size={20} aria-hidden="true" /> {en ? 'Response recorded' : 'تم تسجيل مشاركتك بنجاح'}
          </h2>
          <p>
            {en
              ? 'Thank you for participating. Your response is stored privately and only counted toward aggregate statistics.'
              : 'شكراً لمشاركتك. تُحفظ إجابتك بخصوصية ولا تُستخدم إلا ضمن الإحصاءات الإجمالية.'}
          </p>
        </div>
      ) : (
        <form className="mghal-card mghal-survey-form" style={{ marginTop: 24 }} onSubmit={onSubmit}>
          {(survey.questions || []).map((q, index) => {
            const qLabel = en ? (q.labelEn || q.label || q.labelAr || q.id) : (q.labelAr || q.label || q.labelEn || q.id);
            return (
              <fieldset className="mghal-survey-question" key={q.id}>
                <legend>
                  <span>{String(index + 1).padStart(2, '0')}</span> {qLabel}
                  {q.required ? ' *' : ''}
                </legend>
                {q.type === 'multiple_choice' && q.options ? (
                  <div className="mghal-survey-options">
                    {q.options.map((opt) => {
                      const optLabel = en ? (opt.labelEn || opt.label || opt.labelAr || opt.value) : (opt.labelAr || opt.label || opt.labelEn || opt.value);
                      const checked = Array.isArray(answers[q.id]) && (answers[q.id] as string[]).includes(opt.value);
                      return (
                        <label key={opt.value} className="mghal-survey-option">
                          <input type="checkbox" checked={checked} onChange={() => toggleMulti(q.id, opt.value)} />
                          <span>{optLabel}</span>
                        </label>
                      );
                    })}
                  </div>
                ) : q.type === 'single_choice' && q.options ? (
                  <div className="mghal-survey-options">
                    {q.options.map((opt) => {
                      const optLabel = en ? (opt.labelEn || opt.label || opt.labelAr || opt.value) : (opt.labelAr || opt.label || opt.labelEn || opt.value);
                      return (
                        <label key={opt.value} className="mghal-survey-option">
                          <input
                            type="radio"
                            name={q.id}
                            value={opt.value}
                            required={q.required}
                            checked={answers[q.id] === opt.value}
                            onChange={() => setAnswer(q.id, opt.value)}
                          />
                          <span>{optLabel}</span>
                        </label>
                      );
                    })}
                  </div>
                ) : q.type === 'boolean' ? (
                  <div className="mghal-survey-options">
                    {[
                      { value: true, label: en ? 'Yes' : 'نعم' },
                      { value: false, label: en ? 'No' : 'لا' },
                    ].map((opt) => (
                      <label key={String(opt.value)} className="mghal-survey-option">
                        <input
                          type="radio"
                          name={q.id}
                          required={q.required}
                          checked={answers[q.id] === opt.value}
                          onChange={() => setAnswer(q.id, opt.value)}
                        />
                        <span>{opt.label}</span>
                      </label>
                    ))}
                  </div>
                ) : q.type === 'rating' ? (
                  <div className="mghal-survey-rating">
                    {Array.from({ length: (q.max ?? 5) - (q.min ?? 1) + 1 }, (_, i) => (q.min ?? 1) + i).map((val) => (
                      <button
                        key={val}
                        type="button"
                        className={answers[q.id] === val ? 'is-active' : ''}
                        aria-pressed={answers[q.id] === val}
                        onClick={() => setAnswer(q.id, val)}
                      >
                        {val}
                      </button>
                    ))}
                  </div>
                ) : (
                  <textarea
                    rows={3}
                    required={q.required}
                    value={typeof answers[q.id] === 'string' ? (answers[q.id] as string) : ''}
                    onChange={(event) => setAnswer(q.id, event.target.value)}
                    placeholder={en ? 'Write your response…' : 'اكتب إجابتك هنا…'}
                  />
                )}
              </fieldset>
            );
          })}

          <label className="mghal-survey-consent">
            <input type="checkbox" checked={consent} onChange={(event) => setConsent(event.target.checked)} required />
            <span>
              <LockKeyhole size={14} aria-hidden="true" />{' '}
              {en
                ? 'I consent to submitting this response. Individual responses remain private and are aggregated without exposing personal identity.'
                : 'أوافق على إرسال مشاركتي؛ وتُحفظ الإجابات الفردية بخصوصية دون إظهار الهوية الشخصية.'}
            </span>
          </label>

          {submitError && (
            <p className="mghal-survey-error" role="alert">
              {submitError}
            </p>
          )}

          <button type="submit" className="mghal-survey-submit" disabled={submitting || !consent}>
            <Send size={16} aria-hidden="true" /> {submitting ? (en ? 'Submitting…' : 'جارٍ الإرسال…') : (en ? 'Submit response' : 'إرسال المشاركة')}
          </button>
        </form>
      )}

      {survey.aggregateResults?.enabled && (
        <section className="mghal-card" style={{ marginTop: 24 }} aria-labelledby="aggregate-title">
          <h2 id="aggregate-title" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <BarChart3 size={18} aria-hidden="true" /> {en ? 'Aggregate Results' : 'النتائج الإجمالية'}
          </h2>
          <p className="mghal-muted">
            {en
              ? `Total responses counted: ${survey.aggregateResults.totalResponses ?? 0}`
              : `إجمالي المشاركات المحتسبة: ${survey.aggregateResults.totalResponses ?? 0}`}
          </p>
          {(survey.aggregateResults.questions || []).map((agg) => (
            <div key={agg.id} className="mghal-survey-agg-row">
              <strong>{agg.label || agg.id}</strong>
              {typeof agg.average === 'number' && (
                <span>{en ? 'Average:' : 'المتوسط:'} {agg.average.toFixed(2)}</span>
              )}
              {agg.counts && (
                <div className="mghal-tags">
                  {Object.entries(agg.counts).map(([opt, count]) => (
                    <span key={opt}>{opt}: {count}</span>
                  ))}
                </div>
              )}
            </div>
          ))}
        </section>
      )}
    </section>
  );
}
