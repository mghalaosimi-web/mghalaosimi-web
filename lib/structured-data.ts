const siteUrl='https://mghalaosimi-web.vercel.app';
const personId=siteUrl+'/#person';

const person={
  '@type':'Person',
  '@id':personId,
  name:'محمد غالب ناصر العصيمي',
  givenName:'محمد غالب ناصر',
  familyName:'العصيمي',
  alternateName:[
    'محمد العصيمي',
    'محمد غالب العصيمي',
    'Mohammed Ghaleb Alaosimi',
    'Mohammed Alaosimi',
    'M.GH.AL'
  ],
  identifier:{'@type':'PropertyValue',propertyID:'ORCID',value:'0009-0000-6007-3170'},
  url:siteUrl,
  image:siteUrl+'/assets/images/file_00000000d7c48208bbd362b7e1b1e255.png',
  jobTitle:'Full-Stack Developer | Software Engineer | IT Student',
  description:'محمد غالب ناصر العصيمي، المعروف أيضاً باسم محمد غالب العصيمي ومحمد العصيمي وMohammed Ghaleb Alaosimi وMohammed Alaosimi وM.GH.AL، طالب بكالوريوس تقنية معلومات في كلية المنار للعلوم والتكنولوجيا باليمن ومطور برمجيات شامل يعمل على بناء تطبيقات الويب والأنظمة المؤسسية ومنتجات رقمية ثنائية اللغة.',
  affiliation:{
    '@type':'CollegeOrUniversity',
    name:'Al-Manar College for Science and Technology',
    address:{'@type':'PostalAddress',addressCountry:'YE'}
  },
  sameAs:[
    'https://github.com/mghalaosimi-web',
    'https://www.linkedin.com/in/mohammed-alaosimi-038155443/',
    'https://www.credly.com/users/mohammed-ghaleb-al-aosimi',
    'https://orcid.org/0009-0000-6007-3170',
    'https://www.instagram.com/q_v94/',
    'https://www.tiktok.com/@m.gh.al.2006'
  ],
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
