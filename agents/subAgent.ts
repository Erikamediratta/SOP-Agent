import { GoogleGenAI } from "@google/genai";
import { stateAnnotation } from "./state";

const genAI=new GoogleGenAI({apiKey:process.env.GEMINI_API_KEY});

export async function subAgentNode(state: typeof stateAnnotation.State){
    const sop=state.selectedSop;

    if(!sop)
    {
        return {finalResponse:"No matching SOP was found"};
    }

    const prompt=`You are a helpful assistant answering questions based on a company's Standard Operating Procedure (SOP).
    SOP Title:${sop.title},
    SOP Content: ${sop.content},
    User Question :${state.userMessage},

    Answer the user's question using only the information in the SOP above, Be clear and consise, Do not fabricate any kind of information
    `
    const result=await genAI.models.generateContent({
        model:"gemini-2.5-flash",
        contents:prompt,
    });
    return {finalResponse:result.text};
}