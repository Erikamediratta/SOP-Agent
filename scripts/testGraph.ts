import "./loadEnv";
import { compiledGraph } from "@/agents/graph";

async function main(){
    const result=await compiledGraph.invoke({
        userMessage:"Procedure for checking product quality at defined checkpoints during the production run.",

    });

    console.log("Selected SOP:", result.selectedSop );
    console.log("Final Response:", result.finalResponse);

}
main();