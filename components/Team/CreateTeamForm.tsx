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
import { priorities, severities } from '@/constants/bug'
import { useBugs } from '@/context/BugContext'
import { CreateTeam } from '@/types/team'
import { useTeam } from '@/context/TeamContext'
import { useOrganization } from '@/context/OrganizationContext'


type FormStatus = "idle" | "submitted" | "error" | "success"


type CreateTeamFormProps = {
  formTrigger: React.ReactElement
}

const CreateTeamForm = ({formTrigger}: CreateTeamFormProps) => {
 const {activeOrganization} = useOrganization()

  const [formData, setFormData] = useState<CreateTeam>({
    name: "",
    description: "",
    organizationId: activeOrganization?.id
  })

  const router= useRouter()
  const {createTeam, error, isLoading, setIsLoading} = useTeam()



  const handleOnChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {

    const {name, value } = e.target;

    setFormData(prev => (
      {...prev, 
        [name]:value 
      }
    ))
  }
  


  async function handleFormSubmit (e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    console.log("Form Submitted", formData)

    try{   
      setIsLoading(true)


    const newTeam = createTeam(formData)

    return newTeam


  }catch(error){
      setIsLoading(false)
      console.error(error)
    }
  }


 
  return (
<Dialog>
  <DialogTrigger render={formTrigger}/>
  <DialogContent className={`form`}>

        <form
        onSubmit={handleFormSubmit}
        >

          <header className='flex flex-col gap-(--space-4)'>
              <h2 className='form-title'>Create a Team</h2>
              <p className='form-description'>
                Manually report a bug to help your team track, prioritize, and resolve issues.
              </p>
            </header>
                    
            <Separator orientation='horizontal' className="form-separator"/>
          <main className='flex flex-col gap-3 w-full'>

                    {/* Name */}
            <div className='flex flex-col gap-1 w-full'>
                <label className='input-label' htmlFor='team-name-input'>Title</label>
                <Input type='text'
                id="team-name-input"
                name="name" 
                required
                placeholder="Frontend"
                value={formData.name}
                onChange={handleOnChange}
                />
               {error && <p id="missing-team-name-error" className='error'>{error}</p>}
            </div>
                    {/* Description */}
            <div className='flex flex-col gap-1 w-full'>
                <label className='input-label'>Description</label>
                <textarea 
                required
                placeholder='Description of your team' 
                className={`input`}
                value={formData.description!}
                name="description"
                onChange={handleOnChange}
                />
               {error && <p id="missing-org-name-error" className='error'>{error}</p>}
            </div>
    
            </main>
            <Separator orientation='horizontal' className="form-separator"/>

            <footer className='flex items-center justify-center'>
              <button 
              type='submit' 
              className='submit-btn'>
                {isLoading ? 

                <div className='flex items-center text-nowrap gap-2'>
                <p>
                  Creating your team
                </p>
                <LoaderCircle
                className='animate-spin text-zinc-100'
                size={22}/>
                </div>
                : 
              <div className='flex items-center text-nowrap gap-2'>
                <p>
                  Create Team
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

export default CreateTeamForm