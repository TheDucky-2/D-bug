
import { LucideIcon } from "lucide-react/types";
import "./EmptyState.css"


type EmptyStateProps = {
  title: string;
  description: string;
  icon: LucideIcon
  actionLabel?: string;
  actionURL?: string;
  action?: React.ReactNode
};

export default function EmptyState({
  title,
  description,
  icon: Icon,
  action 
  
}: EmptyStateProps) {

  return (
    <div className="empty-state-container">
      <div className="empty-state-header">
          <Icon className="empty-state-icon"
          size={80}/>

          <h2 className="empty-state-title">{title}</h2>
          <p className="empty-state-description">{description}</p>
      </div>

      {action && (
        <div>
          {action}
        </div>
      )}
    </div>
  );
}
