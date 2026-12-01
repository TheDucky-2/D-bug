'use client'

import React, { useState } from 'react'
import "../Auth.css"
import BasicNavbar from '@/components/Navbar/BasicNavbar'
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from '@/components/ui/input'
import { Separator } from '@/components/ui/separator'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Copy, LoaderCircle, UserPlus } from 'lucide-react'
import type { LoginUser } from '../../../types/user'
import type { FormStatus } from '../../../types/form'
import {toast} from "sonner"
import type { CreateNewUser } from '../../../types/user'
import { authClient } from '@/lib/auth-client'


const Register = () => {

  const router = useRouter()
  const [loading, setLoading] = useState(false)
   const [formStatus, setFormStatus] = useState<FormStatus>("idle")
  const [formData, setFormData] = useState<CreateNewUser>({
    name: "",
    emailAddress: "",
    password: "",
    
  })

  const [error, setError] = useState<string>("")
  const [hasAcceptedTerms, setHasAcceptedTerms] = useState<boolean>(false);

  const validateForm = (formData: CreateNewUser) => {
      if(!formData.name){
      setError("Name is required.")
      setFormStatus("error")
      return false;
    }

      if(!formData.emailAddress){
      setError("Email Address is required.")
      setFormStatus("error")
      return false;
    }

      if(!formData.password){
      setError("Password is required.")
      setFormStatus("error")

      return false;
    }
    
    if(formData.password.length < 8){
      setError("Please enter a password of atleast 8 characters.")
      setFormStatus("error")
      return false;
    }

    if(!hasAcceptedTerms){
      setError("Please accept the terms and conditions.")
      setFormStatus("error")
      return false;
    }

    return true;
  }

  const handleOnChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setError("")
    const {name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]:value
    }))
  }

  const name = formData.name;
  const email = formData.emailAddress
  const password = formData.password

  const handleFormSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault()
    setError("")

    setFormStatus("submitted")

    console.log("validating data")
      /** validating */
    if(!validateForm(formData)){
      setError("Validation failed")
      return;
    }
    try{
      const {error} = await authClient.signUp.email({
        name, email, password
      })

      if(error){
        setError(error.message || "Sign up failed")
      }

   
    setFormStatus("success")
    
    router.push("/auth/login")
   

  }catch(error: any){
    setFormStatus("error")
    toast.error(error.response?.data?.message || "Something went wrong")
  }finally{
    setLoading(false)
  }
  }

  console.log(hasAcceptedTerms)
 
  return (

      <div className='form-container'>

        <Card  className="auth-form dark:bg-zinc-950 max-w-lg min-w-0 ">
        
          <CardHeader className='auth-form-header'>

            <div className='flex flex-col gap-[var(--gap-sm)]'>
              <CardTitle className='auth-form-title'>
                Set up your account
              </CardTitle>
              <CardDescription className='auth-form-description'>
              Sign up to join your team, collaborate and resolve bugs together.
              </CardDescription>
            </div>

            <div className='oauth-btn-container'>
              <button className='oauth-btn'>
                <svg xmlns="http://www.w3.org/2000/svg"  fill="currentColor" className="auth-btn-icon" viewBox="0 0 16 16">
                  <path d="M15.545 6.558a9.4 9.4 0 0 1 .139 1.626c0 2.434-.87 4.492-2.384 5.885h.002C11.978 15.292 10.158 16 8 16A8 8 0 1 1 8 0a7.7 7.7 0 0 1 5.352 2.082l-2.284 2.284A4.35 4.35 0 0 0 8 3.166c-2.087 0-3.86 1.408-4.492 3.304a4.8 4.8 0 0 0 0 3.063h.003c.635 1.893 2.405 3.301 4.492 3.301 1.078 0 2.004-.276 2.722-.764h-.003a3.7 3.7 0 0 0 1.599-2.431H8v-3.08z"/>
                </svg>
                <span>Google</span>
              </button>

              <button className='oauth-btn'>
                 <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24" id="Github-Logo-2--Streamline-Logos" className='auth-btn-icon'
             ><desc>{"\n    Github Logo 2 Streamline Icon: https://streamlinehq.com\n  "}</desc><path 
            fill="currentColor" d="M11.996 1.284a10.986 10.986 0 0 0 -3.472 21.412c0.548 0.095 0.722 -0.227 0.722 -0.517 0 -0.263 0.006 -0.991 0 -1.91 -3.057 0.662 -3.688 -1.448 -3.688 -1.448a2.907 2.907 0 0 0 -1.22 -1.607c-0.997 -0.682 0.075 -0.669 0.075 -0.669a2.307 2.307 0 0 1 1.683 1.131 2.34 2.34 0 0 0 3.197 0.914 2.34 2.34 0 0 1 0.697 -1.464c-2.439 -0.279 -5.004 -1.22 -5.004 -5.432a4.248 4.248 0 0 1 1.132 -2.948 3.942 3.942 0 0 1 0.107 -2.907s0.924 -0.295 3.02 1.128a10.402 10.402 0 0 1 5.503 0c2.102 -1.422 3.018 -1.128 3.018 -1.128 0.405 0.92 0.444 1.96 0.109 2.907a4.243 4.243 0 0 1 1.13 2.95c0 4.223 -2.569 5.15 -5.016 5.42a2.604 2.604 0 0 1 0.752 2.026v3.041c0 0.294 0.177 0.619 0.735 0.512a10.986 10.986 0 0 0 -3.48 -21.411Z" strokeWidth={1} /></svg>
               <span>Github</span>
              </button>

            </div>
          </CardHeader>

            <div className='justify-center flex relative p-4'>
              <Separator className={`separator`} />
              <p className='flex text-sm justify-center rounded-full bg-[var(--background)] text-[var(--text-secondary)] absolute p-2  top-0'>Or register with</p>
            </div>
            
            <form onSubmit={handleFormSubmit} className='form' >
          <CardContent  className='auth-form-input-group'>
          
              {/* User Name INPUT */}
              <div className="label-input-group">
                  <label className="auth-form-input-label">
                      Name
                      <span className="text-red-500 font-bold"> *</span>
                  </label>
                  <Input 
                  required
                  placeholder="John Doe" 
                  className="form-input" 
                  name="name"
                  value={formData.name}
                  onChange={handleOnChange}
                  
                  ></Input>
              </div>

                {/* User Name INPUT */}
              <div className="label-input-group">
                  <label className="auth-form-input-label">
                      Work Email
                      <span className="text-red-500 font-bold"> *</span>
                  </label>
                  <Input 
                  required
                  placeholder="john-doe@company.com" 
                  className="form-input" 
                  name="emailAddress"
                  type="email"
                  value={formData.emailAddress}
                  onChange={handleOnChange}
                   
                  ></Input>
              </div>

                            {/* Password INPUT */}
              <div className="label-input-group">
                  <label className="auth-form-input-label">
                      Password
                      <span className="text-red-500 font-bold"> *</span>
                  </label>
                  <Input 
                  required
                  placeholder="*********" 
                  className="form-input" 
                  type="password"
                  name="password"
                  value={formData.password}
                  minLength={8}
                   onChange={handleOnChange}
                  ></Input>

              </div>
                          

              {/* Terms and Conditions Checkbox INPUT */}
              <div className='flex flex-col  gap-[var(--gap-xs)] '>
                <div className="flex gap-[var(--gap-sm)] items-center">
                    <input 
                    type="checkbox" 
                    className='self-center'
                    checked={hasAcceptedTerms}
                    onChange={(e) => {
                      setError("")
                      setHasAcceptedTerms(e.target.checked)
                    }}
                    />
                    <p className='form-input-label'>I agree to the terms and conditions</p>

                </div>

                {error && (
                  <p className='input-error '>{error}</p>
                )}
              </div>

              
          </CardContent>

      
          <div className='auth-form-footer'>
            <button type="submit" 
            className='auth-submit-btn flex items-center gap-[var(--gap-sm)]'
            
            >
              {formStatus === "submitted" ? <LoaderCircle  className='animate-spin auth-btn-icon'/> : <UserPlus  className='auth-btn-icon'/> }
              {formStatus === "submitted" ? "Creating your account" : "Create account" }
            </button>



            <div className='auth-form-footer-nav'>
              <p className='auth-form-footer-description'>Already have an account?</p>
              <Link href="/auth/login" className='form-navlink'>
                Log in
              </Link>
            </div>
          </div>

        </form>
        </Card>
      </div>
  )
}

export default Register