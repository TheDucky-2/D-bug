
import React from "react";
import {Member }from "./member";
import { Project } from "./project";
import SubscriptionPlan from "./subscription";
import type { Prisma } from "@/lib/generated/prisma/client";
import type { User}  from "./user";


export interface OrganizationLogo {
    url: string;
    name: string;
    size: number;
}

export  type Organization  = Prisma.OrganizationGetPayload<{
    include: {
        users: true,
        projects: true,
        teams: true,
        members: true,
        invitations: true
    }
}>

export type CreateOrganization = Pick<Organization, "name" | "logo" | "slug">

export type OrganizationContextType = {

    organization: Organization | null; 
    setOrganization: React.Dispatch<React.SetStateAction<Organization | null>>;

}






