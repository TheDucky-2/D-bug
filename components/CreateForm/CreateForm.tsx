import React, { ReactElement, useState } from 'react'
import "./CreateForm.css"

import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { LucideIcon } from 'lucide-react/types'
import { Input } from '../ui/input'

type InputField = {
    label: string
    value: string | number 
    type: string
    placeholder?:string
  }

type FormProps = {
  openTrigger?: ReactElement
  formTitle: string
  formDescription: string
  buttonText: string
  buttonIcon: LucideIcon
  inputFields: InputField[]

  
}

const Form = ({
  formTitle, 
  formDescription,
  buttonText,
  buttonIcon,
  inputFields,
   openTrigger
}: FormProps) => {

  const Icon = buttonIcon
   


  const [formData, setFormData] = useState<Record<string, string | number>>(() => 
  Object.fromEntries(inputFields.map((field) => [field.label, field.value])))

  const handleOnChange = (e ) => {
    const {name, value} = e.target;

    setFormData(prev => ({
      ...prev, 
      [name] : value
    }))
  }

  const handleOnSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
      e.preventDefault()
  }

  console.log(formData)

  return (
    <Dialog>
      <DialogTrigger 
      render={openTrigger}
      >
      </DialogTrigger>
      <DialogContent className={`create-form-container`} >

      <div className='flex items-center'>
        <h2 className='form-title'>{formTitle}</h2>
        <DialogClose className={`close-button`}/>
      </div>


        <form 
        onSubmit={handleOnSubmit}
        className='create-form'>
        <h3 className='form-description bg-zinc-700/40'>
          {formDescription}
        </h3>
        
        <div className='flex flex-col gap-[var(--space-3)]'>
        {/*** TEXT FIELD */}
        {   inputFields     && 

        inputFields.map((field, index) => {
          return <div key={index} className='input-container'>
            <label 
            htmlFor='form-input'
            className='form-label text-zinc-400'>
              {field.label}
            </label>
            
            {field.type === "textarea" ?
            <textarea
            name={field.label}
            className='form-input' 
            value={formData[field.label]}
            onChange={handleOnChange}
            />
            :
            <input type={field.type}
            name={field.label}
            
            className='form-input' 
            value={formData[field.label]}
            onChange={handleOnChange}
            />}
        </div>
        })}
        </div>



        <button
        type="submit"
        className='submit-form-btn text-zinc-100 bg-zinc-800/40'
        >  
          {buttonText}<Icon size={18}/>
        </button>
        </form>
      </DialogContent>
    </Dialog>
  )
}

export default Form