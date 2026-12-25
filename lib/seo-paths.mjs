const localizedRoutes = Object.freeze({
  '/': { ar: '/', en: '/en' },
  '/about': { ar: '/about', en: '/en/about' },
  '/projects': { ar: '/projects', en: '/en/projects' },
  '/skills': { ar: '/skills', en: '/en/skills' },
  '/research': { ar: '/research', en: '/en/research' },
  '/contact': { ar: '/contact', en: '/en/contact' },
  '/labs': { ar: '/labs', en: '/en/labs' },
  '/credentials': { ar: '/credentials', en: '/en/credentials' },
  '/photos': { ar: '/photos', en: '/en/photos' },
  '/diaries': { ar: '/diaries', en: '/en/diaries' },
  '/organizations': { ar: '/organizations', en: '/en/organizations' },
  '/edunivora': { ar: '/edunivora', en: '/en/edunivora' },
  '/posts': { ar: '/posts', en: '/en/posts' },
  '/institutions': { ar: '/institutions', en: '/en/institutions' },
  '/timeline': { ar: '/timeline', en: '/en/timeline' },
  '/cv': { ar: '/cv', en: '/en/cv' },
  '/academic': { ar: '/academic', en: '/en/academic' },
  '/surveys': { ar: '/surveys', en: '/en/surveys' },
  '/achievements': { ar: '/achievements', en: '/en/achievements' },
  '/certificates': { ar: '/credentials', en: '/en/credentials' },
  '/education': { ar: '/education', en: '/en/education' },
  '/knowledge': { ar: '/knowledge', en: '/en/knowledge' },
  '/resume': { ar: '/resume', en: '/en/resume' },
  '/showcase': { ar: '/showcase', en: '/en/showcase' },
});
/** Canonical and reciprocal language URLs for clean React and legacy static routes. */
export function resolveLocalizedAlternates(path, locale) {
  const rawPath = typeof path === 'string' ? path.trim() : '/';
  const withLeadingSlash = rawPath.startsWith('/') ? rawPath : '/' + rawPath;
  const pathname = (withLeadingSlash.split(/[?#]/, 1)[0] || '/')
    .replace(/\/{2,}/g, '/')
    .replace(/\/+$/, '') || '/';
  const organizationMatch = pathname.match(/^\/organizations\/(alaosimi-business-systems|alaosimi-education-technology)$/i);
  if (organizationMatch) {
    const slug = organizationMatch[1].toLowerCase();
    const pair = { ar: '/organizations/' + slug, en: '/en/organizations/' + slug };
    return { canonical: pair[locale], languages: { ar: pair.ar, en: pair.en, 'x-default': pair.ar } };
  }
  const credentialMatch = pathname.match(/^\/(?:credentials|certificates)\/([a-z0-9]+(?:-[a-z0-9]+)*)$/i);
  if (credentialMatch) {
    const slug = credentialMatch[1].toLowerCase();
    const pair = { ar: '/credentials/' + slug, en: '/en/credentials/' + slug };
    return { canonical: pair[locale], languages: { ar: pair.ar, en: pair.en, 'x-default': pair.ar } };
  }
  const diaryMatch = pathname.match(/^\/diaries\/([a-z0-9]+(?:-[a-z0-9]+)*)$/i);
  if (diaryMatch) {
    const slug = diaryMatch[1].toLowerCase();
    const pair = { ar: '/diaries/' + slug, en: '/en/diaries/' + slug };
    return { canonical: pair[locale], languages: { ar: pair.ar, en: pair.en, 'x-default': pair.ar } };
  }
  const projectMatch = pathname.match(/^\/projects\/([a-z0-9]+(?:-[a-z0-9]+)*)$/i);
  if (projectMatch) {
    const slug = projectMatch[1];
    const pair = { ar: '/projects/' + slug, en: '/en/projects/' + slug };
    return { canonical: pair[locale], languages: { ar: pair.ar, en: pair.en, 'x-default': pair.ar } };
  }
  const surveyMatch = pathname.match(/^\/surveys\/([a-z0-9]+(?:-[a-z0-9]+)*)$/i);
  if (surveyMatch) {
    const slug = surveyMatch[1].toLowerCase();
    const pair = { ar: '/surveys/' + slug, en: '/en/surveys/' + slug };
    return { canonical: pair[locale], languages: { ar: pair.ar, en: pair.en, 'x-default': pair.ar } };
  }
  // Retired profile URLs resolve to the official localized homepage, never a standalone profile canonical.
  if (pathname === '/profile') return { canonical: locale === 'en' ? '/en' : '/' };
  const pair = localizedRoutes[pathname];
  if (!pair) return { canonical: locale === 'en' ? '/en' + (pathname === '/' ? '' : pathname) : pathname };
  return { canonical: pair[locale], languages: { ar: pair.ar, en: pair.en, 'x-default': pair.ar } };
}
