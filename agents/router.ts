import { supabase } from "@/lib/supabase";
import { generateEmbedding } from "@/lib/embeddings";
import { cosineSimilarity } from "@/lib/similarity";
import { stateAnnotation } from "./state";

export async function routerNode(state:typeof stateAnnotation.State){
    const userEmbedding=await generateEmbedding(state.userMessage);

    const {data:sops,error}=await supabase.from("sops").select("*");

    



    if(error||!sops)
    {
        throw new Error("Failed to fetch SOPS")
    }
    let bestMatch=sops[0];
    let bestScore=-Infinity;

    for(const sop of sops)
    {
         const sopEmbedding = typeof sop.embedding === "string" 
        ? JSON.parse(sop.embedding) 
        : sop.embedding;
        const score=cosineSimilarity(userEmbedding,sopEmbedding);
        if (score>bestScore)
        {
            bestScore=score;
            bestMatch=sop;
        }

    }

    return {
        selectedSop:{
            title:bestMatch.title,
            content:bestMatch.content,
        }
    };
}