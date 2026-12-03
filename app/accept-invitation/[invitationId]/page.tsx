

import { authClient } from "@/lib/auth-client"
import {Button} from "../../../components/ui/button"

export  default async  function AcceptInvitation({
    params 
}: {
    params: Promise<{invitationId: string}> }
){


    const invitation = await params;
    const invitationId = invitation.invitationId;

    console.log("INVITE ID", invitationId)

    return <div className="bg-black text-white">
       <h1>{invitationId}</h1> 
    </div>
}