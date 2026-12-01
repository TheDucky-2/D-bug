'use client'

import "./Projects.css"

import React from 'react'
import type { Project } from "./CreateProjectForm"
import { useRouter } from "next/navigation"

type ProjectCardProps = {
    project: Project
}

const ProjectCard = ({project}: ProjectCardProps) => {

    const router = useRouter()

  return (
    <div 
    id="project-card"
    className="project-card"
    onClick={() => {
        router.push(`/projects/${project.id}`)
    }}
    >
       <h2>{project.name}</h2>
       <p>{project.description}</p>

       <p>{project.type}</p>
    </div>
  )
}

export default ProjectCard