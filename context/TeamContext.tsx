'use client'

import { authClient } from "@/lib/auth-client"
import { Organization } from "@/types/organization"
import { Team, CreateTeam } from "@/types/team"
import React, { createContext, SetStateAction, useContext } from "react"
import { useState } from "react"
import {toast} from "sonner"

type TeamContextType = {
    teams: Team[]
    setTeams:React.Dispatch<SetStateAction<Team[]>>
    isLoading: boolean
    setIsLoading: React.Dispatch<SetStateAction<boolean>>
    error: string
    setError: React.Dispatch<SetStateAction<string>>
    createTeam: (teamData: CreateTeam) => Team
    fetchAllTeams: (organizationId: string) => Team[]
}

const TeamContext = createContext<TeamContextType | null>(null)

export const TeamProvider = ({
    children
}: {children: React.ReactNode}) => {

    const [teams, setTeams] = useState<Team[]>([])

    const [isLoading, setIsLoading]= useState<boolean>(false)
    const [error, setError] = useState<string>("")

    /** CREATE A NEW TEAM */
    const createTeam = async (teamData: CreateTeam) => {

        if(!teamData){
            throw new Error("Team Data is missing")
        }

        const {data: newTeam, error} = await authClient.organization.createTeam({
            name: teamData.name,
            organizationId: teamData.organizationId
        })

        if(!newTeam || error){
            console.error(error)
            throw new Error("Error creating a team")
        }

        toast.success("Team Created Successfully!")
        return newTeam

    }

        /** CREATE A NEW TEAM */
    const fetchAllTeams = async (organizationId:string) => {

        if(!organizationId){
            throw new Error("Organization ID is missing")
        }

        const {data: teamList, error} = await authClient.organization.listTeams({
            query: {
                organizationId: organizationId
            }
        })

        if(error){
            toast.error(error?.message)
            throw new Error("Could not fetch the teams")
        }

        return teamList

    }
  return (
    <TeamContext.Provider
    value={{teams, setTeams, 
        fetchAllTeams,
        createTeam,
        error, setError, isLoading: isLoading , setIsLoading}}
    >
        {children}
    </TeamContext.Provider>
  )
}


export const useTeam = () => {

        const context = useContext(TeamContext)

        if(!context){
        throw new Error("useOrganization must be used within BugProvider")}

        return context
    
}