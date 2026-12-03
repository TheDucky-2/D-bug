import {
  LayoutDashboard,
  Bug,
  FolderKanban,
  Columns4,
  Inbox,
  Users,
  Settings,
  CircleQuestionMark ,
  UsersRound,
  type LucideIcon,
  ClipboardList,
  FolderGit2,
  ShieldCheck,
  CircleUser,
  ChartLine,
  Flag,
  UserRoundGroup,
  UserRoundPlus,
  UsersRoundCollaboration,
  BuildingComplex,
  UserGroup,
  
} from "lucide-react";


export interface sidebarItemProps{

  title: string;
  link: string;
  icon: LucideIcon
}

export const sidebarOrganizationItemsList: sidebarItemProps[] = [

  {
    title: "Overview",
    link: "/organization",
    icon: LayoutDashboard,
  },
    {
    title: "Members",
    link: "/members",
    icon: UserRoundGroup,
  },
  {
    title: "Teams",
    link: "/teams",
    icon: UsersRound,
  },
  {
    title: "Projects",
    link: "/projects",
    icon: FolderKanban ,
  },
  {
    title: "Repositories",
    link: "/repositories",
    icon: FolderGit2 ,
  },
  {
    title: "Inbox",
    link: "/inbox",
    icon: Inbox    ,
  },
]

export const sidebarBugItemsList: sidebarItemProps[] = [

  {
    title: "All Bugs",
    link: "/bugs",
    icon: Bug,
  },

  {
    title: "Bug Board",
    link: "/bugs/bug-board",
    icon: Columns4  ,
  },
  {
    title: "Assign Bugs",
    link: "/bugs/assign",
    icon: UserRoundPlus  ,
  },
]

export const sidebarWorkspaceItemsList: sidebarItemProps[] = [
  {
    title: "Security",
    link: "/security",
    icon: ShieldCheck,
  },
  {
    title: "Support",
    link: "/support",
    icon: CircleUser,
  },

  {
    title: "FAQ",
    link: "/faqs",
    icon: CircleQuestionMark  ,
  },

  {
    title: "Report a Bug",
    link: "/report-bug",
    icon: Flag,
  },
  {
    title: "Settings",
    link: "/settings",
    icon: Settings,
  },
]

export type SidebarLinkItem = {
  id: number
  icon: LucideIcon
  sidebarLinkTitle: string
  sidebarLinkItemsList: sidebarItemProps[]
}

export const SidebarLinkItems: SidebarLinkItem[] = [
  {id:1,
    icon: BuildingComplex,
   sidebarLinkTitle: "organization",
   sidebarLinkItemsList: sidebarOrganizationItemsList,
  },

  {id:2,
    icon: Bug,
   sidebarLinkTitle: "bugs",
   sidebarLinkItemsList: sidebarBugItemsList,
  },

  {id:3,
    icon: UserGroup,
   sidebarLinkTitle: "collaboration",
   sidebarLinkItemsList: sidebarBugItemsList,
  },

  {id:4,
   sidebarLinkTitle: "workspace",
   icon:UsersRoundCollaboration,
   sidebarLinkItemsList: sidebarWorkspaceItemsList,
  },

]