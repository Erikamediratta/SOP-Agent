import { Annotation } from "@langchain/langgraph";

export const stateAnnotation=Annotation.Root({
    userMessage:Annotation<string>(),
    selectedSop:Annotation<{title:string;content:string} |null>({
        reducer:(_,update)=>update,
        default:()=>null
    }),
    finalResponse:Annotation<string>({
        reducer:(_,update)=>update,
        default:()=>""
    }),
});