'use client'

import React, { createContext, useContext } from "react"
import { authClient } from "@/lib/auth-client"
import { useRouter } from "next/navigation"

type AuthContext = {
    user: typeof authClient.$Infer.Session.user | null
    session: typeof authClient.$Infer.Session.session | null
    isLoading:  boolean;
    isAuthenticated: boolean;
    signOut: () => void
}


const AuthContext = createContext<AuthContext | null>(null)

export const AuthProvider = ({
    children
}: {
    children: React.ReactNode
}) => {

    const {data: session, isPending} =  authClient.useSession()
    const router = useRouter()

    const user = session?.user ?? null

    const signOut = async () => {
        await authClient.signOut()
        router.replace("/auth/login")
    }


    return <AuthContext.Provider
    value={{user, session: session?.session ?? null, isLoading: isPending, 
        isAuthenticated: !!user, signOut

    }}
    >
        {children}
    </AuthContext.Provider>
}


export const useAuth = () => {
    const context = useContext(AuthContext)

    if(!context){
        throw new Error("useAuth must be used within AuthProvider")
    }

    return context


}