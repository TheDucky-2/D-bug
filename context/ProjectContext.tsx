'use client'

import { authClient } from "@/lib/auth-client"
import { Organization } from "@/types/organization"
import { Project } from "@/types/project"
import { Team, CreateTeam } from "@/types/team"
import React, { createContext, SetStateAction, useContext } from "react"
import { useState } from "react"
import {toast} from "sonner"

type ProjectContextType = {
    projects: Project[]
    setProjects:React.Dispatch<SetStateAction<Project[]>>
    isLoading: boolean
    setIsLoading: React.Dispatch<SetStateAction<boolean>>
    error: string
    setError: React.Dispatch<SetStateAction<string>>
    createProject: (teamData: CreateTeam) => Project
    fetchAllProjects: () => Project[]
}

const ProjectContext = createContext<ProjectContextType | null>(null)

export const ProjectProvider = ({
    children
}: {children: React.ReactNode}) => {

    const [projects, setProjects] = useState<Project[]>([])

    const [isLoading, setIsLoading]= useState<boolean>(false)
    const [error, setError] = useState<string>("")

    /** CREATE A NEW PROJECT */
    const createProject = async (teamData: CreateTeam) => {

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

        /** FETCH ALL PROJECTS */
    const fetchAllProjects = async () => {

        const response = await fetch("/api/projects", {
            method: "GET"

        })

        if(!response.ok){
            throw new Error("Failed to fetch projects")
        }

        return response.json()

    }
  return (
    <ProjectContext.Provider
    value={{projects, setProjects, 
        fetchAllProjects,
        createProject,
        error, setError, isLoading: isLoading , setIsLoading}}
    >
        {children}
    </ProjectContext.Provider>
  )
}


export const useProjects = () => {

        const context = useContext(ProjectContext)

        if(!context){
        throw new Error("useProjects must be used within ProjectProvider")}

        return context
    
}