import { z } from "zod";
import { tool } from "langchain";
import { db } from "../db/client.js";
import type { Product } from "../schemas.js";

// Search product tool
export const searchProduct = tool(({products}) => {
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
