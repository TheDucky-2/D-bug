import FeatureCard from "@/components/FeatureCard/FeatureCard"
import Navbar from "@/components/Navbar/Navbar"
import { Separator } from "@/components/ui/separator"
import { 
     Brain, Folders, Infinity, Lightbulb, Lock, Pin, Route, ScanSearch,
     ShieldUser, Sparkles, Tags, Workflow, MessageSquareText, Paperclip, 
     BellRing, RotateCcwClock,
     Users,
     Handshake,
     ChartLine,
     ClipboardClock,
     ClipboardList,
     Eye} 
     from "lucide-react"
import Footer from "@/components/Footer/Footer"
import { LucideIcon } from "lucide-react";

export interface FeatureProps{
    feature: Feature;
}

export interface Feature{
    id: number;
    title: string;
    icon: LucideIcon;
    context: Context[]
}

export interface Context{
           
    subtitleIcon: LucideIcon;
    subtitle: string;
    subtitleHeader: string;
    subtitleDescription: string;

}


export const FeatureList: Array <Feature> = [
    {   id: 1,
        title: "Understand",
        icon: Brain ,
        context:[
            {
                subtitleIcon: Lightbulb,
                subtitle: "Rich Bug Context",
                subtitleHeader: "Everything about a bug, in one place.",
                subtitleDescription: "Capture the symptoms, impact, priority, severity, attachments, discussions, and history without losing the context that matters."
            },
            {
                subtitleIcon: ClipboardList,
                subtitle: "Structured Bug Reports",
                subtitleHeader: "Turn vague reports into actionable issues.",
                subtitleDescription: "Keep every bug clear, consistent, and easy for your team to understand."
            },
            {
                subtitleIcon: Tags,
                subtitle: "Labels & Priorities",
                subtitleHeader: "Make important bugs impossible to miss.",
                subtitleDescription: "Organize issues with flexible labels, severity levels and priorities built for fast triage."
            },
            
        ]

    },

    {   id: 2,
        title: "Control",
        icon: ShieldUser,
        context:[
            {
                subtitleIcon: Lock,
                subtitle: "RBAC & Permissions",
                subtitleHeader: "The right access for the right people.",
                subtitleDescription: "Control what members can see and do with role-based access and custom permissions."
            },
            {
                subtitleIcon: Folders,
                subtitle: "Multi-Project Workspaces",
                subtitleHeader: "One workspace. Many projects.",
                subtitleDescription: "Keep bugs organized across products, teams, repositories or services."
            },
            {
                subtitleIcon: Infinity,
                subtitle: "Unlimited Members",
                subtitleHeader: "Bring everyone into the loop.",
                subtitleDescription: "Give engineering, QA, product and support teams one shared place to collaborate."
            },
            
        ]

    },
    {   id: 3,
        title: "Triage",
        icon: Route,
        context:[
            {
                subtitleIcon: Sparkles,
                subtitle: "Advanced Triage",
                subtitleHeader: "Know what needs attention next.",
                subtitleDescription: "Quickly prioritize, assign, categorize and move bugs through your team's workflow."
            },
            {
                subtitleIcon: ScanSearch,
                subtitle: "Advanced Search",
                subtitleHeader: "Find the bug you're looking for.",
                subtitleDescription: "Search and filter across projects, status, priority, severity, labels, assignees and more."
            },
            {
                subtitleIcon: Workflow,
                subtitle: "Custom Workflows",
                subtitleHeader: "Make the workflow fit your team.",
                subtitleDescription: "Define statuses and stages that match the way your team investigates and resolves bugs."
            },
            {
                subtitleIcon: Pin,
                subtitle: "Saved Views",
                subtitleHeader: "Keep your most important bugs one click away.",
                subtitleDescription: "Create focused views for critical issues, assigned bugs, verification queues and anything else your team tracks regularly."
            },
            
        ]

    },
    {   id: 4,
        title: "Collaborate",
        icon: Handshake,
        context:[
            {
                subtitleIcon: MessageSquareText ,
                subtitle: "Comments & Mentions",
                subtitleHeader: "Discuss bugs where the context lives.",
                subtitleDescription: "Share findings, ask questions, and bring teammates into the conversation with mentions."
            },
            {
                subtitleIcon: Users,
                subtitle: "Team Activity",
                subtitleHeader: "Know what's changing across your workspace.",
                subtitleDescription: "Get a clear view of assignments, updates, status changes and team activity."
            },
            {
                subtitleIcon: BellRing,
                subtitle: "Smart Notifications",
                subtitleHeader: "Stay informed without the noise.",
                subtitleDescription: "Get notified about the changes that actually need your attention."
            },
            {
                subtitleIcon: Paperclip,
                subtitle: "File Attachments",
                subtitleHeader: "Bring the evidence with the bug.",
                subtitleDescription: "Attach screenshots, logs, recordings and supporting files directly to a bug."
            },
            
        ]

    },
    {   id: 5,
        title: "Visibility",
        icon: Eye,
        context:[
            {
                subtitleIcon: ChartLine  ,
                subtitle: "Analytics & Insights",
                subtitleHeader: "See the bigger picture.",
                subtitleDescription: "Understand bug volume, severity, priorities, trends and team activity across your workspace."
            },
            {
                subtitleIcon: RotateCcwClock,
                subtitle: "Activity History",
                subtitleHeader: "Nothing gets lost.",
                subtitleDescription: "Follow the complete timeline of a bug and see exactly how it evolved."
            },
            {
                subtitleIcon: ClipboardClock,
                subtitle: "Audit Logs",
                subtitleHeader: "Know what happened and when.",
                subtitleDescription: "Keep a reliable record of important workspace and bug-related actions."
            }            
        ]

    }
]


const Features = () => {

  return (
    <>  
        <div>
            <Navbar/>
        </div>
        <section 
        
        className='flex items-center  flex-col md:py-20 lg:py-20 py-10 px-4 w-full'>
            <div className="flex flex-col gap-4  px-1  items-center  w-full mb-8 ">
                <h1 className='page-title '>
                    The bug workspace your team will actually want to use.
                </h1>

                <p className="font-bold text-xl text-center dark:text-zinc-400 text-zinc-500  ">
                    Understand → Triage → Collaborate → Resolve
                </p>

                <p 
                className='page-important-paragraph lg:text-3xl max-w-4xl  rounded-sm my-4'>


                    "Your team shouldn't need a heavyweight project management suite to manage bugs well."
                </p>
            </div>
            

            <div className="flex flex-col gap-4  px-1 items-center w-full my-4 ">
                {
                    FeatureList.map((feature) => {
                        return <FeatureCard key={feature.id} feature={feature}/>
                    })
                }
    
            </div>

        </section>
  
    </>
  )
}

export default Features