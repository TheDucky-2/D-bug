import type { LucideIcon } from "lucide-react";
import { Separator } from "../ui/separator";
import Image from "next/image";

export interface FeatureProps{
    feature: Feature;
}
export interface Feature{
    id: number;
    title: string;
    icon: LucideIcon;
    context: FeatureContext[]
}

export interface FeatureContext{
           
    subtitleIcon: LucideIcon;
    subtitle: string;
    subtitleHeader: string;
    subtitleDescription: string;

}



const FeatureCard  = ({feature}: FeatureProps) => {

    console.log("Feature", feature)

  return (
    <section >
        <div className="flex flex-col justify-start ">
            <h2 className="feature-main-title items-center justify-center p-6 ">
                <feature.icon  className="main-icon" size={32}/>
                {feature.title}
            </h2>
        </div>
    <div key={feature.id} className="feature-card">

        <div className="">
            {feature.context.map((ctx, index) => {
                return (
                    <div key={index}>
                    <h3 key={ctx.subtitle} className="card-title">
                        <ctx.subtitleIcon 
                        className="description-icon" 
                        />
                        {ctx.subtitle}
                    </h3>
                    
                    <div className="feature-description-container">

                    <figure>
                        <Image 
                        src="https://images.unsplash.com/photo-1785948448073-af10f8938602?q=80&w=1475&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" 
                        alt="feature-image"
                        height={400}
                        width={800}
                        />
    
                    </figure> 

                    <div className="description-container">

                        <h4 className= "feature-description-header" >
                            {ctx.subtitleHeader}
                        </h4>
                    
                        <p className="feature-description">
                            {ctx.subtitleDescription}
                        </p>
                    </div>
                    
                    </div> 

                    <Separator className="separator"/>
                    
                    </div>
                )
            })}
        </div>
        
    </div>
    </section>
  )
}

export default FeatureCard