"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { useTheme } from "@/context/ThemeContext";
import BasicNavbar from "../Navbar/BasicNavbar";
import { LoaderCircle } from "lucide-react";
import "./Unauthorized.css"

export default function UnauthorizedRedirect() {
  const router = useRouter();
  const {isDark} = useTheme()

  const [visible, setVisible] = useState<boolean>(false)

  useEffect(() => {
    const timeout = setTimeout(() => {
      router.replace("/auth/login");
    }, 2500);

    return () => clearTimeout(timeout);
  }, [router]);

  return (
  
    <div className="unauthorized-page-container" >
      <div className="w-full">
          <BasicNavbar/>
      </div>


      <div className="flex  flex-1 items-center justify-center flex-col gap-(--padding-section) self-center w-full h-full">
        <div className="flex flex-col gap-3 items-center">
        <h1 className="text-4xl text-red-500 font-bold">
          <span className="text-zinc-100">&lt; 401</span>_Unauthorized<span className="text-zinc-100"> &gt;</span>
        </h1>

        <p className="text-muted-foreground">
          You are not authorized to access this page.
        </p>
        
        </div>

      <p className="text-muted-foreground flex items-center gap-2">
        Redirecting you to login page...<LoaderCircle className="animate-spin"/>
      </p>
      </div>


    </div>
 
  );
}