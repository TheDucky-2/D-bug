'use client'


import React, { useState } from 'react'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Input } from '@base-ui/react'
import "./Form.css"
import {users} from "../../../data/user"
import {Separator} from "@/components/ui/separator"



type FormStatus = "idle" | "submitted" | "error" | "success"

type InputField = {
  type: string
  label: string
  value: string | number

}

type FormProps = {
  formTrigger: React.ReactElement
  inputFields: InputField[]

}


type BugData = {
    title : string
    description:string
    severity: string
    priority:string
    assignee:string
}

const Form = ({formTrigger, inputFields = []}: FormProps) => {
  const [formData, setFormData] = useState<BugData>({
    title : "",
    description:"",
    severity:"",
    priority:"",
    assignee:""
    
  })

  const handleOnChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {

    const {name, value } = e.target;

    setFormData(prev => (
      {...prev, 
        [name]:value 
      }
    ))
  }

  const generateAvatarFallback = (name: string) => {

    const parts = name.trim().split(" ")
    return parts[0].slice(0,1)+ parts.at(-1).slice(0,1)
  }

  function handleFormSubmit (e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();e
    console.log("Form Submitted", formData)
  }

  console.log(generateAvatarFallback("David Son"))

  return (
<Dialog>
  <DialogTrigger render={formTrigger}>

  </DialogTrigger>
  <DialogContent className="form">

        <form
        onSubmit={handleFormSubmit}
        >
          <header className='flex flex-col gap-(--space-3)'>
            <h2 className='form-title'>Create your organization</h2>
            <p className='form-description'>
              An organization is a shared workspace where your team can collaborate, manage projects, track bugs, and resolve issues together — all in one place.
            </p>
          </header>
          
          <Separator orientation='horizontal' className="form-separator"/>
      

          <section className='flex flex-col gap-3 w-full'> 
            <div className='flex flex-col gap-1 w-full'>
                <label className='input-label'>Organization Name</label>
                <Input type='text' 
                placeholder='Title' 
                className={`input`}
                value={formData.title}
                name="title"
                onChange={handleOnChange}
                />
            </div>

            <div className='flex flex-col gap-1'>
               <label className='input-label'>Description</label>
                <Input
                name="description"
                type='text' placeholder='Description' 
                value={formData.description}
                onChange={handleOnChange}
                className={`input`}/>
            </div>

            <div className='flex gap-4'>


              <div className='flex flex-col gap-1 w-full' >
               <label className='input-label'>Severity</label>
                <select
                name="severity"
                className='select' value={formData.severity} onChange={handleOnChange}>
                    <option>
                        Low
                    </option>
                                       <option>
                        Medium
                    </option>
                                       <option>
                        High
                    </option>
                </select>
                </div>

                              <div className='flex flex-col gap-1 w-full'>
               <label className='input-label'>Priority</label>
                <select
                name="priority"
                className='select' value={formData.priority} onChange={handleOnChange}>
                    <option>P1</option>
                      <option>P2</option>
                      <option>P3</option>
                      <option>P4</option>
                      <option>Low</option>
                </select>
                </div>
                
            </div>

              <div className='flex flex-col gap-1 w-full'>
              <label 
              htmlFor='assignee'
              className='input-label'>Assignee</label>
              <select
              name="assignee"
              className='select' value={formData.assignee} onChange={handleOnChange}>
                    {users.map((user) => {
                      return <option key={user.id} className='flex'>
                        <Avatar size="lg">
                          <AvatarImage 
                          src={user.avatar}
                          />
                          <AvatarFallback>
                              {generateAvatarFallback(user.name)}
                          </AvatarFallback>
                        </Avatar>
                        {user.name}
                        </option>
                    })}

                              </select>
                </div>
                

            </section>


            <div>
              <button 
          
              type='submit' className='submit-btn'>
                Submit
              </button>

            </div>
        </form>
  </DialogContent>
</Dialog>
  )
}

export default Form