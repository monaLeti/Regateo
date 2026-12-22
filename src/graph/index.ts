import {
    StateGraph,
    START,
    END,
    MemorySaver,
  } from '@langchain/langgraph';
import { RegateoState } from "../schemas.js";
import {
    searchProductsNode,
    calculateAveragePriceNode,
    humanReviewResults,
    filterProducts,
    sendMessages,
} from "./nodes.js";

const memory = new MemorySaver();

export const graph =  new StateGraph(RegateoState)
    .addNode('search_product', searchProductsNode)
    .addNode('calculate_average_price', calculateAveragePriceNode)
    .addNode('human_review_results', humanReviewResults, {ends: ['filter_products', END] })
    .addNode('filter_products', filterProducts)
    .addNode('send_messages', sendMessages)
    .addEdge(START, 'search_product')
    .addEdge('search_product', 'calculate_average_price')
    .addEdge('calculate_average_price', 'human_review_results')
    .addEdge('filter_products', 'send_messages')
    .addEdge('send_messages', END)
    .compile({ checkpointer: memory })
