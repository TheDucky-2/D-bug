'use client'

import { authClient } from "@/lib/auth-client"
import { Organization, OrganizationContextType } from "@/types/organization"
import React, { createContext, SetStateAction, useContext, useEffect } from "react"
import { useState } from "react"

type OrganizationContext = {
    organization: Organization | null
    activeOrganization: Organization | null
    setOrganization: React.Dispatch<SetStateAction<Organization | null>>
    isLoading: boolean
    setIsLoading: React.Dispatch<SetStateAction<boolean>>
    error: string
    setError: React.Dispatch<SetStateAction<string>>
}

const OrganizationContext = createContext<OrganizationContext | null>(null)

export const OrganizationProvider = ({
    children
}: {children: React.ReactNode}) => {

    const [organization, setOrganization] = useState<Organization | null>(null)
    const [isLoading, setIsLoading]= useState<boolean>(false)
    const [error, setError] = useState<string>("")

    const {data: allOrganizations, isPending} = authClient.useListOrganizations()


    const {data: activeOrganization} = authClient.useActiveOrganization()


    useEffect(() => {

        if(!isPending && allOrganizations?.length > 0 && !activeOrganization){
            authClient.organization.setActive({
                organizationId: allOrganizations[0]?.id
            })
        }

    }, [allOrganizations, isPending, activeOrganization])


    console.log("All organizations:", allOrganizations);
    console.log("Active organization:", activeOrganization);

  return (
    <OrganizationContext.Provider
    value={{organization,
        activeOrganization: activeOrganization ?? null,
        allOrganizations: allOrganizations ?? [], setOrganization,error, setError, isLoading: isLoading || isPending, setIsLoading}}
    >
        {children}
    </OrganizationContext.Provider>
  )
}


export const useOrganization = () => {

        const context = useContext(OrganizationContext)

        if(!context){
        throw new Error("useOrganization must be used within BugProvider")}

        return context
    
}