import path from "node:path";
import { fileURLToPath } from "node:url";
import { z } from "zod";
import Database from "better-sqlite3";
import { tool, createAgent } from "langchain";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dbPath = path.join(__dirname, "db", "regateo.db");
const db = new Database(dbPath);

// Product schema
const ProductSchema = z.object({
    name: z.string(),
    description: z.string(),
    price: z.number(),
})

// Products schema
const ProductsSchema = z.object({
    products:  z.array(ProductSchema)
})

type Product = z.infer<typeof ProductSchema>
type Products = z.infer<typeof ProductsSchema>

// Search product tool
const searchProduct = tool(({products}) => {
    /* Bind the terms
        db.prepare(
            `SELECT * FROM Products WHERE name LIKE ? OR description LIKE ?`
        ).all(`%${term}%`, `%${term}%`);
    */
   const allParameters = products.flatMap(p => [`%${p}%`, `%${p}%`]);
   const selectSentece = `SELECT name, description, price FROM Products WHERE `

   const filter = products.map(() => {
    return '(name LIKE ? OR description LIKE ? )'
   }).join(' OR ');
   const sqlSearchSentence = selectSentece + filter;
   const dbResults = db.prepare(sqlSearchSentence).all(...allParameters) as Product [];
   return dbResults;
}, {
    name: "search_products",
    description: "Tool for searching products",
    schema: z.object({
        products: z.array(z.string()).min(1),
    })
});

const searchDataPrompt = `You are an agent specialized in searching products from a DB
Rules:
    - The user will tell you which product is looking for
    - You should provide the product which is going to be used inside the tool search_products
    - Provide keywords or synonym which can be used for running a SELECT SQL query inside the SQL filter LIKE
    - Try to use the tool three times. If you don't receive a succesfull response, finsh the execution of the tool
    - Return every matching product from the tool results; Do not pick only one
`

const agent = createAgent({
    model: 'anthropic:claude-sonnet-4-6',
    tools: [searchProduct],
    systemPrompt: searchDataPrompt,
    responseFormat: ProductsSchema,
});

const result = await agent.invoke({
    messages: [{
        role: "user",
        content: "I am looking for a bike",
    }]
});
const product: Product[] = result.structuredResponse.products;

console.log('PRODUCTS FOUND:', product);
