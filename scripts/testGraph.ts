import "./loadEnv";
import { compiledGraph } from "@/agents/graph";

async function main(){
    const result=await compiledGraph.invoke({
        userMessage:"How do I start up my machine at the beginning of my shift?",

    });

    console.log("Selected SOP:", result.selectedSop );
    console.log("Final Response:", result.finalResponse);

}
main();