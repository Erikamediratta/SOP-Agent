import { GoogleGenAI } from "@google/genai";

const genAI= new GoogleGenAI({apiKey:process.env.GEMINI_API_KEY!});

export async function generateEmbedding(text:string):Promise<number[]>{
    const result= await genAI.models.embedContent({
        model:"gemini-embedding-001",
        contents:text,
        config:{outputDimensionality:1536},

    });
    return result.embeddings![0].values!;
}