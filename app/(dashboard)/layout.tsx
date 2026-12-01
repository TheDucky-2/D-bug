
import React from 'react'

import Dashboard from './Dashboard'
import { requireAuth } from '@/lib/authenticate'


const DashboardLayout = async ({children}: {children: React.ReactNode}) => {

    const session = await requireAuth()
  return (
       
    <div>
      <Dashboard
      user={session?.user}
      >
        {children}
      </Dashboard>

    </div>
  )
}

export default DashboardLayout