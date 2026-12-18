import type {Metadata} from 'next';
import DiaryDetailPage,{generateDiaryMetadata} from '../../../../diaries/[slug]/page';

type Props={params:Promise<{slug:string}>};
export async function generateMetadata(props:Props):Promise<Metadata>{return generateDiaryMetadata(props,'en');}
export default async function EnglishDiaryDetail(props:Props){return DiaryDetailPage({...props,localeOverride:'en'});}
