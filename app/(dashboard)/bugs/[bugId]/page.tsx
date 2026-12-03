import React, {  Suspense } from 'react'
import { LoaderCircle, Bug as BugIcon,UserRound, Flag,CircleDot,
     Code, Image as ImageIcon, AlertTriangle, AlertCircle, 
     CircleCheck, OctagonAlert, Ellipsis, Activity,
     Download} from 'lucide-react';
import "../../../../components/Bugs/Bugs.css"
import { prisma } from '@/lib/prisma';
import Image from 'next/image';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import { Separator } from '@/components/ui/separator';
import type { LucideIcon } from 'lucide-react';
import { Input } from '@/components/ui/input';
import BugActivity from '@/components/Bugs/BugActivity';



type BugProps = {
    params: Promise<{bugId: string}>
}

type BugLabel = {
    id: string
    title: string
    icon: LucideIcon
    content: string
}

const BugDetails = async ({params}: BugProps) => {

   const {bugId} = await params;

   const bug = await prisma.bug.findUnique({
    where:{
        id: bugId
    },
    include: {
        comments:{
            orderBy: {
                createdAt: "desc"
            }
        }
    }
   })

   console.log("Bug Comments",bug?.comments)

const bugLabels: BugLabel[] = [
  {
    id: "assignee",
    title: "Assignee",
    icon: UserRound,
    content: "Unassigned",
  },
  {
    id: "priority",
    title: "Priority",
    icon: Flag,
    content: `${String(bug?.priority)}-${String(bug?.severity)}`,
  },
  {
    id: "status",
    title: "Status",
    icon: CircleDot,
    content: "Open",
  },
];



  return (

    <div 
    className='bug-detail-card'>
    
    <header className='flex flex-col gap-(--space-3) justify-between w-full items-start'>
        <div className='flex flex-col gap-(--space-2) w-full'>
            <div className='flex items-center justify-between'>
                <div className='flex items-center gap-(--space-3)'>
                    <h4 
                className={
                    `${bug?.severity === "HIGH" ? "high-severity" : 
                        bug?.severity === "CRITICAL" ? "high-severity" :
                        bug?.severity === "LOW" ? "low-severity" :
                        bug?.severity === "MEDIUM" ? "medium-severity" :""
                    }  `}
                >
                    {bug?.severity === "HIGH" ?
                    <AlertTriangle size={20}/>
                    :bug?.severity === "CRITICAL" ?
                    <OctagonAlert/>:
                    bug?.severity === "LOW" ?
                    <CircleCheck/>:
                    bug?.severity === "MEDIUM" ?
                    <AlertCircle/>: ""

                }
                    {bug?.severity}
                    </h4>
                    <p className='bug-id'>BUG-{bug?.id.slice(0,5)}</p>
                </div>
                
                <Tooltip>
                    <TooltipTrigger>
                        <Ellipsis className='text-zinc-900'/>
                    </TooltipTrigger>
                    <TooltipContent>
                        More
                    </TooltipContent>
                </Tooltip>
            </div>
            <h2 className='bug-title'>{bug?.title}</h2>
        </div>
        <div className='flex gap-(--space-3) items-center'>
             <h4 
            className={
                `${bug?.severity === "HIGH" ? "high-severity" : 
                    bug?.severity === "CRITICAL" ? "high-severity" :
                    bug?.severity === "LOW" ? "low-severity" :
                    bug?.severity === "MEDIUM" ? "medium-severity" :""
                }  `}
            >
                {bug?.severity === "HIGH" ?
                <AlertTriangle size={20}/>
                :bug?.severity === "CRITICAL" ?
                <OctagonAlert/>:
                bug?.severity === "LOW" ?
                <CircleCheck/>:
                bug?.severity === "MEDIUM" ?
                <AlertCircle/>: ""

            }
                {bug?.priority}
            </h4>
            .
            <p className='bug-reporter'>Reported by {bug?.assignee ?? "Sarah"}</p>
            
        </div>
    </header>
    <Separator orientation='horizontal' className={`bg-zinc-600/40`}/>
    
    <div className='flex gap-(--space-6)'>
        {bugLabels.map((label) => {
            const Icon = label.icon;

            return <div key={label.id} className='bug-label'>
                <h4 className='label-title'><Icon size={18}/>{label.title}</h4>
                <p className='self-center label-content'>{label.content}</p>
                
            </div>
        })}
    </div>

   <Separator orientation='horizontal' className={`bg-zinc-600/40`}/>
    <div className='flex justify-between flex-col items-start'>
      <h4 className="mb-2 not-first-of-type: gap: var(--space-1); items-center gap-2 flex text-md font-medium text-gray-800">
         <Code size={20}/>Description 
      </h4>
        <p className='bug-description'>{bug?.description}</p>
    </div>

    <div>


    </div>
    <Separator orientation='horizontal' className={`bg-zinc-600/40`}/>
    
    <div className='w-full flex flex-col  items-start'>
    <h4 className="mb-2 items-center gap-2 flex text-md font-medium text-gray-800">
         <ImageIcon size={20}/>Screenshot 
      </h4>
      <div className='flex flex-col gap-(--space-3) '>

    {bug?.screenshot ?    <Image 
        src={bug?.screenshot?.screenshotURL ?? null}
        alt="bug-screenshot"
        height={300}
        width={300}
        loading='eager'
        className='bug-screenshot'
        />
    :
    <p className='text-zinc-600 text-sm'>No screenshot available</p>
  
}
    {bug?.screenshot && <div className='attachment-download-container'>

        <p className='flex gap-2 items-center justify-center'>
            <ImageIcon size={20}/>
            {bug?.screenshot.screenshotName}
        </p>

        <Tooltip>
            <TooltipTrigger
            render={        <button>
            <Download/>
        </button>}/>
            <TooltipContent>
                Download
            </TooltipContent>
        </Tooltip>
    </div>}
    </div>
 </div>  
    <Separator orientation='horizontal' className={`bg-zinc-600/40`}/>

  {/* Card Body */}

    <div className="flex flex-col items-start">
      <h4 className="mb-2 items-center gap-2 flex text-md font-medium text-gray-800">
         <Code size={20}/>Stack Trace 
      </h4>


      <pre className="max-h-96 max-w-3xl overflow-auto rounded-lg border border-gray-800 bg-gray-950 p-4 font-mono text-xs leading-5 text-gray-200 whitespace-pre">
        {bug?.stackTrace || "No stack trace available"}
      </pre>
    </div>
  

      <Separator orientation='horizontal' className={`bg-zinc-600/40`}/>

    <BugActivity
    bugId={bugId}
    comments={bug?.comments}
    />
</div>

  
  )
}


export const Bug = ({params} : BugProps) => {
    return <Suspense 
    fallback={
    <div className='flex font-bold items-center gap-1'>
        Fetching 
        <span className='text-red-600'>Bug</span>Details<LoaderCircle size={24} color='teal' className={'animate-spin'}/>
    </div>}>

        <BugDetails params={params}/>
        
    </Suspense>
}

export default Bug