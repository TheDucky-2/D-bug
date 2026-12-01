'use client'

import { authClient } from "@/lib/auth-client"
import { Member } from "@/types/member"
import { Organization } from "@/types/organization"
import { Team, CreateTeam } from "@/types/team"
import React, { createContext, SetStateAction, useContext } from "react"
import { useState } from "react"
import {toast} from "sonner"
import { useOrganization } from "./OrganizationContext"

type MemberContextType = {
    members: Member[] | null
    setMembers:React.Dispatch<SetStateAction<Member[] | null>>
    isLoading: boolean
    setIsLoading: React.Dispatch<SetStateAction<boolean>>
    error: string
    setError: React.Dispatch<SetStateAction<string>>
    fetchAllMembers: (organizationId: string) => Promise<Member[]>
}

const MemberContext = createContext<MemberContextType | null>(null)

export const MemberProvider = ({
    children
}: {children: React.ReactNode}) => {

    const [members, setMembers] = useState([])

    const [isLoading, setIsLoading]= useState<boolean>(false)
    const [error, setError] = useState<string>("")

    async function fetchAllMembers(organizationId: string){

        const { data: allMembers, error } = await authClient.organization.listMembers({
        query: {
            organizationId: organizationId, // An optional organization ID to list members for. If not provided, will default to the user's active organization.
            limit: 100, // The limit of members to return.
        },
        });

        if(!allMembers || error){
            console.error(error)
            throw new Error("Error fetching members")
        }
        return allMembers

    }

   
  return (
    <MemberContext.Provider
    value={{members, setMembers, fetchAllMembers,isLoading, setIsLoading, error, setError}}
    >
        {children}
    </MemberContext.Provider>
  )
}


export const useMember = () => {

        const context = useContext(MemberContext)

        if(!context){
        throw new Error("useMember must be used within MemberProvider")}

        return context
    
}