'use client'

import { Bug } from '@/types/bug'
import React, { SetStateAction, useState } from 'react'
import { createContext, useContext } from 'react'
import type { CreateBug } from '@/types/bug'

 
export type BugContext = {
    bugs: Bug[] 
    setBugs: React.Dispatch<SetStateAction<Bug[]>>
    isLoading: boolean
    setIsLoading: React.Dispatch<SetStateAction<boolean>>
    error: string
    setError: React.Dispatch<SetStateAction<string>>
    fetchAllBugs : () => Promise<Bug[]>
    fetchBug: (bugId: string) => Promise<Bug>
    createBug : (bugData: FormData) => Promise<Bug>
}

const BugContext = createContext<BugContext | null>(null)

export const BugProvider = ({
    children
}: {children: React.ReactNode}) => {

    const [bugs, setBugs] = useState<Bug[]>([])
    const [isLoading, setIsLoading]= useState<boolean>(false)
    const [error, setError] = useState<string>("")

    const fetchAllBugs = async () => {

        const response = await fetch("/api/bugs", {
            method: "GET",
            headers: {
            Accept: "application/json",
                },
        })

          if (!response.ok) {
            throw new Error("Failed to fetch bugs");
        }

        const bugs =await  response.json()

        setBugs(bugs)

    return bugs;
    }  

    const fetchBug = async (bugId: string) => {

        const response = await fetch(`/api/bugs/${bugId}`, {
            method: "GET",
            headers: {
            Accept: "application/json",
                },
        })

          if (!response.ok) {
            throw new Error("Failed to fetch bug");
        }
        const bug = await response.json()

        setBugs(prev => [...prev, bug])

        return bug;
    }

    const createBug = async (bugData: FormData) => {
    

        const response = await fetch("/api/bugs", {
        method: "POST",
        body: bugData
        })

        console.log("Ressponse", response)

        if(!response.ok){
            throw new Error("Could not create the bug")
        }

        const newBug = await response.json()

        return newBug
    }

  return (
    <BugContext.Provider
    value={{bugs, setBugs,createBug, fetchAllBugs, fetchBug,error, setError, isLoading, setIsLoading}}
    >
        {children}
    </BugContext.Provider>
  )
}


export const useBugs = () => {
    const context = useContext(BugContext)

    if(!context){
        throw new Error("useBugs must be used within BugProvider")
    }

    return context;
}