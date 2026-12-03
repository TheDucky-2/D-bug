
import React, { Suspense } from 'react'

import Dashboard from './Dashboard'
import { getCurrentUser, requireAuth } from '@/lib/authenticate'
import { LoaderCircle } from 'lucide-react'
import { OrganizationProvider } from '@/context/OrganizationContext'
import { ProjectProvider } from '@/context/ProjectContext'
import { TeamProvider } from '@/context/TeamContext'
import { BugProvider } from '@/context/BugContext'
import UnauthorizedRedirect from '@/components/Auth/Unauthorized'


export  default async function DashboardLayout ({
  children,
}: {
  children: React.ReactNode;
}){
  const session = await getCurrentUser();

  if(!session?.user){
    return <UnauthorizedRedirect/>
  }

  return (
    <OrganizationProvider>
      <ProjectProvider>
        <TeamProvider>
          <BugProvider>
            <Suspense fallback={
                  <div className='flex font-bold items-center gap-1'>
                      Fetching Organization Details
                      <LoaderCircle size={24} color='teal' className={'animate-spin'}/>
                  </div>}>

              <Dashboard user={session.user}>
                {children}
              </Dashboard>

            </Suspense>
          </BugProvider>
        </TeamProvider>
      </ProjectProvider>
    </OrganizationProvider>
  );
};