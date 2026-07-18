import { StateGraph } from "@langchain/langgraph";
import { stateAnnotation } from "./state";
import { routerNode } from "./router";
import { subAgentNode } from "./subAgent";

const graph=new StateGraph(stateAnnotation)
.addNode("router",routerNode)
.addNode("subAgent",subAgentNode)
.addEdge("__start__","router")
.addEdge("router","subAgent")
.addEdge("subAgent","__end__");

export const compiledGraph=graph.compile();
//.compile() turns this graph into something actually runnable stored in compiledGraph
