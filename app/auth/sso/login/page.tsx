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
import "../../Auth.css"
import { Separator } from "@/components/ui/separator";
import { useAuth } from "@/context/AuthContext";

type FormStatus = "idle" | "submitted" | "loading" | "success" | "error"


const SSOLogin = () => {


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
                    Enter your organization&apos;s work email address to securely sign in using your company&apos;s <strong>Single Sign-On (SSO)</strong> provider.
                    </CardDescription>
                    </div>
        

            

                    <div className="flex flex-col gap-[var(--space-4)] w-full">

                    <div className="flex items-center w-full bg-transparent border border-gray-300/60 h-12 rounded-xl overflow-hidden pl-6 gap-2">
                        <svg width="16" height="11" viewBox="0 0 16 11" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path fillRule="evenodd" clipRule="evenodd" d="M0 .55.571 0H15.43l.57.55v9.9l-.571.55H.57L0 10.45zm1.143 1.138V9.9h13.714V1.69l-6.503 4.8h-.697zM13.749 1.1H2.25L8 5.356z" fill="#6B7280"/>
                        </svg>
                        <input name="email" value={formData.email} onChange={handleChange}
                        type="email" placeholder="Work Email" className={`bg-transparent 
                        placeholder-gray-500/80 outline-none text-sm w-full h-full dark:text-zinc-500 text-zinc-400 rounded-lg`} required />                 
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
                    {formStatus === "submitted" ? <LoaderCircle  className='animate-spin auth-btn-icon'/> : <Building  className='auth-btn-icon'/> }
                    {formStatus === "submitted" ? "Signing in" : "Sign in with SSO" }
                    </button>



                    <div className='auth-form-footer-nav'>
                    <p className='auth-form-footer-description'>Trouble logging in?</p>
                    <Link href="/auth/register" className='form-navlink'>
                       Request Access
                    </Link>
                    </div>
                </div>

                </form>
           
            </div>
</div>
  )
}

export default SSOLogin