import { auth } from "./auth";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

export async function getCurrentUser(){

    const session = await auth.api.getSession({
         headers: await headers() 

    })

    return session;
}


export async function requireAuth(){
    const session = await getCurrentUser()

    if(!session){
        redirect("/auth/login")
    }

    return session;
}

export async function requireGuestAccess() {
  const session = await getCurrentUser();

  if (session) {
    redirect("/organization");
  }
}