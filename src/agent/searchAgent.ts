import { createAgent } from "langchain";
import { checkpointer } from "../db/client.js";
import { ProductsSchema } from "../schemas.js";
import { searchProduct } from "../tools/searchProduct.js";

const searchDataPrompt = `You are an agent specialized in searching products from a DB
Rules:
    - The user will tell you which product is looking for
    - You should provide the product which is going to be used inside the tool search_products
    - Provide keywords or synonym which can be used for running a SELECT SQL query inside the SQL filter LIKE
    - Try to use the tool three times. If you don't receive a succesfull response, finsh the execution of the tool
    - Return every matching product from the tool results; Do not pick only one
`

export const agent = createAgent({
    model: 'anthropic:claude-sonnet-4-6',
    tools: [searchProduct],
    systemPrompt: searchDataPrompt,
    responseFormat: ProductsSchema,
    checkpointer
});

export type ThreadConfig = {
    configurable: {
        thread_id: string
    }
}

export const threadConfig: ThreadConfig = {
    configurable: { thread_id: "demo-thread-1" },
};
