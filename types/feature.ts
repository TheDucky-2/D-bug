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

