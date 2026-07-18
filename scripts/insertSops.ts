import "./loadEnv";
console.log("URL LOADED",process.env.NEXT_PUBLIC_SUPABASE_URL);
import { GoogleGenAI } from "@google/genai";
import { supabaseAdmin } from "@/lib/supabaseAdmin";
import { sops } from "./sopData";


const genAI= new GoogleGenAI({apiKey:process.env.GEMINI_API_KEY!});

async function generateEmbedding(text:string) :Promise<number[]>{
    const result=await genAI.models.embedContent({
        model:"gemini-embedding-001",
        contents:text,
        config:{outputDimensionality:1536}



    });
    return result.embeddings![0].values!;
}

async function main() {
  for (const sop of sops) {
    
    const textToEmbed = `${sop.title}. ${sop.description}. ${sop.content}`;
    const embedding = await generateEmbedding(textToEmbed);

    const result= await supabaseAdmin.from("sops").insert({
      title: sop.title,
      description: sop.description,
      content: sop.content,
      embedding: embedding,
    });

    if (result.error) {
      console.error("Failed to insert", result.error.message);
    } else {
      console.log(`Inserted: ${sop.title}`);
    }
  }

  console.log("Done!");
}

main();
