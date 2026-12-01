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


type FormStatus = "idle" | "submitted" | "error" | "success"


type CreateBugFormProps = {
  formTrigger: React.ReactElement

}

type BugScreenshot = {
    file: File | null
    screenshotName: string
    screenshotSize: number
    screenshotURL: string
}

type BugStatus = "Unassigned" | "In_Progress" | "Under_Review" | "Resolved"  | "Reopened" 
type BugSeverity = "high" | "critical" | "low" | "medium"
type BugPriority = "P1" | "P2" | "P3" | "P4"

export type Bug = {
    id: string
    title: string
    screenshot?: BugScreenshot
    description?: string
    environment: string
    stepsToReproduce:string
    pageURL?: string
    stackTrace?: string
    reportedAt: string
    severity: BugSeverity
    priority: BugPriority
    status:BugStatus
}

export type CreateBug = Omit<Bug, "id" | "reportedAt" >

const CreateBugForm = ({formTrigger}: CreateBugFormProps) => {


  const {isLoading, error, setError, setIsLoading, createBug} = useBugs()

  const [formData, setFormData] = useState<CreateBug>({
    title: "",
    description: "",
    environment: "",
    stepsToReproduce: "",
    pageURL: "",
    stackTrace: "",
    severity: "low",
    priority: 'P4',
    status: "Unassigned",
    screenshot:{
        screenshotName: "",
        screenshotSize: 0,
        screenshotURL: "",
        file: null

    }
  })


  const MAX_SCREENSHOT_SIZE = 5 * 1024 * 1024;

  const router= useRouter()


  const [imagePreviewURL, setImagePreviewURL] = useState("")

  const handleOnChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {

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
          screenshot: {
          screenshotName: file.name,
          screenshotSize: file.size,
          screenshotURL: String(response.url),
          file: file
    }
        }
    ))
  }


  async function handleFormSubmit (e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    console.log("Form Submitted", formData)

    try{   
      setIsLoading(true)

    
    const payload = new FormData();

    payload.append("title", formData.title);
    payload.append("description", formData.description ?? "");
    payload.append("environment", formData.environment);
    payload.append("stepsToReproduce", formData.stepsToReproduce);
    payload.append("pageURL", formData.pageURL ?? "");
    payload.append("stackTrace", formData.stackTrace ?? "");
    payload.append("severity", formData.severity.toUpperCase());
    payload.append("priority", formData.priority.toUpperCase());
    

    const {file, ...screenshotData} = formData.screenshot;
    payload.append("screenshot", JSON.stringify(formData.screenshot));

      console.log("Bug Payload", payload)

    const newBug = await createBug(payload)

    setIsLoading(false)
    router.push(`/bugs/${newBug.id}`)

  }catch(error){
      setIsLoading(false)
      console.error(error)
    }
  }



  useEffect(() => {
    
    if(!formData.screenshot?.file){
        setImagePreviewURL("")
        return;
    }

    const url = URL.createObjectURL(formData.screenshot?.file)
    setImagePreviewURL(url)

    return () => URL.revokeObjectURL(url)
    
  }, [formData.screenshot?.file])

 
  return (
<Dialog>
  <DialogTrigger render={formTrigger}/>
  <DialogContent className={`form`}>

        <form
        onSubmit={handleFormSubmit}
        >

          <header className='flex flex-col gap-(--space-4)'>
              <h2 className='form-title'>Create a Bug</h2>
              <p className='form-description'>
                Manually report a bug to help your team track, prioritize, and resolve issues.
              </p>
            </header>
                    
            <Separator orientation='horizontal' className="form-separator"/>
          <main className='flex flex-col gap-3 w-full'>

                    {/* Title */}
            <div className='flex flex-col gap-1 w-full'>
                <label className='input-label'>Title</label>
                <Input type='text' 
                required
                placeholder='Unable to login' 
                className={`input`}
                value={formData.title}
                name="title"
                onChange={handleOnChange}
                />
               {error && <p id="missing-org-name-error" className='error'>{error}</p>}
            </div>
                    {/* Description */}
            <div className='flex flex-col gap-1 w-full'>
                <label className='input-label'>Description</label>
                <textarea 
                required
                placeholder='Please describe what the bug is' 
                className={`input`}
                value={formData.description}
                name="description"
                onChange={handleOnChange}
                />
               {error && <p id="missing-org-name-error" className='error'>{error}</p>}
            </div>
                    {/* Severity */}
            <div className='flex gap-(--space-4)'>
                <div className='flex flex-col gap-1 w-full'>
                <label className='input-label'>Severity</label>
                <select 
                required 
                className={`input`}
                value={formData.severity}
                name="severity"
                onChange={handleOnChange}
                >
                    {severities.map((severity) => (
                        <option 
                        key={severity.value} 
                        value={severity.value}>
                            {severity.label}
                        </option>
                    ))}
                    </select>
               {error && <p id="missing-org-name-error" className='error'>{error}</p>}
                </div>

                    {/* Priority */}
            <div className='flex flex-col gap-1 w-full'>
                <label className='input-label'>Priority</label>
                <select 
                required
                className={`input`}
                value={formData.priority}
                name="priority"
                onChange={handleOnChange}
                >
                    {priorities.map((priority) => (
                        <option 
                        key={priority.value} 
                        value={priority.value}>
                            {priority.label}
                        </option>

                    ))}
                </select>
               {error && <p id="missing-org-name-error" className='error'>{error}</p>}
                </div>
            </div>

            

                   {/* Stack Trace */}
            <div className='flex flex-col gap-1 w-full'>
                <label className='input-label'>Stack Trace (optional)</label>
                <textarea 
                required
                placeholder="Paste the error stack trace here (optional)" 
                className={`input`}
                value={formData.stackTrace}
                name="stackTrace"
                onChange={handleOnChange}
                />
            </div>

                    {/* Page URL */}
            <div className='flex flex-col gap-1 w-full'>
                <label className='input-label'>Page URL (optional)</label>
                <Input 
                required
                placeholder="https://example.com/page" 
                className={`input`}
                value={formData.pageURL}
                name="pageURL"
                onChange={handleOnChange}
                />
            </div>

                                {/* Bug Environment */}
            <div className='flex flex-col gap-1 w-full'>
                <label className='input-label' htmlFor='bug-environment'>Environment</label>
                <Input 
                required
                id="bug-environment"
                placeholder="Production, Staging or Development" 
                className={`input`}
                value={formData.environment}
                name="environment"
                onChange={handleOnChange}
                />
            </div>

            <div className="form-group">
              <label htmlFor="stepsToReproduce" className="input-label">
                Steps to Reproduce
              </label>
              <textarea
              className={`input`}
                id="stepsToReproduce"
                name="stepsToReproduce"
                placeholder="1. Go to...
2. Click on...
3. Observe the issue..."
                rows={5}
                required
              />
            </div>

            <div className='flex flex-col gap-1'>
                <div className='flex justify-between items-center'>        
                <p className='input-label'>
                    Upload a Screenshot (optional)
               </p>

            {formData.screenshot?.file &&  <Tooltip>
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
                Upload Screenshot</span>
                <span className='font-light text-sm'>Maximum 5 MB</span>
                {formData.screenshot && <span
                className='font-semibold text-sm' >Selected File: {formData.screenshot?.screenshotName}</span>}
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
                {isLoading ? 

                <div className='flex items-center text-nowrap gap-2'>
                <p>
                  Creating bug
                </p>
                <LoaderCircle
                className='animate-spin text-zinc-100'
                size={22}/>
                </div>
                : 
              <div className='flex items-center text-nowrap gap-2'>
                <p>
                  Create bug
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

export default CreateBugForm