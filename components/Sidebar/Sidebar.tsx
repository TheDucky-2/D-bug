import "./Sidebar.css"
import DarkLogo from "../../assets/DarkLogo.png"
import { ChevronsUpDown, EllipsisVertical, Moon, Sun } from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import SidebarFooterMenu from "./SidebarFooterMenu"
import Link from "next/link"
import Image from "next/image"
import { 
  sidebarOrganizationItemsList, 
  sidebarBugItemsList,
  sidebarWorkspaceItemsList
} from "./sidebarData"
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"
import { SetStateAction, useState } from "react"
import { useTheme } from "@/context/ThemeContext"
import { auth } from "@/lib/auth"


export type SidebarProps = {
    isSidebarCollapsed: boolean
    setIsSidebarCollapsed: React.Dispatch<SetStateAction<boolean>>
    selectedPage: string
    setSelectedPage: React.Dispatch<SetStateAction<string>>
    user: typeof auth.$Infer.Session.user


}

const Sidebar = ({user,isSidebarCollapsed, setIsSidebarCollapsed, selectedPage, setSelectedPage}: SidebarProps) => {

  const {isDark} = useTheme()
  console.log("User received in sidebar", user)

  const [openMenu, setOpenMenu] = useState<string | null>(null)
  const {toggleTheme} = useTheme()

  console.log("Selected Page", selectedPage)
  return (
    <>
    {!isSidebarCollapsed && <div className="sidebar">
      
      {/* SIDEBAR HEADER */}
      <header className="sidebar-header">

          <Link href="/">
          <Image 
          src={isDark ? "/d_bug.png" : "/d_bug_black.png" }
          alt="logo"
          className="nav-logo"
          height={12}
          width={50}
          />
        </Link>    

        <button onClick={toggleTheme}>
          <Sun className="navbar-icon"
          
          size={16}/>
        </button>
      </header>


      {/* SIDEBAR MAIN */}
      <main className="sidebar-main">

        <Collapsible 
        open={openMenu === "organization"} 
        onOpenChange={(open) => {
          setOpenMenu(open ? "organization" : null)

        }}>
        <div className="sidebar-links-container">

          <CollapsibleTrigger className={`collapsible-menu-trigger`}>
            <h3>
              ORGANIZATION
            </h3>
            
            <ChevronsUpDown className="" size={15}/>

          </CollapsibleTrigger>
          
          <CollapsibleContent>
            <ul className="organization-links">
            {sidebarOrganizationItemsList.map((item, index) => {
              return (
                <Link 
                href={item.link}
                key={item.link}
                className="organization-item"
                >
                  <item.icon color="white" size={16}/>
                  {item.title}
                </Link>
              )
            })}
            </ul>
          </CollapsibleContent>
        </div>
        </Collapsible>
          
        <Collapsible         
        open={openMenu === "bugs"} 
        onOpenChange={(open) => {
          setOpenMenu(open ? "bugs" : null)

        }}>
          <div className="sidebar-links-container">
          <CollapsibleTrigger className={`collapsible-menu-trigger`}>
            <h3>
              BUGS
            </h3>
            
            <ChevronsUpDown size={15}/>

          </CollapsibleTrigger>
            
          <CollapsibleContent>
            <ul className="organization-links">
            {sidebarBugItemsList.map((item, index) => {
              return (
                 <Link 
                href={item.link}
                key={item.link}
                className="organization-item"
                >
                  <item.icon color="white" size={16}/>
                  {item.title}
                </Link>
              )
            })}
            </ul>
          </CollapsibleContent>

          </div>

        </Collapsible>

        <Collapsible        
        open={openMenu === "workspace"} 
        onOpenChange={(open) => {
          setOpenMenu(open ? "workspace" : null)

        }}>
        <div className="sidebar-links-container">

          <CollapsibleTrigger className={`collapsible-menu-trigger`}>
            <h3>
              WORKSPACE
            </h3>
            
            <ChevronsUpDown size={15}/>

          </CollapsibleTrigger>
          
          <CollapsibleContent>
            <ul className="organization-links">
            {sidebarWorkspaceItemsList.map((item, index) => {
              return (
                 <Link 
                href={item.link}
                key={item.link}
                className="organization-item"
                >
                  <item.icon color="white" size={16}/>
                  {item.title}
                </Link>
              )
            })}
            </ul>
          </CollapsibleContent>

        </div>
        </Collapsible>
      </main>

      {/* SIDEBAR FOOTER */}

      <footer className="sidebar-footer">

        <SidebarFooterMenu 
        openTrigger={
        <button 
        className="sidebar-footer-menu-trigger"
        onClick={() => console.log("Button clicked")}
        >
          <div className=" w-full flex gap-[var(--gap-sm)]">
            <Avatar size="lg">
              <AvatarImage src="https://github.com/shadcn.png" className="rounded-sm"/>
              <AvatarFallback>CN</AvatarFallback>
            </Avatar>

            <div className="flex flex-col  justify-center items-start">
              <h3 >{user.name}</h3>
              <p className="text-[var(--text-secondary)]">{user.email}</p>
            </div>

          </div>

          <ChevronsUpDown color="white" size={18}/>
        </button>
        }/>

      </footer>

    </div>}
    </>
  )
}

export default Sidebar