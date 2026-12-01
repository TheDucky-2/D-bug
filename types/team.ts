import type {Organization} from "./organization";
import type {Member} from "./member";
import type { Project } from "./project";
import type { Prisma } from "@/lib/generated/prisma/client";

export type Team = Prisma.TeamGetPayload<{
    include: {
        members: true,
        projects: true,
        organization: true
    }
}>

export type CreateTeam = Pick<Team, "name" | "description" | "organizationId">

export type TeamContextType = {
    team: Team | null;
    setTeam: React.Dispatch<React.SetStateAction<Team | null>>;
    createTeam: (team:CreateTeam) => Promise<Team>;
    fetchAllTeams: () => Promise<Team[]>
}

