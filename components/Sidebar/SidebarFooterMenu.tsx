import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { CreditCard, LogOut, User, UsersRound } from "lucide-react"
import { authClient } from "@/lib/auth-client"
import { useAuth } from "@/context/AuthContext"


function SidebarFooterMenu({openTrigger}){


const {signOut} = useAuth()

return (
  <DropdownMenu>
    <DropdownMenuTrigger className={`w-full`} render={openTrigger}/>
    <DropdownMenuContent 
    
    className={`dropdown-menu`}>
      <DropdownMenuGroup>

        <DropdownMenuLabel>My Account</DropdownMenuLabel>

        <DropdownMenuItem>
          <User color="white" />Profile
        </DropdownMenuItem>
        <DropdownMenuItem>
          <CreditCard color="white" /> Billing
        </DropdownMenuItem>
      </DropdownMenuGroup>
      <DropdownMenuSeparator />
      <DropdownMenuGroup>

        <DropdownMenuItem>
          <UsersRound color="white" />
          Team
        </DropdownMenuItem>

        <DropdownMenuItem 
        variant="destructive"
        onClick={signOut}
        >
          <LogOut />
          Logout
        </DropdownMenuItem>

      </DropdownMenuGroup>
    </DropdownMenuContent>
</DropdownMenu>
)
}

export default SidebarFooterMenu