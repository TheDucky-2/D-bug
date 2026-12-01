'use client'

import React from 'react'
import Sidebar from '@/components/Sidebar/Sidebar'
import DashboardNavbar from '@/components/Navbar/DashboardNavbar'
import DashboardContent from '@/components/Dashboard/DashboardContent'
import { useState } from 'react'
import "../(dashboard)/Dashboard.css"
import BasicNavbar from '@/components/Navbar/BasicNavbar'

const AuthLayout = ({children}: {children: React.ReactNode}) => {

    const [isSidebarCollapsed, setIsSidebarCollapsed] = useState<boolean>(false)
    const [selected, setSelected] = useState<string>("overview")

  return (
       
    <div className="auth-main-container">
        <BasicNavbar/>
        {children}
    </div>
  )
}

export default AuthLayout