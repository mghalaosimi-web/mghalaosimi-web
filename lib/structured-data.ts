import {canonicalIdentity} from './identity';

const siteUrl=canonicalIdentity.website;
const personId=siteUrl+'/#person';

const person={
  '@type':'Person',
  '@id':personId,
  name:canonicalIdentity.names.ar,
  givenName:canonicalIdentity.nameParts.ar.given,
  familyName:canonicalIdentity.nameParts.ar.family,
  alternateName:[...canonicalIdentity.alternateNames],
  identifier:{'@type':'PropertyValue',propertyID:'ORCID',value:canonicalIdentity.identifiers.orcid},
  url:siteUrl,
  image:siteUrl+canonicalIdentity.portrait,
  jobTitle:canonicalIdentity.role,
  description:canonicalIdentity.descriptions.ar,
  affiliation:{
    '@type':'CollegeOrUniversity',
    name:canonicalIdentity.institution.en,
    address:{'@type':'PostalAddress',addressCountry:canonicalIdentity.institution.country}
  },
  sameAs:Object.values(canonicalIdentity.links),
  knowsAbout:[
    'Information Technology',
    'Software Engineering',
    'Full-Stack Development',
    'Enterprise Resource Planning',
    'Role-Based Access Control',
    'TypeScript',
    'React',
    'Next.js',
    'Node.js',
    'PostgreSQL',
    'Artificial Intelligence',
    'AI Agent Governance',
    'Database Systems',
    'Cloud Computing',
    'User Experience Design'
  ]
};

export function siteJsonLd(locale:'ar'|'en'='ar'){
  const profilePath=locale==='en'?'/en/about':'/about';
  const profileUrl=siteUrl+profilePath;
  const profileId=profileUrl+'#profile';
  return {
    '@context':'https://schema.org',
    '@graph':[
      {
        ...person,
        mainEntityOfPage:{'@id':profileId}
      },
      {
        '@type':'ProfilePage',
        '@id':profileId,
        url:profileUrl,
        name:locale==='en'?'About Mohammed Ghaleb Alaosimi | M.GH.AL':'الملف الشخصي الرسمي لمحمد غالب ناصر العصيمي | M.GH.AL',
        inLanguage:locale,
        mainEntity:{'@id':personId},
        isPartOf:{'@id':siteUrl+'/#website'}
      },
      {
        '@type':'WebSite',
        '@id':siteUrl+'/#website',
        url:siteUrl,
        name:'M.GH.AL',
        alternateName:'Mohammed Ghaleb Alaosimi',
        inLanguage:['ar','en'],
        publisher:{'@id':personId}
      }
    ]
  };
}

export function credentialsJsonLd(){
  return {'@context':'https://schema.org',...person,hasCredential:[]};
}

export function projectJsonLd(project:{slug:string;name:string;summary:string;stack:string[];repository?:string}){
  return {
    '@context':'https://schema.org',
    '@type':'SoftwareSourceCode',
    name:project.name,
    description:project.summary,
    url:siteUrl+'/projects/'+project.slug+'/',
    author:person,
    programmingLanguage:project.stack,
    ...(project.repository?{codeRepository:project.repository}:{})
  };
}
