import { NextRequest, NextResponse } from "next/server";
import {prisma} from "../../../lib/prisma"
import { BugPriority, BugSeverity } from "@/lib/generated/prisma/enums";

export async function GET(request: NextRequest){

    try{
    
    const bugs = await prisma.bug.findMany()

    if(!bugs){
        return NextResponse.json({
            error: "Bugs not found"
        }, {status: 404})
    }

    return NextResponse.json({
        success: true,
        data: bugs
    }, {status: 201})

}catch(error){

    return NextResponse.json({
       
    success: false,
    message: "Error getting bugs",
    error: error
  

    }, {status:500 })
}
}


export async function POST(request: NextRequest){

    try{
    const formData = await request.formData()
    if(!formData){
        return NextResponse.json({  
            error: "FormData is missing"
        }, {status: 404})
    }

    console.log("Received data", formData)


    const newBugData = Object.fromEntries(formData.entries())


    

    const newBug = await prisma.bug.create({
        data: {
            title: String(newBugData.title),
            description: String(newBugData.description),
            stackTrace: String(newBugData.stackTrace),
            environment: String(newBugData.environment),
            ...(typeof newBugData.screenshot === "string" && newBugData.screenshot && {
                screenshot: JSON.parse(String(newBugData.screenshot))
            }),
            pageURL: String(newBugData.pageURL),
            priority: newBugData.priority as BugPriority,
            severity: newBugData.severity as BugSeverity,
            project: {
                connect: {
                    id: String(newBugData.projectId)
                }
            }
            
        },
        include: {
            project: true
        }
    })

    if(!newBug){
        return NextResponse.json({
            success: false,
            error: "Project creation failed"
        }, {status: 500}) 
    }

    return NextResponse.json({
        success: true,
        bugId: newBug.id,
        data: newBug
    }, {status: 201})

}catch(error){
    console.log("Error while registering your bug", error)

    return NextResponse.json({
       
    success: false,
    message: "Failed to create bug. Please try again.",
    error: error
  

    }, {status:500 })
}


}