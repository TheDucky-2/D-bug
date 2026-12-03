'use client'

import "../Dashboard.css";
import "../../../components/EmptyState/EmptyState.css"
import { useTeam } from "@/context/TeamContext";
import { useOrganization } from "@/context/OrganizationContext";
import { useEffect, useMemo, useState } from "react";
import EmptyState from "@/components/EmptyState/EmptyState";
import { AlertTriangle, Bug, Building2, CalendarClock, CheckCircle, Clock, Home, MoveRight, Plus, UserRound, Users, UsersRound } from "lucide-react";
import CreateTeamForm from "@/components/Team/CreateTeamForm";
import {Card,CardContent, CardDescription, CardTitle } from "@/components/ui/card";
import { LucideIcon } from "lucide-react/types";
import { BreadCrumbLinks } from "@/components/BreadCrumbLinks/BreadCrumbLinks";

export type TeamStat = {
  id: string
  title: string
  description: string
  value: number
  icon: LucideIcon

}

export const MembersPageBreadCrumbLinks = [
  {
  id: 1,
  title: "Organization",
  href:"/organization"
},
  {
  id: 2,
  title: "Members",
  href:"/members"
},
]



const Members = () => {


  const {fetchAllTeams, teams, setTeams} = useTeam()
  const {activeOrganization} = useOrganization()

  useEffect(() => {

    if(!activeOrganization?.id) return;

    async function getTeams(){
      try{
        const teamList = await fetchAllTeams(activeOrganization?.id)
        setTeams(teamList)
      }catch(error){
        console.error(error)
      }
    }

    getTeams();


  }, [activeOrganization?.id])



  const teamStats = useMemo(() => {
    const totalTeams = teams?.length ?? 0;

    const totalMembers = teams?.reduce(
        (total, team) => total + (team.members?.length ?? 0),
        0
    ) ?? 0;

    const totalOpenBugs = 0;
    const totalInProgressBugs = 0;
    const totalResolvedBugs = 0;
    const totalCriticalBugs = 0;
    const totalOverdueBugs = 0;

    return [
        {
            id: 1,
            title: "Total Teams",
            value: totalTeams,
            description: "Teams in your organization",
            icon: Users,
        },
        { id: 2,
            title: "Total Members",
            value: totalMembers,
            description: "Members across all teams",
            icon: UserRound,
        },
        {
            id: 3,
            title: "Open Bugs",
            value: totalOpenBugs,
            description: "Bugs waiting to be addressed",
            icon: Bug,
        },
        {   
          id: 4,
            title: "In Progress",
            value: totalInProgressBugs,
            description: "Bugs currently being worked on",
            icon: Clock,
        },
        { id: 5,
            title: "Resolved Bugs",
            value: totalResolvedBugs,
            description: "Bugs successfully resolved",
            icon: CheckCircle,
        },
        { id: 6,
            title: "Critical Bugs",
            value: totalCriticalBugs,
            description: "High-priority bugs across teams",
            icon: AlertTriangle,
        },
        {   id: 7,
            title: "Overdue Bugs",
            value: totalOverdueBugs,
            description: "Bugs that have passed their due date",
            icon: CalendarClock
        },
        {   id: 8,
            title: "Average Team Size",
            value: totalTeams
                ? (totalMembers / totalTeams).toFixed(1)
                : 0,
            description: "Average members per team",
            icon: UsersRound
        },
    ];
}, [teams]);
  
  if(!teams){
      return <EmptyState
      title="It's just you and the bugs."
      actionLabel="Create Team"
      actionURL="/dashboard/teams/new"
      description="Create a team to bring some backup."
      icon={Building2}
      action={
          <CreateTeamForm
          formTrigger={          <button
            className="empty-state-button"
            >
              <Plus size={18}/>
              Create Team
            </button>}
          />
          }

          />
    }
    
  return (
      <main className=" text-gray-400 gap-(--space-8)">
        <div className="w-full">

        {/* Page title */}
        <section className="mb-8 flex flex-col justify-between gap-4 pb-7 sm:flex-row sm:items-center">
          <div>
              <BreadCrumbLinks
              breadCrumbLinkList={MembersPageBreadCrumbLinks}
              />
            <h1 className="text-3xl font-semibold tracking-tight">
              Members
            </h1>
            <p className="mt-1 text-md text-gray-500">
              Manage your teams, projects and team activity.
            </p>
          </div>

          <button className="dashboard-primary-btn">
            <Plus size={16} />
            Create Team
          </button>
        </section>

         {/** CARDS */}
          <section className='dashboard-kpi-card-container'>
            {
              teamStats.map((stat) => {
                
                const StatIcon = stat.icon;

                return(
                <Card  key={stat.id} className='kpi-card'>
                  <CardTitle className="flex w-full justify-between items-center">
                    <h2 className="text-lg">{stat.title}</h2>
                    <StatIcon color="white" size={16}/>
                    
                  </CardTitle>
                  <CardContent className="text-4xl  w-full items-start p-0">
                    {stat.value}
                  </CardContent>
                  <CardDescription>
                    {stat.description}
                  </CardDescription>

                </Card>)}
                
              )
            }
          </section>
        
      </div>
    </main>
  )
}

export default Members