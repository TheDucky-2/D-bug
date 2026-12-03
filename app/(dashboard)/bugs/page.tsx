
import BugsContent from '@/components/Bugs/BugContent'

export type User = {
    id: string
    name: string
    avatar?: string
}

export type Bug = {
    id: string
    title: string
    screenshot?: File
    description: string
    environment: string
    stepsToReproduce:string
    pageURL?: string
    reporter: User
    reportedAt: string
    severity: string
    priority: string
    assignee: User
}

const Bugs =  () => {

  return (
   <BugsContent/>
  )
}

export default Bugs