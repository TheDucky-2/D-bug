import { NextRequest, NextResponse } from "next/server";
import {prisma} from "../../../lib/prisma"
import { auth } from "@/lib/auth";
import { headers } from "next/headers";

export async function POST(request: NextRequest){

    try{
    const formData = await request.json()

    console.log("Received data", formData)

    if(!formData){
        return NextResponse.json({  
            error: "FormData is missing"
        }, {status: 404})
    }

    const newProject = await prisma.project.create({
        data: {
            name: String(formData.name),
            description: String(formData.description),
            type:formData.type,
            organization: {
                connect: {
                    id: formData.organizationId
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
}}


export async function GET(request: NextRequest){

    try{

       const organization = await auth.api.getFullOrganization({
        headers: await headers()
       })

       if(!organization){
        return NextResponse.json({
            error: "No active organization found"
        }, {status: 404})
       }

       const projects = await prisma.project.findMany({
        where: {
            organizationId: organization.id
        }
       })

       if(!projects){
        return NextResponse.json({
            error: "No projects found"
        }, {status: 404})
       }

       return NextResponse.json({
        projects, }, {status: 200})

    }catch(error){
        console.error(error)
        return NextResponse.json({
            error: "Failed to get projects"
        }, {status: 500})
    }

}


