'use client'

import BasicNavbar from '@/components/Navbar/BasicNavbar'
import React from 'react'

const OnboardingLayout = ({
    children
}: {
    children: React.ReactNode
}) => {
  return <div className='bg-white h-[100vh] w-full'> 
    <BasicNavbar/>
        {children} 
    </div>
  
}

export default OnboardingLayout