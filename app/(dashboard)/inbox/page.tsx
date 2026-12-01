'use client'

import "../Dashboard.css";
import "../../../components/EmptyState/EmptyState.css"

import { useState } from "react";
import EmptyState from "@/components/EmptyState/EmptyState";
import { Building2, Home, MoveRight, Plus, Inbox as InboxIcon } from "lucide-react";
import EmptyOrganization from "@/components/Organization/EmptyOrganization";
import Form from "@/components/CreateForm/CreateForm";

const Inbox = () => {

  const [messages, setMessages] = useState()

  const [teamsFormData, setTeamsFormData] = useState({
    name: "",
    description: ""
  })

  if(!messages){
      return <EmptyState
      title="Inbox is clear."
      description="Nothing has made it into the inbox yet."
      icon={InboxIcon}>
      </EmptyState>
      
      
    }
    
  return (
    <div>
      {messages}
    </div>
  )
}

export default Inbox