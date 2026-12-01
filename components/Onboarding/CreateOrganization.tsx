import { ArrowRight, LoaderCircle, Image as ImageIcon, Upload, MoveLeft, MoveRight } from "lucide-react"
import { useEffect, useState } from "react"
import { toast } from "sonner";
import { Separator } from "@/components/ui/separator";
import  type { CreateOrganization } from "@/types/organization";
import { Input } from "../ui/input";
import { Tooltip, TooltipContent, TooltipTrigger } from "../ui/tooltip";
import Image from "next/image";
import { uploadImage } from "@/lib/image-upload";
import { authClient } from "@/lib/auth-client";



const headingColor = "dark:text-zinc-400 text-zinc-800"
const subheadingColor = "text-zinc-700/70 dark:text-zinc-600"
const formLabelColor  = "text-zinc-700/70 dark:text-zinc-500"
const inputColor = "text-gray-700 dark:text-gray-400"

const CreateOrganization = ({step, setStep}) => {

  
  const [formData, setFormData] = useState<CreateOrganization>({
    name: "",
    slug: "",
    logo: {
      url: ",",
      name: "",
      size: 0 
  }
  })

  const handleOnChange = (e) => {

    const {name, value} = e.target;

    setFormData(prev => (
      {...prev,
        [name] : value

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
            name: file.name,
            size: file.size,
            url: String(response.url)
      }
          }
      ))
    }
  

    const handleFormSubmit = async (e) => {
      e.preventDefault()
  
      if(!formData) return;

      const {data, error} = await authClient.organization.create({
        name: formData.name,
        slug: formData.slug,
        logo: formData.logo?.url ?? null ,
        keepCurrentActiveOrganization: false
      })

      if(!data) return;

      if(error){
        toast.error(error?.message)
      }

      if(!data) return;

      toast.success("Organization created successfully!")


      const {error: ActiveError} = await authClient.organization.setActive({
        organizationId: data.id,
        organizationSlug: data.slug
      })

      if(ActiveError){
        toast.error(ActiveError.message)
        return;
      }

      setStep(prev => prev +1)
  
    }


  return (
          <div>
                <h2 className={`text-3xl font-bold ${headingColor}`}>
                  Create your Organization
                </h2>
                <p className={`${subheadingColor} text-lg mt-2 mb-8`}>
                  Set up a workspace for your team.
                </p>

                <form onSubmit={handleFormSubmit}>

                <label htmlFor="name" className={` ${formLabelColor} text-sm font-medium text-gray-700`}>
                  Organization name
                </label>
                <input
                name="name"
                  value={formData.name}
                  onChange={handleOnChange}
                  placeholder="e.g. Acme Technologies"
                  className={`w-full border border-gray-200 rounded-xl p-3 mt-2 mb-5 outline-none focus:ring-2 focus:ring-teal-600 ${inputColor}`}
                />

                <div className="relative">
                <label htmlFor="slug" className={` ${formLabelColor} text-sm font-medium text-gray-700`}>
                  Workspace URL
                </label>
                  <input
                  name="slug"
                    value={formData.slug}
                    onChange={(e) => setFormData(prev => (
                      {...prev,
                        slug: e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, "")
                      }
                    )
                  )}

                    placeholder="acme"
                  className={`w-full border border-gray-200 rounded-xl p-3 mt-2 mb-5 outline-none focus:ring-2 focus:ring-teal-500 ${inputColor}`}
                  />
                  <span className="absolute bottom-[35%] text-sm text-gray-500 right-5">.dbug.app</span>
                  </div>



            <div className='flex flex-col gap-1'>
                <div className='flex justify-between items-center'>        
                <p className={` ${formLabelColor} text-sm font-medium text-gray-700`}>
                  Logo
                </p>

               </div>

               <label htmlFor='org-logo-file-input' className='file-upload'>
                <span className='items-center justify-center flex flex-col'>
                  <Upload size={28}/>
                Upload Logo</span>
                <span className='font-light text-sm'>Maximum 5 MB</span>
                {formData.logo && <span
                className='font-semibold text-sm' >Selected File: {formData.logo?.name}</span>}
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
                  
                <div className="flex flex-col pt-8 justify-center w-full items-center"> 
                <button
                  type="submit"
                  disabled={!formData.name.trim() || !formData.slug.trim()}
                  className="w-full bg-teal-500 gap-2 flex items-center justify-center dark:bg-teal-400 dark:hover:bg-teal-700 hover:bg-teal-700 disabled:opacity-40 dark:text-zinc-900 py-3.5 rounded-xl font-semibold"
                >
                  Continue <MoveRight/>
                </button>


                </div>

                </form>
              </div>
  )
}

export default CreateOrganization
