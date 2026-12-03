import React from 'react'
import { LoaderCircle, Bug } from 'lucide-react'
import { Suspense } from 'react'
import CreateBugForm from '@/components/Bugs/CreateBugForm'

const Project = ({projectId}: {projectId: string}) => {

  return (
    <div>Project{projectId}
    
    <h2>Bugs</h2>

        <CreateBugForm
        projectId={projectId}
        formTrigger={
        <button className='text-sm bg-purple-500/60 text-zinc-300 button-secondary'>
            <Bug size={18}/>
         New Bug
        </button>
        }/>
    </div>
  )
}

const ProjectPage = async ({params}: {params: Promise<{projectId: string}>}) => {
    const {projectId} = await params;

    return <Suspense
    fallback={
    <div className="flex items-center gap-2">
      <p>Fetching your organization</p>
      <LoaderCircle className="animate-spin" />
    </div>
    }>
      <Project projectId={projectId}/>
    </Suspense>


}

export default ProjectPage