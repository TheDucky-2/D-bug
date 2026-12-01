import { LucideIcon } from "lucide-react";
import React from "react";

export interface BugSeverityConfig {

label: string;
icon: LucideIcon;
className: string
}

export interface BugStatusConfig {
    label: string
    className: string
}

export type BugProps = {
  bug: Bug;
}

export interface BugCardProps extends BugProps{
    draggedElement?: HTMLElement;
    setDraggedElement?: React.Dispatch<React.SetStateAction<HTMLElement>>

}


export type BugContextType = {

    bug: Bug | null;
    setBug: React.Dispatch<React.SetStateAction<Bug | null>>;
    createBug: (newBug: CreateBug) => Promise<Bug>;
    
}



export type Bug = {
    id: string
    title: string
    screenshot?: BugScreenshot
    description?: string
    environment: string
    stepsToReproduce:string
    pageURL?: string
    stackTrace?: string
    reportedAt: string
    severity: BugSeverity
    priority: BugPriority
    status:BugStatus
}

export type CreateBug = Omit<Bug, "id" | "reportedAt" >

type BugScreenshot = {
    file: File | null
    screenshotName: string
    screenshotSize: number
    screenshotURL: string
}

type BugStatus = "Unassigned" | "In_Progress" | "Under_Review" | "Resolved"  | "Reopened" 
type BugSeverity = "high" | "critical" | "low" | "medium"
type BugPriority = "P1" | "P2" | "P3" | "P4"