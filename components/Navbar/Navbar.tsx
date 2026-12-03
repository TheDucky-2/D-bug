'use client'
import Link from "next/link";
import {Moon, Sun, Search, Menu, X} from "lucide-react"
import { useTheme } from "../../context/ThemeContext"
import { Tooltip, TooltipContent, TooltipTrigger } from "../ui/tooltip";
import { Separator } from "../ui/separator";
import { useSearch } from "../../hooks/useSearch"
import "./Navbar.css";
import { useRef, useLayoutEffect, useState } from "react";
import gsap from "gsap";
import { Input } from "../ui/input";
import { Home, Sparkles, BadgeDollarSign, BookOpen, CirclePlay, Bug, Users, ShieldCheck, Plug } from "lucide-react"
import { menu } from "framer-motion/m";

import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";


export type NavbarLink = {
  id: number
  title: string
  href: string
}

export const NavbarLinks: NavbarLink[] = [
 {
  id: 1,
  title: "Home",
  href: "/"
} ,
 {
  id: 2,
  title: "Features",
  href: "/features"
},
 {
  id: 3,
  title: "Pricing",
  href: "/pricing"
},
 {
  id: 4,
  title: "Integrations",
  href: "/integrations"
},
 {
  id: 5,
  title: "Docs",
  href: "docs"
}

]

const Navbar = () => {

  const menuRef = useRef<HTMLDivElement | null>(null);

  const pathName = usePathname()

  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const {isDark, toggleTheme} = useTheme();
  const router = useRouter()
  const {isSearching, searchQuery, openSearch, searchData, setIsSearching} = useSearch()

  useLayoutEffect(() => {
    gsap.context(() => {
      if(isMenuOpen){
        gsap.fromTo(menuRef.current, {
        x: 500,
        opacity: 0,
        duration: 1
      },{
        x: 0,
        opacity: 1,
        duration: 1
      })}
    },
  menuRef.current)


  }, [isMenuOpen])

  return (
    <header>
      <nav id="navbar">
        
        {/** Logo container */}
                
        <Link href="/">
          <Image 
          src={isDark ? "/d_bug.png":"/d_bug_black.png"}
          alt="logo"
          className="nav-logo"
          height={12}
          width={50}
          />
        </Link>    


        {/** link container */}
        <div id="desktop-navlink-container">

          {
            NavbarLinks.map((link) => {
              
              const isActive = pathName === link.href 
              
              return (
              <Link 
              href={link.href}
              key={link.id}
              className={`navlink relative transition-colors duration-300 ${ isActive ? "active" : ""}`}>
                {link.title}

                  {isActive && (
              <span className="absolute -bottom-3 -left-1 h-0.5 w-full bg-primary" />
            )}
              </Link>
            )})
          }

      
  

        </div>


        <div className="desktop-btn-container ">

          {isSearching ?
          <div className="relative flex items-center">
            <Search className="absolute left-2 dark:text-zinc-100/50 text-zinc-900/50" size={18} />
            <input 
            className="search-bar" 
            placeholder="Search..."
            value={searchQuery}
            onChange={searchData}
            />
          </div>
          :
          (<Tooltip>
            <TooltipTrigger
            render={              <button onClick={openSearch}>
                <Search className="icon-button"/>
              </button>}
            >

            </TooltipTrigger>
            <TooltipContent className="tooltip-content">
              Search
            </TooltipContent>
          </Tooltip>)
          }
    
        
        {/** Toggle Theme Button */}
        <Tooltip>
          <TooltipTrigger
          render={          <button onClick={toggleTheme} className={`cursor-pointer transition hover:text-blue-500 dark:hover:text-blue-400`} >
          
          {isDark
        ? <Sun size={20} className="icon-button" />  
          : <Moon size={20} className="icon-button" />}
          </button>}
          >
          

          </TooltipTrigger>
          <TooltipContent className="tooltip-content">
            Toggle Theme
          </TooltipContent>
        </Tooltip>


                 
  
            {/**Sign up button */}
          <button onClick={()=> router.push("/auth/register")}
          className={`register-btn`}>
          
          Get Started
          </button>

        </div>  

        <button 
        id="mobile-nav-menu-trigger"
        onClick={() => {setIsMenuOpen(prev => !prev)
          console.log("Opening menu")
        } }>
          {isMenuOpen ? <X size={18}/> : <Menu size={18}/>}
        </button>

        {/****** MOBILE MENU *******/}

        <div ref={menuRef} 
        className={`mobile-nav-menu ${isMenuOpen ? "open" : ""}`}>

          <div className="flex items-center justify-end gap-[var(--gap-md)]">

            {/** Search Bar */}
              
            { 
            isSearching 
              ? <Input 
              placeholder="Search..."
              className="search-bar"
              />
              :<button 
              onClick={() => setIsSearching(prev => !prev)}
              className="search-btn navlink ">
                <Search color="crimson" size={20}/>
              </button> 
            }

            {/** Toggle Theme Button */}
            <Tooltip>
              <TooltipTrigger
              render={              <button onClick={toggleTheme} 
              className={`cursor-pointer transition-all duration-300
              hover:text-blue-500 dark:hover:text-blue-400`} >
              
              {isDark
            ? <Sun size={20} className="icon-button" />  
              : <Moon size={20} className="icon-button" />}
              </button>}
              >
           

              </TooltipTrigger>
              <TooltipContent className="tooltip-content">
                Toggle Theme
              </TooltipContent>
            </Tooltip>

          </div>

            <div id="navlink-container">
              <Link href="/" className="navlink">
              <Home size={20} color="crimson"/>
                Home
              </Link>
              <Link href="/features" className="navlink">
                <Sparkles size={18} color="crimson"/>
                Features
              </Link>
              <Link href="/features" className="navlink">
                <CirclePlay size={18} color="crimson"/>
                How it works
              </Link>
              <Link href="/pricing" className="navlink">
              <BadgeDollarSign size={18} color="crimson"/>    
              Pricing
              </Link>
              <Link href="/docs" className="navlink">
              <BookOpen size={18} color="crimson"/>
              Docs
              </Link>
            </div>

        <Separator className="mobile-nav-menu-separator"/>
            <div id="navlink-container">
               
              <Link href="/" className="navlink">
              <Bug size={20} color="crimson"/>
                Bug Triage
              </Link>

              <Link href="/" className="navlink">
              <Users   size={20} color="crimson"/>
                Team Collaboration
              </Link>


              <Link href="/" className="navlink">
              <Plug   size={20} color="crimson"/>
                Integrations
              </Link>

              <Link href="/" className="navlink">
              <ShieldCheck size={20} color="crimson"/>
                Security
              </Link>

            </div>


            <Separator className="mobile-nav-menu-separator"/>
            <div className="btn-container">

            <Link 
              href="/auth/login"
              className=" text-red-500 dark:bg-zinc-400 bg-zinc-400 " >
                Log in
              </Link>

              <Link 
              href="/auth/register"
              className=" flex items-center justify-center text-red-500 dark:bg-zinc-400 bg-zinc-400  " >
                Get started
              </Link>
            </div>
            
        </div>

      </nav>
      </header>

  )
}

export default Navbar