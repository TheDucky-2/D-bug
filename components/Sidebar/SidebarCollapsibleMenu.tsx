import React from 'react'
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"
import { UsersRoundCollaboration, ChevronsUpDown,  } from 'lucide-react'
import Link from 'next/link'
import { SetStateAction } from 'react'
import { sidebarItemProps, SidebarLinkItem } from './sidebarData'


type SidebarCollapsibleMenuProps = {
    openMenu: string | null
    setOpenMenu: React.Dispatch<SetStateAction<string | null>>
    sidebarLinkItem: SidebarLinkItem
} 

const SidebarCollapsibleMenu = ({openMenu, setOpenMenu,sidebarLinkItem}: SidebarCollapsibleMenuProps) => {

    const SidebarLinkIcon = sidebarLinkItem.icon
  return (
        <Collapsible        
        open={openMenu === sidebarLinkItem.sidebarLinkTitle} 
        onOpenChange={(open) => {
          setOpenMenu(open ? sidebarLinkItem.sidebarLinkTitle : null)

        }}>
        <div className="sidebar-collapsible-menu-container">

            <CollapsibleTrigger className={`collapsible-menu-trigger`}>
                <div className="flex gap-2 justify-end items-end">
                    <SidebarLinkIcon size={20}/>
                    <h3>
                    {sidebarLinkItem.sidebarLinkTitle.toUpperCase()}
                    </h3>
                </div>
                
                <ChevronsUpDown size={17}/>
            </CollapsibleTrigger>
          
          <CollapsibleContent>
            <ul className="sidebar-links">
            {sidebarLinkItem.sidebarLinkItemsList.map((item, index) => {
              return (
                 <Link 
                href={item.link}
                key={item.link}
                className="sidebar-item"
                >
                  <item.icon color="white" size={16}/>
                  {item.title}
                </Link>
              )
            })}
            </ul>
          </CollapsibleContent>

        </div>
        </Collapsible>
  )
}

export default SidebarCollapsibleMenu