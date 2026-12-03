
import "./KPICard.css"
import type { LucideIcon } from "lucide-react";

export interface KPI{
    id: number;
    title: string;
    value: number | string;
    description?: string;
    icon: LucideIcon;
    iconColor?: string;
}

export type KPICardProps = {
    kpi: KPI
}

const KPICard = ({kpi}: KPICardProps): React.ReactNode => {
  return (
    <div  className="dashboard-kpi-card">

      <header className="flex justify-between items-start">
        <h2 className="kpi-card-title">
          {kpi.title}
        </h2>

        <kpi.icon  size={18} className={kpi?.iconColor ? kpi.iconColor : "text-(--text-tertiary)"}/>
      </header>

      <main>
        <h3 className="kpi-card-data">
          {kpi.value}
        </h3>
      </main>

      <footer>
        <p className="kpi-card-description">
          {kpi.description}
        </p>
      </footer>
    </div>
  )
}

export default KPICard