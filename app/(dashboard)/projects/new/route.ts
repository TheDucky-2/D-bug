import { NextRequest, NextResponse } from "next/server";
import {prisma} from "../../../../lib/prisma"

export async function POST(request: NextRequest){

    try{
    const formData = await request.formData()

    console.log("Received data", formData)

    if(!formData){
        return NextResponse.json({  
            error: "FormData is missing"
        }, {status: 404})
    }

    const newProjectData = formData

    const newProject = await prisma.project.create({
        data: {
            name: String(newProjectData.name),
            description: String(newProjectData.description),
            type:newProjectData.type,
            organization: {
                connect: {
                    id: newProjectData.organizationId
                }
            },
            
        },
        include: {
            organization: true
        }
    })

    if(!newProject){
        return NextResponse.json({
            success: false,
            error: "Project creation failed"
        }, {status: 500}) 
    }

    return NextResponse.json({
        success: true,
        projectId: newProject.id,
        data: newProject
    }, {status: 201})

}catch(error){
    console.log("Error while registering your project", error)

    return NextResponse.json({
       
    success: false,
    message: "Failed to create project. Please try again.",
    error: error
  

    }, {status:500 })
}


}