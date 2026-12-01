'use client'

import { auth } from "@/lib/auth"

export type DashboardContentProps = {
  children: React.ReactNode

}

const DashboardContent = ({children}: DashboardContentProps) => {

  return (
    <div 
    className="dashboard-content">
        {children}
    </div>
  )
}

export default DashboardContent