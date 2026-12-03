"use client";

import { useBugs } from "@/context/BugContext";
import EmptyState from "../EmptyState/EmptyState";
import "../EmptyState/EmptyState.css"
import { BugOff, Plus } from "lucide-react";
import CreateBugForm from "./CreateBugForm";

export default function BugsContent() {
  const { bugs } = useBugs();

  if(bugs.length === 0){
      return  <EmptyState
        title="Looks like nobody's started a club yet."
        actionLabel="Create organization"
        actionURL="/dashboard/organization/new"
        description="Set up a workspace for your team to track bugs, manage issues, and ship better software together."
        icon={BugOff}
        action={
          <CreateBugForm
          formTrigger={
           <button
            className="empty-state-button"
            >
              <Plus size={18}/>
              Create Bug
            </button>
          }
          />
        }
        />
     }

  return (
    <div>
      <h1>Bugs</h1>

      {bugs.map((bug) => (
        <div key={bug.id}>{bug.title}</div>
      ))}
    </div>
  );
}