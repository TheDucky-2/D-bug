'use client'

import { useRouter } from 'next/navigation'
import React, { useEffect, useState } from 'react'
import {
  Dialog,
  DialogContent,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from '@base-ui/react'
import "../ui/Form/Form.css"
import { ArrowRight, Image as ImageIcon, LoaderCircle, Upload } from 'lucide-react'
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { Separator } from '../ui/separator'
import Image from 'next/image'
import { uploadImage } from '@/lib/image-upload'
import { router } from 'better-auth/api'


type FormStatus = "idle" | "submitted" | "error" | "success"


type CreateProjectFormProps = {
  formTrigger: React.ReactElement
  organizationId: string

}

export type Project = {
  id: string;
  name: string;
  type: ProjectType;
  description?: string;
  createdAt: Date;
  updatedAt: Date;
};

type ProjectType =   "WEB_APP" | "MOBILE_APP" | "DESKTOP_APP" | "API_BACKEND"
  | "DEVOPS"
  | "SECURITY"
  | "OPEN_SOURCE"
  | "OTHER"

type CreateProject = Omit<Project, "id" | "createdAt" | "updatedAt">

export const PROJECT_TYPES = [
  { id: "WEB_APP", type: "WEB_APP" },
  { id: "MOBILE_APP", type: "MOBILE_APP" },
  { id: "DESKTOP_APP", type: "DESKTOP_APP" },
  { id: "API_BACKEND", type: "API_BACKEND" },
  { id: "DEVOPS", type: "DEVOPS" },
  { id: "SECURITY", type: "SECURITY" },
  { id: "OPEN_SOURCE", type: "OPEN_SOURCE" },
  { id: "OTHER", type: "OTHER" },
] as const;


const CreateProjectForm = ({formTrigger, organizationId}: CreateProjectFormProps) => {
  const router= useRouter()
  const [isloading, setIsLoading] = useState(false)
  const [error, setError] = useState<string>("")
    
  const [formData, setFormData] = useState<CreateProject>({
    name: '',
    type: "OTHER",
    description: ""
  })

  const handleOnChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {

    const {name, value } = e.target;

    setFormData(prev => (
      {...prev, 
        [name]:value 
      }
    ))
  }



  function validateFormData(formData: CreateProject): boolean {
      if(typeof formData.name.trim() !== "string" || formData.name.length < 1){
        setError("Name is required")
        return false
      }

      return true;
  }


  async function handleFormSubmit (e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    console.log("Form Submitted", formData)

    try{   
      setIsLoading(true)

    const projectData = new FormData()


      projectData.append("name", formData.name )
      projectData.append("type", formData.type )
      projectData.append("description", formData.description ?? "" )

    const response = await fetch("/api/projects", {
    method: "POST",
    body: projectData
    })

    console.log("Ressponse", response)

    if(!response.ok){
        throw new Error("Could not create your project")
    }

    const project = await response.json()

    setIsLoading(false)
    router.push(`/projects/${project.projectId}`)

  }catch(error){
      setIsLoading(false)
      console.error(error)
    }
  }



  

  return (
<Dialog>
  <DialogTrigger render={formTrigger}>

  </DialogTrigger>
  <DialogContent className={`form`}>

        <form
        onSubmit={handleFormSubmit}
        >

          <header className='flex flex-col gap-(--space-4)'>
              <h2 className='form-title'>Create your Project</h2>
              <p className='form-description'>
               Set up a new project to manage tasks, track bugs, and work together with your team.
              </p>
            </header>
                    
        <Separator orientation='horizontal' className="form-separator"/>
          <main className='flex flex-col gap-3 w-full'>

            <div className='flex items-center justify-between w-full gap-[1rem]'>
            <div className='flex flex-col gap-1 w-full'>
                <label className='input-label'>Project Name</label>
                <Input type='text' 
                required
                placeholder='Frontend' 
                className={`input`}
                value={formData.name}
                name="name"
                onChange={handleOnChange}
                />
               {error && <p id="missing-org-name-error" className='error'>{error}</p>}
            </div>

            <div className='flex flex-col gap-1 w-full'>
                <label className='input-label'>Type</label>
                <select className={`input py-1`} onChange={handleOnChange}>
                  {PROJECT_TYPES.map((projectType) => {
                    return <option value={projectType.type} key={projectType.id}>{projectType.type}</option>
                  })}
                </select>

               
            </div>
            </div>


            <div className='flex flex-col gap-1 w-full'>
                <label className='input-label'>Description</label>
                <Input type='text' 
                placeholder='A project to manage and track bugs' 
                className={`input`}
                value={formData.description}
                name="description"
                onChange={handleOnChange}
                />
               
            </div>
    
            </main>
            <Separator orientation='horizontal' className="form-separator"/>

            <footer className='flex items-center justify-center'>
              <button 
          
              type='submit' className='submit-btn'>
                {isloading ? 

                <div className='flex items-center text-nowrap gap-2'>
                <p>
                  Creating your project
                </p>
                <LoaderCircle
                className='animate-spin text-zinc-100'
                size={22}/>
                </div>
                : 
              <div className='flex items-center text-nowrap gap-2'>
                <p>
                  Create my project
                </p>
                <ArrowRight 
                className='text-zinc-100'
                size={18}/>
                </div>
                }
              </button>

            </footer>
        </form>
  </DialogContent>
</Dialog>
  )
}

export default CreateProjectForm