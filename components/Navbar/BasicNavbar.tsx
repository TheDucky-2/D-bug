import Link from "next/link";
import {Moon, Sun} from "lucide-react"
import { useTheme } from "../../context/ThemeContext"
import { Tooltip, TooltipContent, TooltipTrigger } from "../ui/tooltip";
import "./Navbar.css";
import Image from "next/image";

const BasicNavbar = () => {

  const {isDark, toggleTheme} = useTheme();


return (
    <header>
      <nav id="basic-navbar">
        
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

    
        {/** Toggle Theme Button */}
        <Tooltip>
        <TooltipTrigger 
        render={
          <button 
        onClick={toggleTheme} 
        className={`cursor-pointer transition hover:text-blue-500
        dark:hover:text-blue-400`} >
        
        {isDark
        ? <Sun size={20} className="icon-button" />  
        : <Moon size={20} className="icon-button" />}
        </button>
  
        }
        
        >
     
        </TooltipTrigger>
        <TooltipContent className="tooltip">
            Toggle Theme
        </TooltipContent>
        </Tooltip>


      </nav>
    </header>

  )
}

export default BasicNavbar