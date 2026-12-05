import type {Metadata} from 'next';
import ProjectDetail,{generateProjectMetadata,getProjectStaticParams} from '../../../projects/[slug]/page';

type Props={params:Promise<{slug:string}>};

export async function generateStaticParams(){return getProjectStaticParams();}
export async function generateMetadata({params}:Props):Promise<Metadata>{return generateProjectMetadata({params},'en');}
export default async function EnglishProjectDetail({params}:Props){return ProjectDetail({params,localeOverride:'en'});}
