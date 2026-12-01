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

    const newOrgData = Object.fromEntries(formData.entries())

    const newOrg = await prisma.organization.create({
        data: {
            name: String(newOrgData.name),
            ...(typeof newOrgData.logo === "string" && newOrgData.logo && {
                logo: JSON.parse(newOrgData.logo)
            })
        }
    })

    if(!newOrg){
        return NextResponse.json({
            success: false,
            error: "Organization creation failed"
        }, {status: 500}) 
    }

    return NextResponse.json({
        success: true,
        organizationId: newOrg.id,
        data: newOrg
    }, {status: 201})

}catch(error){
    console.log("Error while registering your organization", error)

    return NextResponse.json({
       
    success: false,
    message: "Failed to create organization. Please try again.",
    error: error
  

    }, {status:500 })
}


}