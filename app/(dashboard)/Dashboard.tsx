'use client'

import React from 'react'
import Sidebar from '@/components/Sidebar/Sidebar'
import DashboardNavbar from '@/components/Navbar/DashboardNavbar'
import DashboardContent from '@/components/Dashboard/DashboardContent'
import { useState } from 'react'
import "../(dashboard)/Dashboard.css"
import { auth } from '@/lib/auth'

export type DashboardProps = {
    children: React.ReactNode
    user: typeof auth.$Infer.Session.user
}

const Dashboard = ({children, user}: DashboardProps) => {
    const [isSidebarCollapsed, setIsSidebarCollapsed] = useState<boolean>(false)
    const [selected, setSelected] = useState<string>("overview")
  return (
       
    <div className={`dashboard-container ${isSidebarCollapsed ? "collapsed" : ""}`}>

        {/* LEFT SIDEBAR */}
        <Sidebar
        user={user} 
        isSidebarCollapsed={isSidebarCollapsed}
        setIsSidebarCollapsed={setIsSidebarCollapsed}
        selectedPage={selected}
        setSelectedPage = {setSelected}
        />

        {/* RIGHT CONTENT */}
        <main className="main-content">
            <DashboardNavbar
            isSidebarCollapsed={isSidebarCollapsed}
            setIsSidebarCollapsed={setIsSidebarCollapsed} />

            <DashboardContent>
              {children}
            </DashboardContent>
        </main>

    </div>
  )
}

export default Dashboard