import { NextRequest,NextResponse } from "next/server";
import { compiledGraph } from "@/agents/graph";

export async function POST(req:NextRequest){
    const {message}= await req.json();

    const result= await compiledGraph.invoke({
        userMessage:message
    });

    return NextResponse.json({
        response:result.finalResponse,
        sop:result.selectedSop!.title,
    })
}