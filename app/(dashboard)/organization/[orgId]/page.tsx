import CreateProjectForm from '@/components/Project/CreateProjectForm';
import ProjectCard from '@/components/Project/ProjectCard';
import { prisma } from '@/lib/prisma';
import { FolderKanban, LoaderCircle } from 'lucide-react';
import { notFound } from 'next/navigation';
import React, { Suspense } from 'react'
import "../../../../components/Org/Organization.css"

const Organization =async  ({orgId}: {orgId:string}) => {

  const organization = await prisma.organization.findUnique({
    where: {
      id: orgId
    },
    include:{
      projects: true
    }
  })
  
  if(!organization){
    notFound()
  }

  return (
    <div className='page-container'>
      <h1>Organization {orgId}</h1>
      <p>Organization name : {organization.name}</p>

     <div className='flex items-center justify-between'>
      <h2>Projects</h2>
      <CreateProjectForm
      organizationId={orgId}
      formTrigger={

        <button className='text-sm bg-purple-500/60 text-zinc-300 button-secondary'>
            <FolderKanban size={18}/>
         New Project
        </button>

      }>
      </CreateProjectForm>
     </div>

     <div className='projects-container'>
      {organization.projects.map((project) => (
        <ProjectCard 
        key={project.id} 
        project={project}
        
        />
      ))}
     </div>


    </div>
  )
}

export default async function OrganizationPage({params}:{params: Promise<{orgId: string}>})
{
  const {orgId} = await params;

  return <Suspense fallback={
        <div className="flex items-center gap-2">
          <p>Fetching your organization</p>
          <LoaderCircle className="animate-spin" />
        </div>
  }>
    <Organization orgId={orgId}/>
  </Suspense>
}
