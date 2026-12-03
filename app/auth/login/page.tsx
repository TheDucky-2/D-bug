'use client'

import Link from "next/link";
import { useRouter } from "next/navigation";
import { LoginUser } from "@/types/user";
import { useState } from "react";
import { toast } from "sonner";
import { useTheme } from "@/context/ThemeContext";
import { LoaderCircle, LogIn, Eye, EyeOff, Home, ArrowLeft, UserPlus, Building } from "lucide-react";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import type { Organization } from "@/types/organization";
import type LoginData from "@/types/auth";
import BasicNavbar from "@/components/Navbar/BasicNavbar";
import { authClient } from "@/lib/auth-client";
import { Toast } from "@base-ui/react";
import { Card, CardTitle, CardHeader, CardDescription } from "@/components/ui/card";
import "../Auth.css"
import { Separator } from "@/components/ui/separator";
import { useAuth } from "@/context/AuthContext";

type FormStatus = "idle" | "submitted" | "loading" | "success" | "error"


const Login = () => {

    const {loginWithGithub} = useAuth()
    const router = useRouter()
    const [error, setError] = useState<string >("");
    const [formStatus, setFormStatus] = useState<FormStatus>("idle")
    const {isDark, toggleTheme} = useTheme();
    const [isLoading, setIsLoading] = useState<boolean>(false)
    const [organization, setOrganization] = useState<Organization | null>(null)
    const [showPassword, setShowPassword] = useState<boolean>(false)

    const [formData, setFormData] = useState<LoginData>({
        email: "",
        password: ""
    })

    const toggleShowPassword = (): void => {

        setShowPassword((prev) => !prev)

    }

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>): void => {

        setFormData((prev) => (
            {
                ...prev,
                [e.target.name]: e.target.value
            }
        )
    )
    }

    const validateForm = ( formData: LoginUser) => {
    
        if(!formData.email){
          setError("Email address is required.")
          return false;
        }
    
        if(!formData.password){
          setError("Password is required.")
          return false;
        }
    
        if(formData.password.length < 8){
          setError("Minimum length must be 8 characters.")
          return false;
        }
    
        return true;
      }   

    /** HANDLING FORM SUBMISSION */
    
      const handleFormSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
        e.preventDefault()
        setFormStatus("submitted")
        const toastId = toast.loading("Creating your account...");

        try{
            
          console.log("Validating data")
    
          /* Validating data */
    
          if(!validateForm(formData)){
            setFormStatus("error")
            setError("Validation Failed")
            return;
          }
    
          // const user = await loginUser(formData)
    
          const {data, error} = await authClient.signIn.email({
            email: formData.email, 
            password : formData.password
            ,callbackURL: "/organization"
          }, {
            onRequest: ( ) => {
                setIsLoading(true)  
            },
            onSuccess: () => {

          setFormStatus("success")
                toast.success("Login Successful successfully!", {
                    id: toastId,
                    description: "Please check your email for verification.",
                });
                router.push("/organization")
            },
             onError: (ctx) => {
                setFormStatus("error");

                toast.error(
                    ctx.error.status === 403
                    ? "Please verify your email address"
                    : "Login failed",
                    {
                    id: toastId,
                    description: ctx.error.message,
                    }
                );
                },
                        })
    
          console.log("Data", data)
          console.log("Error", error)

    
    
        }catch(error: any){
          setFormStatus("error")
          toast.error(error.response?.data?.message || "Something went wrong")
        }
      }
      
      console.log(formData)


  return (

        <div className="form-container">

         <div className={`auth-form dark:bg-zinc-950 max-w-lg min-w-0`}>
        
                <form onSubmit={handleFormSubmit} className="form">

                    <div className='flex flex-col gap-[var(--gap-sm)]'>
                    <h2 className='auth-form-title'>
                        Welcome Back!
                    </h2>
                    <CardDescription className='auth-form-description'>
                    Please login to continue
                    </CardDescription>
                    </div>

                    <div className='oauth-btn-container'>
                        <div className="flex items-center gap-2">
                    <button className='oauth-btn'>
                        <svg xmlns="http://www.w3.org/2000/svg"  fill="currentColor" className="auth-btn-icon" viewBox="0 0 16 16">
                        <path d="M15.545 6.558a9.4 9.4 0 0 1 .139 1.626c0 2.434-.87 4.492-2.384 5.885h.002C11.978 15.292 10.158 16 8 16A8 8 0 1 1 8 0a7.7 7.7 0 0 1 5.352 2.082l-2.284 2.284A4.35 4.35 0 0 0 8 3.166c-2.087 0-3.86 1.408-4.492 3.304a4.8 4.8 0 0 0 0 3.063h.003c.635 1.893 2.405 3.301 4.492 3.301 1.078 0 2.004-.276 2.722-.764h-.003a3.7 3.7 0 0 0 1.599-2.431H8v-3.08z"/>
                        </svg>
                        <span>Google</span>
                    </button>

                    <button className='oauth-btn'
                    onClick={loginWithGithub}
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24" id="Github-Logo-2--Streamline-Logos" className='auth-btn-icon'
                    ><desc>{"\n    Github Logo 2 Streamline Icon: https://streamlinehq.com\n  "}</desc><path 
                    fill="currentColor" d="M11.996 1.284a10.986 10.986 0 0 0 -3.472 21.412c0.548 0.095 0.722 -0.227 0.722 -0.517 0 -0.263 0.006 -0.991 0 -1.91 -3.057 0.662 -3.688 -1.448 -3.688 -1.448a2.907 2.907 0 0 0 -1.22 -1.607c-0.997 -0.682 0.075 -0.669 0.075 -0.669a2.307 2.307 0 0 1 1.683 1.131 2.34 2.34 0 0 0 3.197 0.914 2.34 2.34 0 0 1 0.697 -1.464c-2.439 -0.279 -5.004 -1.22 -5.004 -5.432a4.248 4.248 0 0 1 1.132 -2.948 3.942 3.942 0 0 1 0.107 -2.907s0.924 -0.295 3.02 1.128a10.402 10.402 0 0 1 5.503 0c2.102 -1.422 3.018 -1.128 3.018 -1.128 0.405 0.92 0.444 1.96 0.109 2.907a4.243 4.243 0 0 1 1.13 2.95c0 4.223 -2.569 5.15 -5.016 5.42a2.604 2.604 0 0 1 0.752 2.026v3.041c0 0.294 0.177 0.619 0.735 0.512a10.986 10.986 0 0 0 -3.48 -21.411Z" strokeWidth={1} /></svg>
                    <span>Github</span>
                    </button>
                    </div>

                    <div className="flex items-center">
                        <button className="oauth-btn">
                           <Building/> Sign in with SSO
                        </button>
                    </div>
                    </div>
        
                    <div className='justify-center flex relative p-4'>
                        <Separator className={`separator`} />
                        <p className='flex text-sm justify-center rounded-full bg-[var(--background)] text-[var(--text-secondary)] absolute p-2  top-0'>Or login with</p>
                        </div>

            

                    <div className="flex flex-col gap-[var(--space-4)] w-full">

                    <div className="flex items-center w-full bg-transparent border border-gray-300/60 h-12 rounded-xl overflow-hidden pl-6 gap-2">
                        <svg width="16" height="11" viewBox="0 0 16 11" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path fillRule="evenodd" clipRule="evenodd" d="M0 .55.571 0H15.43l.57.55v9.9l-.571.55H.57L0 10.45zm1.143 1.138V9.9h13.714V1.69l-6.503 4.8h-.697zM13.749 1.1H2.25L8 5.356z" fill="#6B7280"/>
                        </svg>
                        <input name="email" value={formData.email} onChange={handleChange}
                        type="email" placeholder="Email id" className={`bg-transparent 
                        placeholder-gray-500/80 outline-none text-sm w-full h-full dark:text-zinc-500 text-zinc-400`} required />                 
                    </div>
        
                    <div className="flex items-center w-full bg-tcransparent border border-gray-300/60 h-12 rounded-xl overflow-hidden pl-6 gap-2 relative">
                        <svg width="13" height="17" viewBox="0 0 13 17" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M13 8.5c0-.938-.729-1.7-1.625-1.7h-.812V4.25C10.563 1.907 8.74 0 6.5 0S2.438 1.907 2.438 4.25V6.8h-.813C.729 6.8 0 7.562 0 8.5v6.8c0 .938.729 1.7 1.625 1.7h9.75c.896 0 1.625-.762 1.625-1.7zM4.063 4.25c0-1.406 1.093-2.55 2.437-2.55s2.438 1.144 2.438 2.55V6.8H4.061z" fill="#6B7280"/>
                        </svg>
                        {showPassword ? 
                        <input name = "password" value={formData.password} onChange={handleChange} 
                        type="text" placeholder="Password" className={`bg-transparent 
                        placeholder-gray-500/80 outline-none text-sm w-full h-full dark:text-zinc-500 text-zinc-400`} required />
                    :
                    <input name = "password" value={formData.password} onChange={handleChange} 
                        type="password" placeholder="Password" className={`bg-transparent 
                        placeholder-gray-500/80 outline-none text-sm w-full h-full dark:text-zinc-500 text-zinc-400`} required />}
                        
                        {showPassword ?
                        <Tooltip>
                            <TooltipTrigger
                            render={
                                                                <button className="absolute right-2 top-3" onClick={toggleShowPassword}>
                                <EyeOff className=" text-gray-500/80 dark:text-gray-200/60 h-6 w-6"/> 
                        
                                </button>
                            }>

                            </TooltipTrigger>
                            <TooltipContent className={`rounded-sm dark:bg-zinc-100 bg-zinc-800 font-medium`}>
                                Hide
                            </TooltipContent>
                        </Tooltip>
                        
                        :

                        <Tooltip>
                            <TooltipTrigger 
                            render={
                            <button className="absolute right-2 top-3" onClick={toggleShowPassword}>
                                <Eye className=" text-gray-500/80 dark:text-gray-200/60 h-6 w-6"/> 
                        
                                </button>}
                            >

                            </TooltipTrigger>
                            <TooltipContent className={`rounded-sm dark:bg-zinc-100 bg-zinc-800 font-medium`}>
                                Show
                            </TooltipContent>
                        </Tooltip>
                        
                        
                        }
                    </div>
                    </div>
        
                    <div className="w-full flex items-center justify-between  mb-5">
                        <div className="flex items-center gap-2">
                            <input className="h-5" type="checkbox" id="checkbox " />
                            <label  className="text-sm gap-1 dark:text-zinc-100/70 flex" htmlFor="checkbox">Remember me</label>
                        </div>
                    </div>
                    
                <div className='auth-form-footer'>
                    <button type="submit" 
                    className='auth-submit-btn flex items-center gap-[var(--gap-sm)]'
                    
                    >
                    {formStatus === "submitted" ? <LoaderCircle  className='animate-spin auth-btn-icon'/> : <UserPlus  className='auth-btn-icon'/> }
                    {formStatus === "submitted" ? "Signing in" : "Sign in" }
                    </button>



                    <div className='auth-form-footer-nav'>
                    <p className='auth-form-footer-description'>Don't have an account?</p>
                    <Link href="/auth/register" className='form-navlink'>
                       Register
                    </Link>
                    </div>
                </div>

                </form>
           
            </div>
</div>
  )
}

export default Login