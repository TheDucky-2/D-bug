import "./Sidebar.css"
import DarkLogo from "../../assets/DarkLogo.png"
import { Bug, BuildingComplex, ChevronsUpDown, EllipsisVertical, Moon, Sun, UsersRoundCollaboration } from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import SidebarFooterMenu from "./SidebarFooterMenu"
import Link from "next/link"
import Image from "next/image"
import { 
SidebarLinkItems
} from "./sidebarData"
import { SetStateAction, useState } from "react"
import { useTheme } from "@/context/ThemeContext"
import { auth } from "@/lib/auth"
import SidebarCollapsibleMenu from "./SidebarCollapsibleMenu"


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
        {SidebarLinkItems.map((linkItem) => {

          return <SidebarCollapsibleMenu
            key={linkItem.id}
            openMenu={openMenu}
            setOpenMenu={setOpenMenu}
            sidebarLinkItem={linkItem}
          />
        })}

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