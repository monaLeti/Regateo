import { Command } from '@langchain/langgraph';
import { threadConfig } from "./agent/searchAgent.js";
import { graph } from "./graph/index.js";

const inputState = {
    products: [],
    userInput: 'I am looking for a bike'
}

let result = await graph.invoke(inputState, threadConfig);
console.log('FIRST RESULT', result)
result = await graph.invoke(new Command({ resume: 'yes' }), threadConfig);
console.log('SECOND RESULT', result)
