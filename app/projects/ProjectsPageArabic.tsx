'use client';
import ProjectsCenterV2 from './ProjectsCenterV2';
type CatalogProps={initialProjects?:any[];initialOrganizations?:any[];initialOrganizationRepositories?:any[];children?:import('react').ReactNode};
export default function ProjectsPageArabic({initialProjects,initialOrganizations,initialOrganizationRepositories,children}:CatalogProps){return <ProjectsCenterV2 locale="ar" initialProjects={initialProjects} initialOrganizations={initialOrganizations} initialOrganizationRepositories={initialOrganizationRepositories}>{children}</ProjectsCenterV2>;}
