import type {Metadata} from 'next';
import DiaryDetail,{generateDiaryMetadata,type DiaryDetailProps} from '../DiaryDetail';
export async function generateMetadata(props:DiaryDetailProps):Promise<Metadata>{return generateDiaryMetadata(props);}
export default async function DiaryDetailRoute(props:DiaryDetailProps){return DiaryDetail(props);}
