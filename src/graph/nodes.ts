import {
    END,
    Command,
    interrupt,
  } from '@langchain/langgraph';
import { agent, threadConfig } from "../agent/searchAgent.js";
import type { Product, RegateoAgentState } from "../schemas.js";

// Calculate the average of the listed prices
const calculateProductsAveragePrice = (products: Product[]) : number => {
    if (products.length > 0) {
        const totalPrice = products.reduce((acc: number, product: Product) => {
            const { price } = product;
            return acc + price;
        }, 0);

        return totalPrice/products.length;
    } else {
        return 0;
    }
}

export const searchProductsNode = async (state: RegateoAgentState) => {
    console.log('Search Products Node');
    const { userInput } = state;

    try {
        const result = await agent.invoke({
            messages: [{
                role: "user",
                content: userInput,
            }]
        }, threadConfig);
        const products: Product[] = result.structuredResponse.products;
        console.log('PRODUCTS FOUND:', products);
        return { products }
    } catch (error) {
        return {}
    }
}

export const calculateAveragePriceNode = (state: RegateoAgentState) => {
    console.log('Calculate Average Price Node');
    const { products } = state;
    return { average:  calculateProductsAveragePrice(products)}
}

export const humanReviewResults = (state: RegateoAgentState) => {
    console.log('Human Review Results Node');
    const reduceProducts = interrupt({
        message: 'Do you want to send messages to the products with price bellow of the average?'
    })
    if (reduceProducts === 'yes') {
        // Go to Filters Products node
        return new Command({
            update: {},
            goto: 'filter_products'
        })
    } else {
        return new Command({
            update: {},
            goto: END
        })
    }
}

export const filterProducts = (state: RegateoAgentState) => {
    console.log('Filter Products Node');
    const { products, average } = state;
    const productsFiltered = products.filter(({ price }) => price < average);
    return { products: productsFiltered };
}

export const sendMessages = (state: RegateoAgentState) => {
    console.log('SEND MESSAGES NODE');
    const { products, average} = state;
    console.log('I am going to send messages to these products', products);
    return {};
}
