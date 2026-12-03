
'use client'

import { Bug, Building2, Plus, SquareKanbanPlus } from 'lucide-react'
import React, { useEffect, useState } from 'react'
import Form from '@/components/ui/Form/Form'
import CreateOrgForm from '@/components/Org/CreateOrgForm'
import EmptyState from '@/components/EmptyState/EmptyState'
import { useOrganization } from '@/context/OrganizationContext'
import { Project } from '@/types/project'
import CreateProjectForm from '@/components/Project/CreateProjectForm'
import { organization } from 'better-auth/plugins'
import { BreadCrumbLinks } from '@/components/BreadCrumbLinks/BreadCrumbLinks'
import { useMemo } from 'react'
import KPICard from '@/components/KPICard/KPICard'
import { useProjects } from '@/context/ProjectContext'
import { toast } from 'sonner'

export const ProjectsPageBreadCrumbLinks = [
  {
  id: 1,
  title: "Organization",
  href:"/organization"
},
  {
  id: 2,
  title: "Projects",
  href:"/projects"
},
]

const ProjectContent = () => {

  const {activeOrganization} = useOrganization()
  const {isLoading, setIsLoading,projects, setProjects, fetchAllProjects} = useProjects()

  const organizationId = activeOrganization?.id

  console.log("TOTAL PROJECTS", projects)

  useEffect(() => {

    async function getAllProjects() {

      try{

        setIsLoading(true)

        const data = await  fetchAllProjects()

        console.log("FETCHED PROJECTS", data?.projects)

        setProjects(data?.projects)

      }catch(error){
        console.error(error)
        toast.error(error?.message)

      }finally{
        setIsLoading(false)
      }

    }

    if(activeOrganization?.id){
      getAllProjects()
    }

  }, [activeOrganization?.id])


  console.log("Taotal r", )

    const teamStats = useMemo(() => {
      const totalProjects = projects?.length ?? 0;
  
      return [
          {
              id: 1,
              title: "Total Projects",
              value: totalProjects,
              description: "Projects in your organization",
              icon: SquareKanbanPlus,
          },
        
      ];
  }, [projects]);
    

   if(projects?.length === 0){
    return  <EmptyState
      title="No projects yet."
      actionLabel="Create project"
      actionURL="/projects"
      description="Get started by creating your first project!"
      icon={Building2}
      action={
        <CreateProjectForm
        organizationId={organizationId}
        formTrigger={
         <button
          className="empty-state-button"
          >
            <Plus size={18}/>
            Create Project
          </button>
        }
        />
      }
      
      />
   }

  return (
<main className=" text-gray-400 gap-(--space-8)">
        <div className="w-full">

        {/* Page title */}
        <section className="mb-8 flex flex-col justify-between gap-4 pb-7 sm:flex-row sm:items-center">
          <div>
              <BreadCrumbLinks
              breadCrumbLinkList={ProjectsPageBreadCrumbLinks}
              />
            <h1 className="text-3xl font-semibold tracking-tight">
              Projects
            </h1>
            <p className="mt-1 text-md text-gray-500">
              Manage your proejcts, projects and team activity.
            </p>
          </div>

      <CreateProjectForm
        organizationId={organizationId}
        formTrigger={
        <button
        className="empty-state-button"
        >
        <Plus size={18}/>
        Create Project
        </button>
      }
      />
        </section>

         {/** CARDS */}
          <section className='dashboard-kpi-card-container'>
            {
              teamStats.map((stat) => {
                
                const StatIcon = stat.icon;

                return(
                <KPICard
                kpi={stat}
                key={stat.id}
                />)}
                
              )
            }
          </section>
        
      </div>
    </main>
  )
}

export default ProjectContent