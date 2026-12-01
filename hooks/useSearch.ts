'use client'

import { KeyboardEvent, useState } from "react"
import { useEffect } from "react"


export const useSearch = () => {

    const [isSearching, setIsSearching] = useState(false)
    const [searchQuery, setSearchQuery] = useState("")

    const openSearch = () => {
        setIsSearching(true)
    }

    const searchData = (e: React.ChangeEvent<HTMLInputElement>) => {

        setSearchQuery(e.target.value)
        
    }


    const closeSearch = () => {
        setIsSearching(false)
        setSearchQuery("")
    }

    useEffect(()=> 
        
        {
        const handleSearchExitEvent = (e : globalThis.KeyboardEvent) => {
        if(e.key === "Escape"){
            closeSearch()
        }}
        
        document.addEventListener("keydown", handleSearchExitEvent)

        return () => {
            document.removeEventListener("keydown", handleSearchExitEvent)
        }
       
    }
        ,[isSearching])

    useEffect(()=> 
        
        {
        const timer = setTimeout(() => {
            if(searchQuery.trim().length > 0){
                console.log(`Setting search for ${searchQuery}`)
            }
        }, 500)
        
        return ()  => clearTimeout(timer)
    }
        ,[searchQuery])

    return {
        isSearching,
        setIsSearching,
        searchQuery,
        searchData,
        setSearchQuery,
        openSearch,
        closeSearch,
    }


}