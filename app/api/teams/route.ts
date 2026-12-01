import { auth } from "@/lib/auth";
import { authClient } from "@/lib/auth-client";
import { NextRequest, NextResponse } from "next/server";
import { headers } from "next/headers";


export async function POST(request: NextRequest){

    const requestHeaders = await headers()

    console.log("Cookie", requestHeaders.has("cookie"))

    try{
        
    }

}