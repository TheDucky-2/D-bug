'use client'

import { Bug, Building2, Plus } from 'lucide-react'
import React, { useState } from 'react'
import Form from '@/components/ui/Form/Form'
import CreateOrgForm from '@/components/Org/CreateOrgForm'
import EmptyState from '@/components/EmptyState/EmptyState'
import { useOrganization } from '@/context/OrganizationContext'
import { Project } from '@/types/project'
import CreateProjectForm from '@/components/Project/CreateProjectForm'

const Projects = () => {

  const {activeOrganization} = useOrganization()

  const projects = activeOrganization?.projects

   if(!projects){
    return  <EmptyState
      title="No projects yet."
      actionLabel="Create project"
      actionURL="/projects"
      description="Get started by creating your first project!"
      icon={Building2}
      action={
        <CreateProjectForm
        organizationId='1234567890'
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
    <div>Projects</div>
  )
}

export default Projects