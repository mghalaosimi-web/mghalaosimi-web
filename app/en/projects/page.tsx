import type {Metadata} from 'next';
import ProjectsExplorerEnglish from '../../projects/ProjectsExplorerEnglish';

export const metadata:Metadata={
 title:'M.GH.AL Engineering Projects',
 description:'Selected software engineering, enterprise systems, academic and experimental projects by Mohammed Ghaleb Alaosimi.',
 alternates:{canonical:'/en/projects',languages:{ar:'/projects',en:'/en/projects','x-default':'/projects'}},
 openGraph:{type:'website',locale:'en_US',url:'/en/projects',siteName:'M.GH.AL',title:'M.GH.AL Engineering Projects',description:'Selected software engineering, enterprise systems, academic and experimental projects by Mohammed Ghaleb Alaosimi.'},
 twitter:{card:'summary_large_image',title:'M.GH.AL Engineering Projects',description:'Selected software engineering and academic projects.'}
};

export default function EnglishProjectsPage(){return <ProjectsExplorerEnglish/>;}
