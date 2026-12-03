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
import { Suspense } from 'react'
import { LoaderCircle } from 'lucide-react'
import ProjectContent from '@/components/Project/ProjectContent'



export const Projects = () => {
    return <Suspense 
    fallback={
    <div className='flex font-bold items-center gap-1'>
        Fetching Project Details<LoaderCircle size={24} color='teal' className={'animate-spin'}/>
    </div>}>

        <ProjectContent/>
    </Suspense>
}

export default Projects