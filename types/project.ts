import { Prisma } from "@/lib/generated/prisma/client"

export type Project = Prisma.ProjectGetPayload<{
  include: {
    bugs: true,
  }
}>

  export type ProjectStatus = 
    | "active"
    | "inactive"


  export type createProjectInput = Pick<Project, "name" | "description" | "type">

