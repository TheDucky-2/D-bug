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


type FormProps = {
  formTrigger: React.ReactElement


}

type Logo = {
    file: File | null
    logoName: string
    logoSize: number
    logoURL: string

}

type OrgData = {
    orgName: string
    logo?: Logo
}

const CreateOrgForm = ({formTrigger}: FormProps) => {

  const [isloading, setIsLoading] = useState(false)
  const [formData, setFormData] = useState<OrgData>({
    orgName: "",
    logo: {
        file: null,
    logoName: "",
    logoSize: 0,
    logoURL: ""
    }
    
  })


  const MAX_LOGO_SIZE = 2 * 1024 * 1024;
  const router= useRouter()
  const [error, setError] = useState<string>("")

  const [imagePreviewURL, setImagePreviewURL] = useState("")

  const handleOnChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {

    const {name, value } = e.target;

    setFormData(prev => (
      {...prev, 
        [name]:value 
      }
    ))
  }

  const handleFileUpload = async (e) => {
    const file =  e.target.files[0]

    if(!file) return

    const response = await uploadImage(file)
  
    setFormData(prev => (
        {...prev,
            logo: {
        logoName: file.name,
        logoSize: file.size,
        logoURL: String(response.url),
        file: file
    }
        }
    ))
  }



  function validateFormData(formData: OrgData): boolean {
      if(typeof formData.orgName.trim() !== "string" || formData.orgName.length < 1){
        setError("Name is required")
        return false
      }

      if(formData.logo?.file){    
        if(formData.logo?.logoSize > MAX_LOGO_SIZE){
          setError("Logo should be less than 2MB")
        }

        return false
      }

      return true;
  }


  async function handleFormSubmit (e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    console.log("Form Submitted", formData)


    try{   
      setIsLoading(true)

    const data = new FormData()

    data.append("name", formData.orgName)

    if(formData.logo?.file){
      data.append("logo", formData.logo?.file)
    }

    const response = await fetch("/organization/new", {
      method: "POST",
    headers: {
      Accept: "application/json",
    },
    body: data
    })

    console.log("Ressponse", response)

    if(!response.ok){
        throw new Error("Could not create your organization")
    }

    const orgData = await response.json()

    console.log("Reesponse", orgData)

    setIsLoading(false)
    router.push(`/organization/${orgData.organizationId}`)

  }catch(error){
      setIsLoading(false)
      console.error(error)
    }
  }



  useEffect(() => {
    
    if(!formData.logo?.file){
        setImagePreviewURL("")
        return;
    }

    const url = URL.createObjectURL(formData.logo?.file)
    setImagePreviewURL(url)

    return () => URL.revokeObjectURL(url)
    
  }, [formData.logo?.file])

  

  return (
<Dialog>
  <DialogTrigger render={formTrigger}>

  </DialogTrigger>
  <DialogContent className={`form`}>

        <form
        onSubmit={handleFormSubmit}
        >

          <header className='flex flex-col gap-(--space-4)'>
              <h2 className='form-title'>Create your organization</h2>
              <p className='form-description'>
                An organization is a shared workspace where your team can collaborate, manage projects, track bugs, and resolve issues together — all in one place.
              </p>
            </header>
                    
                    <Separator orientation='horizontal' className="form-separator"/>
          <main className='flex flex-col gap-3 w-full'>

            <div className='flex flex-col gap-1 w-full'>
                <label className='input-label'>Organization Name</label>
                <Input type='text' 
                required
                placeholder='My Workspace' 
                className={`input`}
                value={formData.orgName}
                name="orgName"
                onChange={handleOnChange}
                />
               {error && <p id="missing-org-name-error" className='error'>{error}</p>}
            </div>

            <div className='flex flex-col gap-1'>
                <div className='flex justify-between items-center'>        
                <p className='input-label'>
                    Upload Logo (optional)
               </p>

            {formData.logo?.file &&  <Tooltip>
                <TooltipTrigger
                render={ <button className='preview-btn'><ImageIcon size={14}/>Preview</button>}
                >
                   

                </TooltipTrigger>
                <TooltipContent>
                    <Image src={imagePreviewURL} alt="org-logo" height={200} width={200}/>
                </TooltipContent>
                </Tooltip>}

   
               
               </div>

               <label htmlFor='org-logo-file-input' className='file-upload'>
                <span className='items-center justify-center flex flex-col'>
                  <Upload size={28}/>
                Upload Image</span>
                <span className='font-light text-sm'>Maximum 2 MB</span>
                {formData.logo && <span
                className='font-semibold text-sm' >Selected File: {formData.logo?.logoName}</span>}
               </label>


                <Input
                name="logo"
                hidden
                id="org-logo-file-input"
                accept='image/*'
                type='file'  
                onChange={handleFileUpload}
                className={`input`}/>
               
            </div>

    
            </main>
            <Separator orientation='horizontal' className="form-separator"/>

            <footer className='flex items-center justify-center'>
              <button 
          
              type='submit' className='submit-btn'>
                {isloading ? 

                <div className='flex items-center text-nowrap gap-2'>
                <p>
                  Creating your workspace
                </p>
                <LoaderCircle
                className='animate-spin text-zinc-100'
                size={22}/>
                </div>
                : 
              <div className='flex items-center text-nowrap gap-2'>
                <p>
                  Create my workspace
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

export default CreateOrgForm