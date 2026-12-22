import { z } from "zod";

// Product schema
export const ProductSchema = z.object({
    name: z.string(),
    description: z.string(),
    price: z.number(),
    product_id: z.number()
})

// Products schema
export const ProductsSchema = z.object({
    products:  z.array(ProductSchema),
})

export type Product = z.infer<typeof ProductSchema>
export type Products = z.infer<typeof ProductsSchema>

// Graph State
export const RegateoState = z.object({
    userInput: z.string(),
    products: z.array(ProductSchema),
    average: z.number().optional().default(0)
})
export type RegateoAgentState = z.infer<typeof RegateoState>
