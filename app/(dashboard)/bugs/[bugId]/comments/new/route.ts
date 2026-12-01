import { NextRequest, NextResponse } from "next/server";
import {prisma} from "../../../../../../lib/prisma"

export async function POST(request: NextRequest,
    {params}: {
        params: Promise<{bugId: string}>
    }
)
{
    try{
    const {bugId} = await params;

    if(!bugId){
        return NextResponse.json({
            error: "Bug ID is missing",
        }, {status: 400})
    }
    console.log("Received bug id", bugId)

    const formData = await request.json()

    console.log("Received data", formData)

    if(!formData){
        return NextResponse.json({  
            error: "FormData is missing"
        }, {status: 404})
    }

    const bug = await prisma.bug.findUnique({
        where: {
            id: bugId,
        },
    });
    if(!bug){
        return NextResponse.json({  
            error: "Bug not found"
        }, {status: 404})
    }

    console.log("Bug found:", bug);

    const newComment = await prisma.bugComment.create({
        data: {
            content: formData.content.trim(),
            bug: {
                connect: {
                    id: bugId
                }
            }
        },
        include: {
            bug: true
        }
    })

    if(!newComment){
        return NextResponse.json({
            success: false,
            error: "Comment creation failed"
        }, {status: 500}) 
    }

    return NextResponse.json({
        success: true,
        commentId: newComment.id,
        data: newComment
    }, {status: 201})

}catch(error){
    console.log("Error while registering your comment", error)

    return NextResponse.json({
       
    success: false,
    message: "Failed to create comment. Please try again.",
    error: error
  

    }, {status:500 })
}


}