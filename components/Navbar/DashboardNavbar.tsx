'use client'

import {
  PanelLeftClose,
  PanelRightClose,
  Bell,
  Menu
} from "lucide-react"

import React, { SetStateAction, useState } from "react"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"
import "./Navbar.css"

export interface Notification {
  id: string
  message: string
}

export type DashboardNavbarProps = {
  isSidebarCollapsed: boolean
  setIsSidebarCollapsed : React.Dispatch<SetStateAction<boolean>>
}

const DashboardNavbar = ({isSidebarCollapsed, setIsSidebarCollapsed}: DashboardNavbarProps) => {

  const [notifications, setNotifications] = useState<Notification | null>(null)

  return (
    <nav className="dashboard-navbar" id="dashboard-navbar">

        <Tooltip>
          <TooltipTrigger 
              onClick={() => setIsSidebarCollapsed(prev => !prev)}>
                
              {isSidebarCollapsed 
              ? <PanelRightClose className="navbar-icon" size={18}/> 
              : <PanelLeftClose className="navbar-icon" size={18}/>}
            </TooltipTrigger>
      
          <TooltipContent className={`tooltip`}>
            {isSidebarCollapsed ? "Show Sidebar" : "Hide Sidebar"}
          </TooltipContent>
        </Tooltip>

        <div className="navbar-actions">
        
          <Tooltip>
            <TooltipTrigger 
            className="notification-icon">
                
            {notifications ?  (
                        <>
                        <Bell className="navbar-icon" size={18}/>
                        <div className="h-2 w-2 rounded-full bg-red-500  absolute -top-1 left-3"></div>
                        </>
                    ) : <Bell className="navbar-icon" size={18} /> }
            </TooltipTrigger>
              
            <TooltipContent className="tooltip">
              Show Notifications
            </TooltipContent>

          </Tooltip>
          

          <Tooltip>
            <TooltipTrigger>
                <Menu className="navbar-icon" size={18} /> 
            </TooltipTrigger>
                        
    


            <TooltipContent className="tooltip">
              <p>Collapse Menu</p>
            </TooltipContent>
          </Tooltip>
    
        </div>
        
    </nav>
  )
}

export default DashboardNavbar