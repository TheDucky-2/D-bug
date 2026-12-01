'use client'

import { Bug, Building2, Plus, Bell, Settings, ChevronRight, ArrowUpRight, 
MoreHorizontal,
  FolderKanban, 

 } from 'lucide-react'
import React, { useState } from 'react'
import Form from '@/components/ui/Form/Form'
import CreateOrgForm from '@/components/Org/CreateOrgForm'
import EmptyState from '@/components/EmptyState/EmptyState'
import { useOrganization } from '@/context/OrganizationContext'
import { Card, CardContent, CardTitle } from '@/components/ui/card'
import OrganizationTable from '@/components/Org/OrgTable'


export type User = {
    id: string
    name: string
    avatar?: string
}

export type Bug = {
    id: string
    title: string
    screenshot?: File
    description: string
    environment: string
    stepsToReproduce:string
    pageURL?: string
    reporter: User
    reportedAt: string
    severity: string
    priority: string
    assignee: User
}

const Organizations = () => {

   const {activeOrganization}  = useOrganization()

   console.log("Active Org", activeOrganization)

   if(!activeOrganization){
    return  <EmptyState
      title="Looks like nobody's started a club yet."
      actionLabel="Create organization"
      actionURL="/dashboard/organization/new"
      description="Set up a workspace for your team to track bugs, manage issues, and ship better software together."
      icon={Building2}
      action={
        <CreateOrgForm
        formTrigger={
         <button
          className="empty-state-button"
          >
            <Plus size={18}/>
            Create organization
          </button>
        }
        />
      }
      
      />
   }

  return (
    <main className=" text-gray-400 ">
      <div className="w-full gap-(--space-8) flex flex-col">

        {/* Page title */}
        <section className="mb-8 flex flex-col justify-between gap-4 pb-7 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-3xl font-semibold tracking-tight">
              Overview
            </h1>
            <p className="mt-1 text-md text-gray-500">
              Manage your organization, projects and team activity.
            </p>
          </div>

          <button className="dashboard-primary-btn">
            <Plus size={16} />
            Invite members
          </button>
        </section>

        {/** CARDS */}
        <section className='dashboard-kpi-card-container'>

          <Card className='kpi-card'>
            <CardTitle>
              Teams
            </CardTitle>
            <CardContent>
              {activeOrganization.teams?.length ?? 0}
            </CardContent>
          </Card>
          <Card className='kpi-card'>
            <CardTitle>
              Members
            </CardTitle>
            <CardContent>
              {activeOrganization.members?.length ?? 0}
            </CardContent>
          </Card>
          <Card className='kpi-card'>
            <CardTitle>
              Projects
            </CardTitle>
            <CardContent>
              {activeOrganization.projects?.length ?? 0}
            </CardContent>
          </Card>
          <Card className='kpi-card'>
            <CardTitle>
              Bugs
            </CardTitle>
              <CardContent>
              {activeOrganization.projects?.length ?? 0}
            </CardContent>
          </Card>

        </section>

        <section>
          <OrganizationTable/>
        </section>
        
      </div>
    </main>
  )
}

export default Organizations