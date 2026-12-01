import { Bug } from 'lucide-react'
import React from 'react'
import Form from '@/components/ui/Form/Form'
import CreateOrgForm from '@/components/Org/CreateOrgForm'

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

const OrganizationPage = () => {
  return (
    <main>
        <header className='flex items-center justify-between'>
        <h2>
            Organization
        </h2>

        <CreateOrgForm
        formTrigger={
        <button className='text-sm bg-purple-500/60 text-zinc-300 button-secondary'>
            <Bug size={18}/>
         New Organization
        </button>

        }
        />
        </header>

    </main>
  )
}

export default OrganizationPage